import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageOps, ImageDraw
from pypdf import PdfReader

ROOT=Path(__file__).resolve().parent.parent
QA=ROOT/'qa'


def verify(lang):
    src=ROOT/lang/'experiments.pdf'
    doc=PdfReader(src)
    assert len(doc.pages)==12
    assert [len(p.images) for p in doc.pages]==[2,1]*6
    assert doc.get_num_pages()==12
    assert len([item for item in doc.outline if isinstance(item,dict)])==6
    fonts=doc.pages[0]['/Resources']['/Font'].get_object()
    used=[ref.get_object() for ref in fonts.values() if 'Segoe' in ref.get_object()['/BaseFont']]
    assert len(used)==2
    for font in used:
        assert '/ToUnicode' in font
        assert '/FontFile2' in font['/FontDescriptor'].get_object()
    texts=[' '.join(p.extract_text().split()) for p in doc.pages]
    for text in texts:
        assert len(text)>290 and '\ufffd' not in text
        assert not any('\u0600'<=c<='\u06ff' for c in text)
    if lang=='uk':
        assert sum(text.count('і') for text in texts)>30
        assert any('Університетськ' in text for text in texts)
    else:
        assert any('University Road' in text for text in texts)
    contact=Image.new('RGB',(3*330,4*240),'#e0e8e2')
    marker=ImageDraw.Draw(contact)
    outdir=QA/('render-'+lang);outdir.mkdir(exist_ok=True)
    subprocess.run(['pdftoppm','-scale-to','850','-jpeg',src,outdir/'page'],check=True)
    pages=sorted(outdir.glob('page-*.jpg'))
    assert len(pages)==12
    for i,path in enumerate(pages):
        with Image.open(path) as img:
            img=ImageOps.contain(img,(321,219))
            x=(i%3)*330+4; y=(i//3)*240+4
            contact.paste(img,(x,y))
            marker.text((x,y+220),str(i+1), fill='black')
    contact.save(QA/('contact-'+lang+'.jpg'),quality=89)
    print(f'{lang}: 12 pages rendered, 18 embedded images, 6 bookmarks, Unicode and font embedding verified')


if __name__=='__main__':
    for lang in sys.argv[1:] or ('en','uk'):
        verify(lang)
