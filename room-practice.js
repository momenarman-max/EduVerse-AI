function roomPracticeStatus(practice){
  if(practice.follow){const f=practice.follow;
    if(f.check){
      if(f.check.decision){
        const r=f.check.decision.result;
        return r?(r.correct?'صحّح الاختيار ودعمه بدليل الطاقة':'ما زال يحتاج مراجعة التمرين الموجّه'):'بانتظار حلّ تمرين القرار';
      }
      if(f.check.result)return f.check.result.correct?'حافظ على الفهم بعد يومين':'بحاجة لمراجعة بعد يومين';
      return f.check.ready?'متابعة اليومين جاهزة للحلّ':'متابعة مجدولة بعد يومين';
    }
    if(f.result)return f.result.correct?'حلّ المسألة الجديدة لحاله':'تعثّر في المسألة الجديدة';
    return f.started?'يحلّ المسألة الجديدة':'أُرسل التلميح';
  }
  return practice.result?(practice.result.correct?'تحسّن في التمرين':'ما زال بحاجة لشرح'):'بانتظار حلّ التمرين';
}
function checkDeadline(host,check){
  const line=make(host,'p');make(line,'span','موعد الفتح بتوقيت الخليل');line.append(' · ');
  const date=new Date(check.due),stamp=make(line,'time',new Intl.DateTimeFormat(document.documentElement.lang||'ar',{timeZone:'Asia/Hebron',dateStyle:'medium',timeStyle:'short'}).format(date));stamp.dateTime=date.toISOString();
}
function energyAttemptComparison(row,s){
  const task=s.practice,f=task.follow;
  const grid=make(row,'div');grid.className='energy-attempts';
  const first=make(grid,'section');make(first,'h5','إجابة النشاط');
  const lab=s.lab?.energy;
  if(lab){make(first,'strong',lab.report.devices[lab.choice]?.name||'الاستهلاك متساوٍ');make(first,'p',lab.reason).translate=false}
  else if(s.initial)make(first,'p',s.initial.reason).translate=false;
  function resultCard(title,result,prompt,check){
    const card=make(grid,'section');make(card,'h5',title);
    if(check)checkDeadline(card,check);
    if(check&&!check.ready){make(card,'strong','متابعة مجدولة بعد يومين');return}
    make(card,'p',prompt);
    if(!result){make(card,'p','بانتظار التسليم');return}
    make(card,'strong',task.choices[result.choice]);
    for(const [label,value] of [['المكتبة',result.library],['المسرح',result.theatre]]){
      const line=make(card,'div');make(line,'span',label);make(line,'b',String(value));make(line,'small','كيلوواط ساعة');
    }
    if(Number.isInteger(result.evidence))make(card,'p',energyDecisionEvidence[result.evidence]);
  }
  resultCard('التمرين قبل التلميح',task.result,task.prompt);resultCard('مسألة جديدة بدون تلميح',f.result,roomSoloEnergy.prompt);
  if(f.check){grid.classList.add('with-check');resultCard('متابعة بعد ٤٨ ساعة',f.check.result,roomDelayedEnergy.prompt,f.check)}
  if(f.check?.decision){grid.classList.add('with-decision');resultCard('تمرين القرار بعد المتابعة',f.check.decision.result,energyDecisionTask.prompt)}
}
function drawRoomPractice(host,issues,students,send,sendHint,schedule,sendDecision){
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
      row.dataset.learner=s.id||s.name;
      const why=s.practice?.follow?null:s.lab?.energy?.reason||s.initial?.reason||s.lab?.first?.answer;if(why)make(who,'small',why).translate=false;
      const practice=s.practice;
      if(practice?.energy&&practice.result&&!practice.result.correct&&!practice.follow){
        const info=make(row,'details');info.className='hint-preview';info.dataset.key='hint-'+row.dataset.learner;info.open=expanded.has(info.dataset.key);
        make(info,'summary','ما زال بحاجة لشرح');make(info,'p',roomEnergyHint);
        roomButton(info,'أرسل التلميح لهذا الطالب',()=>sendHint(s));
      }else{
        const tag=make(row,'strong',practice?roomPracticeStatus(practice):'لم يُرسل بعد');tag.className='practice-tag';
        const result=practice?.follow?.check?.decision?practice.follow.check.decision.result:practice?.follow?.check?practice.follow.check.result:practice?.follow?practice.follow.result:practice?.result;tag.dataset.state=result?(result.correct?'ok':'again'):'pending';
      }
      if(practice?.follow){
        energyAttemptComparison(row,s);
        const check=practice.follow.check;
        if(canSendEnergyDecision(check?.result)){
          const next=make(row,'section');next.className='decision-review';
          make(next,'h5','وين رجعت الغلطة؟');make(next,'p',decisionDiagnosis(check.result));
          make(next,'h5','اقتراح للحصّة الجاية');make(next,'p',decisionLessonFor(check.result));energyDiscussionLink(next);
          if(!check.decision)roomButton(next,'أرسل تمرينًا على اختيار الجهاز الأعلى قدرة',()=>sendDecision(s));
        }
        if(practice.follow.result?.correct&&!practice.follow.check)roomButton(row,'جدول متابعة بعد يومين',()=>schedule(s));
      }
      else if(practice?.result){
        const r=practice.result,evidence=make(row,'div');evidence.className='practice-evidence';
        if(item.energy){make(evidence,'span','المكتبة');make(evidence,'b',String(r.library));make(evidence,'span','والمسرح');make(evidence,'b',String(r.theatre));make(evidence,'span','كيلوواط ساعة')}
        make(evidence,'strong',item.choices[r.choice]);
      }
    }
    if(issues.some(i=>i.key===key)&&group.some(s=>!s.practice))roomButton(details,'أرسل التمرين للطلاب المحدّدين',()=>send(key));
  }
}
function studentRoomPractice(host,task,onAnswer,title='تمرين قصير من المعلّم'){
  const box=make(host,'article');box.className='room-practice-student';make(box,'h4',title);make(box,'p',task.prompt);
  if(task.result){make(box,'strong',roomPracticeStatus(task));return}
  const form=roomForm(box,'سلّم التمرين',async()=>{
    const data={key:task.key,choice:Number(choice.value)};
    if(task.energy){data.library=Number(labDigits(library.value));data.theatre=Number(labDigits(theatre.value))}
    if(evidence)data.evidence=Number(evidence.value);
    await onAnswer(data);
  }),fields=roomInputs(form);
  let library,theatre,evidence;
  if(task.energy){
    const number=label=>{const n=roomField(fields,label);n.inputMode='numeric';n.pattern='[0-9٠-٩۰-۹]{1,5}';return n};
    library=number('استهلاك المكتبة بالكيلوواط ساعة');theatre=number('استهلاك المسرح بالكيلوواط ساعة');
  }
  const choice=pickField(fields,'اختياري',[['','اختر إجابة'],...task.choices.map((v,i)=>[String(i),v])]);choice.required=true;
  if(task.key===energyDecisionTask.key){evidence=pickField(fields,'أيّ دليل اعتمدت عليه؟',[['','اختر إجابة'],...energyDecisionEvidence.map((v,i)=>[String(i),v])]);evidence.required=true}
}
function studentEnergyFollow(host,task,start,submit){
  if(task.follow.result){make(host,'strong',roomPracticeStatus(task));return}
  if(task.follow.started){studentRoomPractice(host,roomSoloEnergy,submit,'مسألة جديدة بدون تلميح');return}
  const card=make(host,'article');card.className='room-energy-hint';make(card,'h4','تلميح المعلّم');make(card,'p',roomEnergyHint);
  roomButton(card,'فهمت التلميح · افتح المسألة الجديدة',start);
}
function studentEnergyCheck(host,task,open){
  const check=task.follow.check;make(host,'strong',roomPracticeStatus(task));
  if(check.result)return;
  checkDeadline(host,check);
  if(check.ready)roomButton(host,'افتح متابعة اليومين',open);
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
  const preview=make(demo,'section');
  roomButton(demo,'جرّب حالة لينا بعد يومين',()=>{
    sample[0].practice={...item,result:{choice:1,library:10,theatre:12,correct:true}};
    sample[1].practice={...item,result:{choice:0,library:5,theatre:2,correct:false},follow:{result:{choice:0,library:18,theatre:14,correct:true},check:{due:Date.now(),ready:true,result:{choice:0,library:16,theatre:27,correct:false}}}};
    after.hidden=true;preview.replaceChildren();draw();area.querySelector('details').open=true;
  });
  function showLearner(s){
    preview.replaceChildren();make(preview,'h4','شاشة لينا التجريبية');
    studentEnergyFollow(preview,s.practice,()=>{s.practice.follow.started=Date.now();draw();showLearner(s)},answer=>{
      s.practice.follow.result=scoreRoomSoloEnergy(answer);draw();preview.replaceChildren();
    });
  }
  function sampleCheck(s){
    const f=s.practice.follow;
    preview.replaceChildren();make(preview,'h4','شاشة لينا التجريبية');
    studentEnergyCheck(preview,s.practice,()=>{
      preview.replaceChildren();
      studentRoomPractice(preview,roomDelayedEnergy,answer=>{
        f.check.result=scoreRoomSoloEnergy(answer,true);draw();preview.replaceChildren();
      },'متابعة بعد ٤٨ ساعة');
    });
    if(!f.check.ready)roomButton(preview,'تقديم وقت العرض يومين',()=>{f.check.ready=true;draw();sampleCheck(s)});
  }
  function draw(){drawRoomPractice(area,[item],sample,()=>{for(const s of sample)s.practice={...item};draw();after.hidden=false},s=>{
    s.practice.follow={sent:Date.now()};draw();showLearner(s);preview.scrollIntoView({block:'center'});
  },s=>{s.practice.follow.check={due:s.practice.follow.result.time+48*3600000,ready:false};draw();sampleCheck(s)},s=>{
    const c=s.practice.follow.check;c.decision={result:null};draw();preview.replaceChildren();make(preview,'h4','شاشة لينا التجريبية');
    studentRoomPractice(preview,energyDecisionTask,answer=>{c.decision.result=scoreEnergyDecision(answer);draw();preview.replaceChildren()},'تمرين القرار بعد المتابعة');preview.scrollIntoView({block:'center'});
  })}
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

registerCityTranslations([
 [roomEnergyHint,'Power, in kilowatts, tells you how fast a device uses energy. Energy, in kilowatt-hours, tells you how much it used while running. Multiply each device’s power by its running time, then compare the totals. A 1 kW lamp running for 3 hours uses 3 kWh.','Потужність у кіловатах показує, як швидко прилад споживає енергію. Енергія у кіловат-годинах показує, скільки він спожив за час роботи. Помнож потужність кожного приладу на час роботи й порівняй результати. Лампа потужністю 1 кВт за 3 години споживає 3 кВт·год.'],
 [roomSoloEnergy.prompt,'On a new day, the library device ran at 3 kW for 6 hours and the theatre device at 7 kW for 2 hours. How much energy did each use, and which used more?','Іншого дня прилад бібліотеки потужністю 3 кВт працював 6 годин, а театру потужністю 7 кВт — 2 години. Скільки енергії спожив кожен і який спожив більше?'],
 ['أرسل التلميح لهذا الطالب','Send this learner the hint','Надіслати підказку цьому учневі'],
 ['أُرسل التلميح','Hint sent','Підказку надіслано'],['يحلّ المسألة الجديدة','Working on the new problem','Виконує нове завдання'],
 ['حلّ المسألة الجديدة لحاله','Solved the new problem independently','Самостійно розв’язано нове завдання'],
 ['تعثّر في المسألة الجديدة','Needs help with the new problem','Потрібна допомога з новим завданням'],
 ['إجابة النشاط','Original response','Початкова відповідь'],['التمرين قبل التلميح','Practice before the hint','Вправа до підказки'],
 ['مسألة جديدة بدون تلميح','New problem without hints','Нове завдання без підказок'],['تلميح المعلّم','Teacher’s hint','Підказка вчителя'],
 ['فهمت التلميح · افتح المسألة الجديدة','Open the new problem','Відкрити нове завдання'],['شاشة لينا التجريبية','Lina’s demo view','Демонстраційний екран Ліни']
]);

registerCityTranslations([
 [roomDelayedEnergy.prompt,'The library device ran at 8 kW for 2 hours. The theatre device ran at 3 kW for 9 hours. How much energy did each building use and which used more?','Прилад бібліотеки потужністю 8 кВт працював 2 години, а прилад театру потужністю 3 кВт — 9 годин. Скільки енергії спожив кожен і який спожив більше?'],
 ['جدول متابعة بعد يومين','Schedule a two-day check','Запланувати перевірку через два дні'],
 ['متابعة بعد ٤٨ ساعة','48-hour check','Перевірка через 48 годин'],
 ['متابعة مجدولة بعد يومين','Two-day check scheduled','Перевірку заплановано через два дні'],
 ['موعد الفتح بتوقيت الخليل','Opens at Hebron local time','Час відкриття за місцевим часом Хеврона'],
 ['متابعة اليومين جاهزة للحلّ','Two-day check available','Перевірка через два дні доступна'],
 ['حافظ على الفهم بعد يومين','Demonstrated understanding after two days','Розуміння підтверджено через два дні'],
 ['بحاجة لمراجعة بعد يومين','Needs review after two days','Потрібне повторення через два дні'],
 ['افتح متابعة اليومين','Open the two-day check','Відкрити перевірку через два дні'],
 ['تقديم وقت العرض يومين','Advance demo time by two days','Перемотати час демонстрації на два дні']
]);

registerCityTranslations([
 [energyDecisionTask.prompt,'A library device rated at 4 kW ran for 6 hours. A theatre device rated at 9 kW ran for 2 hours. Calculate each energy total, choose the building that used more and select the evidence for your decision.','Прилад бібліотеки потужністю 4 кВт працював 6 годин, а прилад театру потужністю 9 кВт — 2 години. Обчисли споживання кожного, обери будівлю з більшим споживанням та підставу для вибору.'],
 [energyDecisionEvidence[0],'Device power in kilowatts','Потужність приладу в кіловатах'],[energyDecisionEvidence[1],'Energy consumed in kilowatt-hours','Спожита енергія у кіловат-годинах'],[energyDecisionEvidence[2],'Operating hours alone','Лише тривалість роботи'],
 [decisionLesson,'Show a power column and an energy column. After the calculation, ask learners to mark the larger energy total and justify their building choice in kWh.','Покажіть стовпці потужності та енергії. Після обчислення попросіть учнів позначити більше значення енергії та обґрунтувати вибір будівлі у кВт·год.'],
 [decisionLessonFor({choice:0,correct:false}),'First multiply each device’s power by its running time. Write the two totals in kWh, then compare them to choose the building.','Спершу помножте потужність на час роботи. Запишіть обидва результати у кВт·год і порівняйте їх, щоб обрати будівлю.'],
 [decisionDiagnosis({choice:0,library:16,theatre:27}),'Both energy totals are correct. The learner chose the higher-power library although the theatre used more energy.','Обидва значення енергії правильні. Обрано бібліотеку з потужнішим приладом, хоча театр спожив більше енергії.'],
 [decisionDiagnosis({choice:0}),'The higher-power library was chosen and the energy calculations also need review.','Обрано бібліотеку з потужнішим приладом. Розрахунки енергії також потребують перевірки.'],
 ['صحّح الاختيار ودعمه بدليل الطاقة','Corrected the choice using energy evidence','Вибір виправлено та обґрунтовано значеннями енергії'],
 ['ما زال يحتاج مراجعة التمرين الموجّه','Targeted exercise needs further review','Цільова вправа потребує подальшого розбору'],
 ['بانتظار حلّ تمرين القرار','Awaiting decision exercise','Очікується відповідь на вправу з вибору'],
 ['تمرين القرار بعد المتابعة','Decision exercise after follow-up','Вправа на вибір після перевірки'],
 ['وين رجعت الغلطة؟','Where did the mistake recur?','Де повторилася помилка?'],['اقتراح للحصّة الجاية','For the next lesson','Для наступного уроку'],
 ['أرسل تمرينًا على اختيار الجهاز الأعلى قدرة','Send practice on choosing by power','Надіслати вправу на помилковий вибір за потужністю'],
 ['أيّ دليل اعتمدت عليه؟','What evidence supports your choice?','На які дані спирається твій вибір?'],
 ['جرّب حالة لينا بعد يومين','Explore Lina’s two-day case','Переглянути приклад Ліни через два дні']
]);
