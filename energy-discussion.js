const energyTalkTitle='أيّ مبنى استهلك طاقة أكثر؟';
const theatreQuestion='كيف استهلك المسرح طاقة أكثر مع إنّ قدرة جهازه أقلّ؟';
function energyDiscussionLink(host){
  const url=new URL(location.pathname,location.origin);url.searchParams.set('view','energy-discussion');
  const link=make(host,'a','افتح جدول القدرة والطاقة للصف');link.className='story-link';link.href=url.href;link.target='_blank';link.rel='noopener';
}
function energyDiscussion(){
  show(energyTalkTitle);
  const screen=el('section','');screen.className='energy-discussion';
  const instruction=make(screen,'p','احسب طاقة كل مبنى بضرب القدرة في ساعات التشغيل، واكتب الناتجين في عمود الطاقة.');
  instruction.setAttribute('aria-live','polite');
  const table=make(screen,'table'),head=table.createTHead().insertRow();
  for(const label of ['المبنى','القدرة (كيلوواط)','زمن التشغيل (ساعة)','الطاقة (كيلوواط ساعة)'])make(head,'th',label).scope='col';
  const buildings=[['المكتبة',8,2],['المسرح',3,9]];
  const body=table.createTBody(),nf=new Intl.NumberFormat(document.documentElement.lang);
  const entries=buildings.map(([name,power,hours])=>{
    const row=body.insertRow();make(row,'th',name).scope='row';make(row,'td',nf.format(power));make(row,'td',nf.format(hours));
    const cell=make(row,'td'),field=make(cell,'input');field.inputMode='numeric';field.maxLength=4;
    field.setAttribute('aria-label',name==='المكتبة'?'طاقة المكتبة':'طاقة المسرح');
    return {row,cell,field,total:power*hours};
  });
  const stage=make(screen,'div'),status=make(screen,'p');status.setAttribute('role','status');
  const check=roomButton(stage,'تحقّق من الحساب',()=>{
    const wrong=entries.filter(e=>!/^\d+$/.test(labDigits(e.field.value))||Number(labDigits(e.field.value))!==e.total);
    entries.forEach(e=>e.field.setAttribute('aria-invalid',String(wrong.includes(e))));
    if(wrong.length){status.textContent='راجع القدرة وساعات التشغيل في الصفّ المحدّد، ثم اضربهما معًا.';wrong[0].field.focus();return}
    stage.replaceChildren();status.textContent='';instruction.textContent='حدّد القيمة الأكبر في عمود الطاقة.';
    const buttons=entries.map(e=>{
      e.cell.replaceChildren();const b=roomButton(e.cell,nf.format(e.total),()=>{
        if(e.total<Math.max(...entries.map(entry=>entry.total))){status.textContent='قارن القيمتين في عمود الطاقة، ثم اختر الأكبر.';return}
        e.cell.classList.add('selected-energy');
        for(const entry of entries)entry.cell.textContent=nf.format(entry.total);
        status.textContent='';chooseBuilding();
      });return b;
    });
    buttons[0].focus();
  });
  entries.forEach(e=>e.field.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();check.click()}}));
  function chooseBuilding(){
    instruction.textContent='سمّ المبنى صاحب القيمة الأكبر.';
    buildings.forEach(([name],i)=>roomButton(stage,name,()=>{
      if(i!==1){status.textContent='اتبع صفّ القيمة الأكبر من عمود الطاقة إلى اسم المبنى.';return}
      status.textContent='';entries[i].row.classList.add('selected-building');instruction.textContent='ناقش تفسيرك مع الصفّ.';
      stage.replaceChildren();const label=make(stage,'label',theatreQuestion),reason=make(label,'textarea');reason.maxLength=600;reason.rows=3;reason.focus();
      const compare=roomButton(stage,'قارن تفسيرك بالمثال',()=>{
        if(!reason.value.trim()){status.textContent='اكتب تفسيرك أولًا.';reason.focus();return}
        status.textContent='';reason.readOnly=true;compare.hidden=true;
        const example=make(stage,'section');make(example,'h4','تفسير ممكن');
        make(example,'p','كل ساعة، يستهلك جهاز المسرح طاقة أقلّ. لكنّه اشتغل ٩ ساعات فبلغ استهلاكه ٢٧ كيلوواط ساعة، بينما اشتغل جهاز المكتبة ساعتين واستهلك ١٦ كيلوواط ساعة.');
        roomButton(example,'ابدأ النقاش من جديد',energyDiscussion);
      });
    }));stage.querySelector('button').focus();
  }
}
if(new URLSearchParams(location.search).get('view')==='energy-discussion')document.addEventListener('DOMContentLoaded',energyDiscussion,{once:true});
registerCityTranslations([
 [energyTalkTitle,'Which building used more energy?','Яка будівля спожила більше енергії?'],
 ['افتح جدول القدرة والطاقة للصف','Open the class power and energy table','Відкрити таблицю потужності й енергії для класу'],
 ['احسب طاقة كل مبنى بضرب القدرة في ساعات التشغيل، واكتب الناتجين في عمود الطاقة.','Multiply each device’s power by its operating hours. Enter both totals in the energy column.','Помнож потужність кожного приладу на час роботи. Запиши обидва результати у стовпці енергії.'],
 ['المبنى','Building','Будівля'],['القدرة (كيلوواط)','Power (kW)','Потужність (кВт)'],['زمن التشغيل (ساعة)','Run time (h)','Час роботи (год)'],['الطاقة (كيلوواط ساعة)','Energy (kWh)','Енергія (кВт·год)'],
 ['طاقة المكتبة','Library energy','Енергія бібліотеки'],['طاقة المسرح','Theatre energy','Енергія театру'],['تحقّق من الحساب','Check calculations','Перевірити обчислення'],
 ['راجع القدرة وساعات التشغيل في الصفّ المحدّد، ثم اضربهما معًا.','Check the power and hours in the marked row, then multiply them.','Перевір потужність і час у позначеному рядку та перемнож їх.'],
 ['حدّد القيمة الأكبر في عمود الطاقة.','Select the larger value in the energy column.','Обери більше число у стовпці енергії.'],
 ['قارن القيمتين في عمود الطاقة، ثم اختر الأكبر.','Compare the two energy totals and select the larger one.','Порівняй обидва значення енергії та обери більше.'],
 ['سمّ المبنى صاحب القيمة الأكبر.','Name the building with the larger energy total.','Назви будівлю з більшим споживанням енергії.'],
 ['اتبع صفّ القيمة الأكبر من عمود الطاقة إلى اسم المبنى.','Follow the row with the larger total to the building name.','Знайди назву будівлі в рядку з більшим значенням.'],
 ['ناقش تفسيرك مع الصفّ.','Discuss your explanation with the class.','Обговори своє пояснення з класом.'],
 [theatreQuestion,'How did the theatre use more energy when its device had a lower power rating?','Чому театр спожив більше енергії, хоча його прилад мав меншу потужність?'],
 ['قارن تفسيرك بالمثال','Compare your explanation with an example','Порівняти своє пояснення з прикладом'],['اكتب تفسيرك أولًا.','Write your explanation first.','Спершу запиши своє пояснення.'],
 ['تفسير ممكن','One possible explanation','Можливе пояснення'],
 ['كل ساعة، يستهلك جهاز المسرح طاقة أقلّ. لكنّه اشتغل ٩ ساعات فبلغ استهلاكه ٢٧ كيلوواط ساعة، بينما اشتغل جهاز المكتبة ساعتين واستهلك ١٦ كيلوواط ساعة.','The theatre device used less energy each hour. Over nine hours it used 27 kWh, while the library device ran for two hours and used 16 kWh.','Щогодини прилад театру споживав менше енергії. За дев’ять годин він спожив 27 кВт·год, а прилад бібліотеки за дві години — 16 кВт·год.'],
 ['ابدأ النقاش من جديد','Restart the discussion','Розпочати обговорення знову']
]);
