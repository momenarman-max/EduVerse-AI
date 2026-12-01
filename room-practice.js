function roomPracticeStatus(practice){
  return practice.result?(practice.result.correct?'تحسّن في التمرين':'ما زال بحاجة لشرح'):'بانتظار حلّ التمرين';
}
function drawRoomPractice(host,issues,students,send){
  const expanded=new Set([...host.querySelectorAll('details[open]')].map(n=>n.dataset.key));
  host.replaceChildren();
  const byKey=new Map(issues.map(item=>[item.key,item]));
  for(const s of students)if(s.practice&&!byKey.has(s.practice.key))byKey.set(s.practice.key,s.practice);
  host.hidden=!byKey.size;if(host.hidden)return;
  make(host,'h4','تمرين على الغلطة المتكرّرة');
  for(const [key,item] of byKey){
    const group=students.filter(s=>s.practice?s.practice.key===key:s.mistake===key);
    if(!group.length)continue;
    const details=make(host,'details');details.dataset.key=key;details.open=expanded.has(key);
    const title=make(details,'summary');make(title,'strong',item.label);make(title,'span',new Intl.NumberFormat(document.documentElement.lang).format(group.length));
    const prompt=make(details,'p',item.prompt);prompt.className='practice-prompt';
    if(item.energy)make(details,'small','يحسب الطالب استهلاك المبنيين ثم يختار الأعلى استهلاكًا.');
    for(const s of group){
      const row=make(details,'div');row.className='practice-person';const who=make(row,'div');
      make(who,'strong',s.name).translate=false;
      const why=s.lab?.energy?.reason||s.initial?.reason||s.lab?.first?.answer;if(why)make(who,'small',why).translate=false;
      const practice=s.practice,tag=make(row,'strong',practice?roomPracticeStatus(practice):'لم يُرسل بعد');tag.className='practice-tag';tag.dataset.state=practice?.result?(practice.result.correct?'ok':'again'):'pending';
      if(practice?.result){
        const r=practice.result,evidence=make(row,'div');evidence.className='practice-evidence';
        if(item.energy){make(evidence,'span','المكتبة');make(evidence,'b',String(r.library));make(evidence,'span','والمسرح');make(evidence,'b',String(r.theatre));make(evidence,'span','كيلوواط ساعة')}
        make(evidence,'strong',item.choices[r.choice]);
      }
    }
    if(issues.some(i=>i.key===key)&&group.some(s=>!s.practice))roomButton(details,'أرسل التمرين للطلاب المحدّدين',()=>send(key));
  }
}
function studentRoomPractice(host,task,onAnswer){
  const box=make(host,'article');box.className='room-practice-student';make(box,'h4','تمرين قصير من المعلّم');make(box,'p',task.prompt);
  if(task.result){make(box,'strong',roomPracticeStatus(task));return}
  const form=roomForm(box,'سلّم التمرين',async()=>{
    const data={key:task.key,choice:Number(choice.value)};
    if(task.energy){data.library=Number(labDigits(library.value));data.theatre=Number(labDigits(theatre.value))}
    await onAnswer(data);
  }),fields=roomInputs(form);
  let library,theatre;
  if(task.energy){
    const number=label=>{const n=roomField(fields,label);n.inputMode='numeric';n.pattern='[0-9٠-٩۰-۹]{1,5}';return n};
    library=number('استهلاك المكتبة بالكيلوواط ساعة');theatre=number('استهلاك المسرح بالكيلوواط ساعة');
  }
  const choice=pickField(fields,'اختياري',[['','اختر إجابة'],...task.choices.map((v,i)=>[String(i),v])]);choice.required=true;
}
function sampleEnergyPractice(host){
  const demo=make(host,'details');demo.className='practice-demo';make(demo,'summary','جرّب إرسال تمرين الطاقة');
  make(demo,'small','محاكاة حصّة طاقة ببيانات توضيحية');
  const area=make(demo,'div'),key='power_only';
  const item={key,label:'اختيار الجهاز الأعلى قدرةً رغم استهلاكه طاقة أقلّ',prompt:'في المكتبة جهاز قدرته ٥ كيلوواط يعمل ساعتين، وفي المسرح جهاز قدرته ٢ كيلوواط يعمل ٦ ساعات. أيّهما يستهلك طاقة أكبر؟',choices:['المكتبة','المسرح','الاستهلاك متساوٍ'],energy:true};
  const sample=['نور','لينا'].map(name=>({name,mistake:key,initial:{reason:'اخترت المكتبة لأن قدرتها أعلى.'}}));
  const after=roomButton(demo,'اعرض تسليمَي المثال',()=>{
    sample[0].practice.result={choice:1,library:10,theatre:12,correct:true};sample[1].practice.result={choice:0,library:5,theatre:2,correct:false};draw();after.hidden=true;
  });
  after.hidden=true;
  function draw(){drawRoomPractice(area,[item],sample,()=>{for(const s of sample)s.practice={...item};draw();after.hidden=false})}
  draw();
}
registerCityTranslations([
  ['افتح الغلطة المتكرّرة','Open recurring mistake','Переглянути повторювану помилку'],
  ['راجع حلّ التمرين مع الطالب','Review the practice response with the learner','Розберіть відповідь разом з учнем'],
  ['المجموع بدل المتوسط','Used the total instead of the mean','Використано суму замість середнього'],
  ['انتظر ركّاب ثلاث رحلات ٦ و٩ و١٢ دقيقة. ما متوسط الانتظار؟','Passengers waited 6, 9 and 12 minutes. What was the average wait?','Пасажири чекали 6, 9 і 12 хвилин. Який середній час очікування?'],
  ['تغيير أكثر من عامل','Changed more than one variable','Змінено кілька умов'],
  ['لاختبار غلاف جديد لكوب، أيّ شرط يسمح بمقارنة عادلة؟','Which setup is a fair test of a new cup cover?','Як провести чесне порівняння нової обгортки для чашки?'],
  ['نغيّر الغلاف ودرجة البداية','Change the cover and the starting temperature','Змінити обгортку і початкову температуру'],
  ['نغيّر الغلاف وحده ونثبّت بقية الشروط','Change only the cover and keep the other conditions constant','Змінити лише обгортку і зберегти решту умов'],
  ['الخلط بين الخبر والرأي','Mixed up a fact and an opinion','Сплутано факт і думку'],
  ['أيّ عبارة يمكن التحقّق منها بسجلّ الرحلات؟','Which statement can be checked against the trip log?','Яке твердження можна перевірити за журналом рейсів?'],
  ['الحافلة أجمل وسيلة نقل','The bus is the nicest form of transport','Автобус — найкращий вид транспорту'],
  ['انطلقت الحافلة الساعة الثامنة','The bus departed at eight','Автобус вирушив о восьмій'],
  ['تحديد وقتَي البلاغ','Identifying the two reported times','Визначення часу обох повідомлень'],
  ['ورد بلاغ إغلاق عند ٩:٤٥ وبلاغ فتح عند ١٠:١٠. أيّ زوج يمثّل بداية الإغلاق ونهايته؟','The closure was reported at 9:45 and reopening at 10:10. Which pair gives the start and end?','Про закриття повідомили о 9:45, а про відкриття — о 10:10. Яка пара позначає початок і кінець?'],
  ['خلط ساعة الفتح بمدّة الإغلاق','Mixed up reopening time and closure duration','Сплутано час відкриття і тривалість закриття'],
  ['تمرين على الغلطة المتكرّرة','Practice a recurring mistake','Вправа на повторювану помилку'],
  ['اختيار الجهاز الأعلى قدرةً رغم استهلاكه طاقة أقلّ','Picked the higher-power device even though it used less energy','Обрано потужніший пристрій, хоча він спожив менше енергії'],
  ['أرسل التمرين للطلاب المحدّدين','Send practice to these learners','Надіслати вправу цим учням'],
  ['تحسّن في التمرين','Improved on this exercise','Покращення у цій вправі'],
  ['ما زال بحاجة لشرح','Needs more explanation','Ще потрібне пояснення'],
  ['بانتظار حلّ التمرين','Awaiting practice response','Очікується відповідь на вправу'],
  ['لم يُرسل بعد','Not sent yet','Ще не надіслано'],
  ['تمرين قصير من المعلّم','Short practice from your teacher','Коротка вправа від учителя'],
  ['سلّم التمرين','Submit practice','Надіслати відповідь'],
  ['جرّب إرسال تمرين الطاقة','Try sending energy practice','Спробуйте надіслати вправу з енергії'],
  ['محاكاة حصّة طاقة ببيانات توضيحية','Simulated energy class with example responses','Модель уроку з енергії з прикладами відповідей'],
  ['اعرض تسليمَي المثال','Show both sample responses','Показати обидві зразкові відповіді'],
  ['يحسب الطالب استهلاك المبنيين ثم يختار الأعلى استهلاكًا.','Learners calculate energy use for both buildings and select the larger one.','Учні обчислюють споживання обох будівель і обирають більше.'],
  ['استهلاك المكتبة بالكيلوواط ساعة','Library energy in kWh','Споживання бібліотеки у кВт·год'],
  ['استهلاك المسرح بالكيلوواط ساعة','Theatre energy in kWh','Споживання театру у кВт·год'],
  ['والمسرح','and theatre','і театр']
]);
