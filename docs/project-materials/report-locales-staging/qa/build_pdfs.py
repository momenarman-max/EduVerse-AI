import sys
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image
from pypdf import PdfReader
from reportlab import rl_config
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

from report_copy import CASES, LABELS


STAGING = Path(__file__).resolve().parent.parent
FONTS = Path('C:/Windows/Fonts')
W, H = landscape(A4)
M = 36
BODY = W - 2*M
GAP = 27
COL = (BODY-GAP)/2
INK = '#182A29'
DARK = '#193C37'
GREEN = '#176B58'
FADED = '#455C58'
LINE = '#CDDBD4'
WASH = '#EFF4EE'
BG = '#FFFFFF'
rl_config.useA85 = False

for name, file in [('Segoe','segoeui.ttf'),('SegoeB','segoeuib.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(FONTS/file)))


def para(c, text, x, top, width, size=11.6, leading=None, bold=False, color=INK):
    style=ParagraphStyle('text',fontName='SegoeB' if bold else 'Segoe',
                         fontSize=size,leading=leading or size*1.35,
                         textColor=HexColor(color),allowWidows=1,allowOrphans=1)
    p=Paragraph(escape(text),style)
    _,h=p.wrap(width,5000)
    p.drawOn(c,x,H-top-h)
    return top+h


def rule(c,y,x1=M,x2=W-M):
    c.setLineWidth(.55)
    c.setStrokeColor(HexColor(LINE))
    c.line(x1,H-y,x2,H-y)


def frame(c, lang, domain, title, number):
    l=LABELS[lang]
    c.setFillColor(HexColor(BG));c.rect(0,0,W,H,fill=1,stroke=0)
    c.setFillColor(HexColor(DARK));c.rect(0,H-36,W,36,fill=1,stroke=0)
    c.setFont('SegoeB',11);c.setFillColor(HexColor('#FFFFFF'))
    c.drawString(M,H-23,l['brand'])
    c.setFont('Segoe',11);c.drawRightString(W-M,H-23,l['title'])
    para(c,domain,M,51,BODY,size=10.8,bold=True,color=GREEN)
    title_end=para(c,title,M,68,BODY,size=25,leading=30,bold=True)
    assert title_end<103
    rule(c,H-28)
    c.setFont('Segoe',8.7);c.setFillColor(HexColor(FADED))
    c.drawString(M,14,l['subtitle'])
    c.drawRightString(W-M,14,f"{l['page']} {number} / 12")


def photograph(c, path, x, top, width, available):
    with Image.open(path) as im:
        assert im.format=='JPEG', path
        iw,ih=im.size
    ratio=min(width/iw, available/ih)
    w,h=iw*ratio,ih*ratio
    # A focused hint may be just a single line. Keep its natural aspect ratio.
    assert w>=120 and h>=18, (path,iw,ih,w,h)
    x+=(width-w)/2
    y=H-top-h
    c.drawImage(str(path),x,y,width=w,height=h)
    c.setLineWidth(.5);c.setStrokeColor(HexColor(LINE));c.rect(x,y,w,h)


def make_report(lang):
    l=LABELS[lang]
    home=STAGING/lang
    out=home/'experiments.pdf'
    temp=STAGING/'qa'/f'build-{lang}.pdf'
    c=canvas.Canvas(str(temp),pagesize=(W,H),pageCompression=1,invariant=1,lang=lang)
    c.setTitle(l['title']);c.setAuthor(l['brand']);c.setSubject(l['subtitle'])
    for i,(activity,domain,title,prompt,first,hint,independent,finding,next_step) in enumerate(CASES[lang]):
        frame(c,lang,domain,title,2*i+1)
        c.bookmarkPage(activity);c.addOutlineEntry(title,activity,level=0)
        prompt_end=para(c,prompt,M,107,BODY,size=12.2)
        label_top=prompt_end+13
        rule(c,label_top-5)
        ends=[]
        for j,(stage,copy) in enumerate([('first',first),('hint',hint)]):
            x=M+j*(COL+GAP)
            label_end=para(c,l[stage],x,label_top,COL,size=13.2,bold=True,color=GREEN)
            ends.append(para(c,copy,x,label_end+5,COL,size=11.1))
        image_top=max(ends)+11
        available=H-41-image_top
        assert available>230,(lang,activity,'first',available)
        for j,stage in enumerate(('first','hint')):
            photograph(c,home/f'{activity}-{stage}.jpg',M+j*(COL+GAP),image_top,COL,available)
        c.showPage()

        frame(c,lang,domain,title,2*i+2)
        c.bookmarkPage(activity+'-result')
        c.addOutlineEntry(l['teacher'],activity+'-result',level=1)
        left=BODY*.43
        right=BODY-left-GAP
        x2=M+left+GAP
        top=119
        rule(c,108)
        t=para(c,l['independent'],M,top,left,size=14,bold=True,color=GREEN)
        t=para(c,independent,M,t+7,left,size=12.2)+21
        t=para(c,l['teacher'],M,t,left,size=14,bold=True,color=GREEN)
        t=para(c,finding,M,t+7,left,size=12.2)+19
        p=Paragraph(escape(next_step),ParagraphStyle('callout',fontName='Segoe',
                    textColor=HexColor(INK),fontSize=11.6,leading=15.4))
        _,h=p.wrap(left-24,1000)
        box=44+h
        assert t+box<=H-38,(lang,activity,'final',t,box)
        c.setFillColor(HexColor(WASH));c.roundRect(M,H-t-box,left,box,8,fill=1,stroke=0)
        para(c,l['next'],M+12,t+9,left-24,size=12.5,bold=True,color=GREEN)
        p.drawOn(c,M+12,H-t-32-h)
        label_end=para(c,l['screen'],x2,top,right,size=14,bold=True,color=GREEN)
        photograph(c,home/f'{activity}-final.jpg',x2,label_end+10,right,H-41-label_end-10)
        c.showPage()
    c.save()
    doc=PdfReader(temp)
    assert len(doc.pages)==12
    assert sum(len(p.images) for p in doc.pages)==18
    assert doc.trailer['/Root']['/Lang']==lang
    for i,row in enumerate(CASES[lang]):
        for p in doc.pages[2*i:2*i+2]:
            text=' '.join(p.extract_text().split())
            assert row[2] in text and '�' not in text
            assert '/' in text
        assert l['next'] in doc.pages[2*i+1].extract_text()
    temp.replace(out)
    print(f'{lang}: {len(doc.pages)} pages, 18 photos, {out.stat().st_size:,} bytes')


if __name__=='__main__':
    for language in sys.argv[1:] or ('en','uk'):
        make_report(language)
