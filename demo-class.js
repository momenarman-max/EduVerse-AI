const presentationCases=[
 [
  "نور",
  "energy",
  "صحّحت تفسيرًا",
  "٦ و١٠ كيلوواط ساعة. اخترت المسرح لأنّ قدرته أعلى.",
  "القدرة في المكتبة أعلى. كم ساعة عمل كل مبنى؟",
  "المسرح يعمل ٥ ساعات؛ ٢ × ٥ = ١٠. المكتبة ٣ × ٢ = ٦.",
  "حسبت ١٢ و٨ في المسألة الجديدة. وفي متابعة اليومين قارنت ١٠ و١٢ وشرحت أثر الزمن.",
  "اطلب منها تشرح لزميلها لماذا تغيّر الاختيار."
 ],
 [
  "لينا",
  "waste",
  "رجعت لنفس الغلطة",
  "اخترت الورق لأن وزنه النهائي ٩٠ كغ.",
  "اطرحي أول وزن من آخر وزن لكل مادة.",
  "زاد الورق ١٠ كغ والبلاستيك ٢٠، إذن البلاستيك.",
  "حلّت مسألة الحصة. بعد يومين اختارت الورق لوصوله إلى ٦٧ كغ، رغم أنّ زيادته ١٩ مقابل ٢٤ للبلاستيك.",
  "أرسل تمرين تصحيح، واطلب منها تسمية الفرق بين الوزن والزيادة."
 ],
 [
  "سليم",
  "waitmean",
  "حلّ باستقلالية",
  "مجموع ٤ و٨ و١٢ هو ٢٤. قسمت على ثلاث رحلات فحصلت على ٨ دقائق.",
  "لم يحتج إلى تلميح.",
  "احتفظ بطريقته وكتب خطوات الحساب.",
  "في أ: ١٢ ÷ ٢ = ٦. في ب: ١٨ ÷ ٣ = ٦. المتوسطان متساويان.",
  "اطلب منه ابتكار موقف ثالث بمتوسط ٦ دقائق."
 ],
 [
  "مريم",
  "shelter",
  "بانتظار مراجعة الحجّة",
  "أقترح موقف السوق لأنه أفضل.",
  "أيّ رقم يدعم اقتراحك، ولماذا يهم الركّاب؟",
  "أضافت مدّة الانتظار وبيّنت فائدة الظلّ.",
  "أقترح السوق؛ ينتظر فيه ٤٠ شخصًا ١٥ دقيقة، والمظلّة تخفّف عنهم طول الانتظار.",
  "راجع دقّة الرقم وصلته بالاختيار، ثم اعتمد تقدير الحجّة."
 ],
 [
  "آدم",
  "water",
  "متابعة لم تُسلّم",
  "اخترت ٣٠٪ بدل ٢٥٪ لأنّ النسبة أكبر.",
  "احسب اللترات الموفّرة قبل مقارنة الحديقتين.",
  "ربع ٨٠٠ = ٢٠٠ لتر. و٣٠٪ من ٥٠٠ = ١٥٠ لترًا.",
  "حسب ١٢٠ و١٣٥ لترًا في الحصة. مسألة اليومين مجدولة وتنتظر إجابته.",
  "تحقّق من وصول المهمّة قبل الحكم على ثبات الفهم."
 ]
];
const otherExamples={
 "insulate": [
  "نور",
  "اخترت الصوف؛ انخفضت حرارته ٣ درجات فقط، مقابل ٦ للورق و١٠ دون غلاف."
 ],
 "factopinion": [
  "مريم",
  "جمع الصف ١٨ كغ من الورق. أتحقّق من سجلّ الوزن."
 ],
 "crisis": [
  "آدم",
  "من ٨:٥٠ إلى ٩:١٠ عشرون دقيقة. نقسم الفترة عند رأس الساعة."
 ],
 "health": [
  "سليم",
  "موعد البدء في الشرق ١٠ وفي الغرب ٩، لذلك يبدأ الغرب أولًا."
 ]
};
registerCityTranslations([["نور","Nour","Нур"],["صحّحت تفسيرًا","Corrected her reasoning","Виправила пояснення"],["٦ و١٠ كيلوواط ساعة. اخترت المسرح لأنّ قدرته أعلى.","6 and 10 kWh. I chose the theatre because its power is higher.","6 і 10 кВт·год. Я обрала театр, бо його потужність більша."],["القدرة في المكتبة أعلى. كم ساعة عمل كل مبنى؟","The library has higher power. How long did each building run?","Бібліотека має більшу потужність. Скільки годин працювала кожна будівля?"],["المسرح يعمل ٥ ساعات؛ ٢ × ٥ = ١٠. المكتبة ٣ × ٢ = ٦.","The theatre runs for five hours: 2 × 5 = 10. The library uses 3 × 2 = 6.","Театр працює п’ять годин: 2 × 5 = 10. Бібліотека: 3 × 2 = 6."],["حسبت ١٢ و٨ في المسألة الجديدة. وفي متابعة اليومين قارنت ١٠ و١٢ وشرحت أثر الزمن.","She found 12 and 8 on the new problem, then compared 10 and 12 and explained time in the two-day check.","У новій задачі отримала 12 і 8, а через два дні порівняла 10 і 12 та пояснила вплив часу."],["اطلب منها تشرح لزميلها لماذا تغيّر الاختيار.","Ask her to explain to a peer why the choice changed.","Попросіть пояснити однокласнику, чому вибір змінився."],["لينا","Lina","Ліна"],["رجعت لنفس الغلطة","Misconception returned","Помилка повторилася"],["اخترت الورق لأن وزنه النهائي ٩٠ كغ.","I chose paper because its final weight is 90 kg.","Я обрала папір, бо його кінцева вага 90 кг."],["اطرحي أول وزن من آخر وزن لكل مادة.","Subtract each material’s initial weight from its final weight.","Від кінцевої ваги кожного матеріалу відніми початкову."],["زاد الورق ١٠ كغ والبلاستيك ٢٠، إذن البلاستيك.","Paper gained 10 kg and plastic 20, so plastic increased more.","Папір додав 10 кг, а пластик 20, отже пластик."],["حلّت مسألة الحصة. بعد يومين اختارت الورق لوصوله إلى ٦٧ كغ، رغم أنّ زيادته ١٩ مقابل ٢٤ للبلاستيك.","She solved the class task. Two days later she chose paper at 67 kg, overlooking gains of 19 versus 24 kg.","На уроці розв’язала. Через два дні обрала папір із 67 кг, хоча прирости становили 19 і 24 кг."],["أرسل تمرين تصحيح، واطلب منها تسمية الفرق بين الوزن والزيادة.","Assign a correction task and ask her to distinguish weight from increase.","Дайте корекційну вправу й попросіть пояснити різницю між вагою та приростом."],["سليم","Salim","Салім"],["حلّ باستقلالية","Solved independently","Розв’язав самостійно"],["مجموع ٤ و٨ و١٢ هو ٢٤. قسمت على ثلاث رحلات فحصلت على ٨ دقائق.","4 + 8 + 12 = 24. Dividing by three trips gives 8 minutes.","4 + 8 + 12 = 24. Ділю на три поїздки й отримую 8 хвилин."],["لم يحتج إلى تلميح.","No hint needed.","Підказка не знадобилась."],["احتفظ بطريقته وكتب خطوات الحساب.","He kept his approach and wrote the calculation steps.","Зберіг свій підхід і записав обчислення."],["في أ: ١٢ ÷ ٢ = ٦. في ب: ١٨ ÷ ٣ = ٦. المتوسطان متساويان.","At A: 12 ÷ 2 = 6. At B: 18 ÷ 3 = 6. Equal means.","На А: 12 ÷ 2 = 6. На Б: 18 ÷ 3 = 6. Середні однакові."],["اطلب منه ابتكار موقف ثالث بمتوسط ٦ دقائق.","Ask him to invent a third stop with a six-minute mean.","Нехай запропонує третю зупинку із середнім 6 хвилин."],["مريم","Maryam","Мар’ям"],["بانتظار مراجعة الحجّة","Argument awaiting review","Аргумент очікує перевірки"],["أقترح موقف السوق لأنه أفضل.","I recommend the market stop because it is better.","Пропоную зупинку біля ринку, бо вона краща."],["أيّ رقم يدعم اقتراحك، ولماذا يهم الركّاب؟","Which number supports your proposal, and why does it matter?","Яке число підтримує пропозицію й чому воно важливе для пасажирів?"],["أضافت مدّة الانتظار وبيّنت فائدة الظلّ.","She added the waiting time and explained the benefit of shade.","Додала час очікування й пояснила користь затінку."],["أقترح السوق؛ ينتظر فيه ٤٠ شخصًا ١٥ دقيقة، والمظلّة تخفّف عنهم طول الانتظار.","I propose the market: 40 people wait 15 minutes, so shade would make the long wait easier.","Пропоную ринок: 40 людей чекають 15 хвилин, тож затінок полегшить тривале очікування."],["راجع دقّة الرقم وصلته بالاختيار، ثم اعتمد تقدير الحجّة.","Review the evidence and its relevance before grading.","Перевірте число та його зв’язок із вибором перед оцінюванням."],["آدم","Adam","Адам"],["متابعة لم تُسلّم","Follow-up not submitted","Перевірку ще не здано"],["اخترت ٣٠٪ بدل ٢٥٪ لأنّ النسبة أكبر.","I chose 30% over 25% because the rate is higher.","Обрав 30% замість 25%, бо відсоток більший."],["احسب اللترات الموفّرة قبل مقارنة الحديقتين.","Calculate litres saved before comparing the gardens.","Спочатку обчисли заощаджені літри."],["ربع ٨٠٠ = ٢٠٠ لتر. و٣٠٪ من ٥٠٠ = ١٥٠ لترًا.","A quarter of 800 is 200 litres. 30% of 500 is 150 litres.","Чверть від 800 — це 200 л, а 30% від 500 — 150 л."],["حسب ١٢٠ و١٣٥ لترًا في الحصة. مسألة اليومين مجدولة وتنتظر إجابته.","He calculated 120 and 135 litres in class. His scheduled follow-up awaits a response.","На уроці отримав 120 та 135 л. Заплановану перевірку ще не здано."],["تحقّق من وصول المهمّة قبل الحكم على ثبات الفهم.","Check task delivery before assessing retention.","Перевірте доставку завдання до оцінки збереження навички."],["اخترت الصوف؛ انخفضت حرارته ٣ درجات فقط، مقابل ٦ للورق و١٠ دون غلاف.","Wool lost just 3 degrees, compared with 6 for paper and 10 with no wrap.","Вовна втратила лише 3 градуси, папір 6, без обгортки 10."],["جمع الصف ١٨ كغ من الورق. أتحقّق من سجلّ الوزن.","The class collected 18 kg of paper. I would check the weighing log.","Клас зібрав 18 кг паперу. Перевірю журнал зважування."],["من ٨:٥٠ إلى ٩:١٠ عشرون دقيقة. نقسم الفترة عند رأس الساعة.","8:50 to 9:10 is 20 minutes. Split the interval at the hour.","Від 8:50 до 9:10 — 20 хвилин. Ділимо проміжок на межі години."],["موعد البدء في الشرق ١٠ وفي الغرب ٩، لذلك يبدأ الغرب أولًا.","The east meeting starts at 10 and the west at 9, so the west starts earlier.","На сході початок о 10, на заході о 9, тому захід починає раніше."],["صفّ العرض","Demo classroom","Демонстраційний клас"],["خمسة طلاب افتراضيين. كل الإجابات والبلاغات هنا أمثلة للعرض.","Five fictional learners. All answers and reports here are presentation examples.","П’ять вигаданих учнів. Усі відповіді та повідомлення тут демонстраційні."],["شاهد مثالًا","View an example","Переглянути приклад"],["الحالة التالية","Next case","Наступний випадок"],["الحالة السابقة","Previous case","Попередній випадок"],["جميع الحالات","All cases","Усі випадки"],["أمثلة الأنشطة التسعة","Nine activity examples","Приклади дев’яти завдань"],["رحلة بيانات المدينة","City data journey","Шлях міських даних"],["اختَر اسمًا لعرض إجابته والتلميح وقرار المعلّم.","Select a learner to see their answer, hint and teaching decision.","Оберіть учня, щоб побачити відповідь, підказку й рішення вчителя."],["ردّ فريق الطاقة: سنراجع أوقات تشغيل المدفأة قبل اعتماد التغيير.","Energy team: we will review heater operating times before approving the change.","Енергокоманда: перевіримо час роботи обігрівача перед затвердженням змін."],["بلاغ تدريب: انقطاع الكهرباء في الجامعة. اختار المعلّم ورقة الطاقة، واعتمدت الإدارة الإشعار.","Training report: university power outage. The teacher selected the energy worksheet and management approved the notice.","Навчальний сигнал: знеструмлення університету. Учитель обрав аркуш про енергію, адміністрація затвердила сповіщення."],["فتح الطالب الإشعار وحلّ المهمّة دون اتصال؛ وصلت الإجابة للمعلّم بعد عودة الشبكة.","The learner opened the notice and worked offline. The answer reached the teacher after reconnecting.","Учень відкрив сповіщення й виконав роботу офлайн. Відповідь надійшла після відновлення зв’язку."],["التوصية: تقليل ساعة تشغيل للمدفأة ذات القدرة ٢ كيلوواط يوفّر ٢ كيلوواط ساعة.","Recommendation: one hour less for a 2 kW heater saves 2 kWh.","Рекомендація: скорочення роботи обігрівача на 2 кВт на годину заощадить 2 кВт·год."]]);

function exampleForActivity(id){
  const profile=presentationCases.find(s=>s[1]===id);
  return profile?[profile[0],profile[6]]:otherExamples[id];
}
function addExample(host,id){
  const data=exampleForActivity(id);if(!data)return;
  const example=make(host,'details');example.className='class-example';make(example,'summary','شاهد مثالًا');
  make(example,'strong',data[0]);make(example,'blockquote',data[1]);
}
function demoLink(host,section='cases',id=''){
  const link=make(host,'a','صفّ العرض');const url=new URL(location.pathname,location.origin);
  url.searchParams.set('view','demo');url.searchParams.set('section',section);if(id)url.searchParams.set('example',id);
  link.href=url.href;if(host.closest('dialog')){link.target='_blank';link.rel='noopener'}link.className='demo-link';return link;
}
function demoClass(section='cases',initial=''){
  show('صفّ العرض');
  const body=el('section','');body.className='sample-class';
  make(body,'p','خمسة طلاب افتراضيين. كل الإجابات والبلاغات هنا أمثلة للعرض.');
  const tabs=make(body,'div');tabs.className='subject-tabs';
  const panes=[['cases','جميع الحالات'],['activities','أمثلة الأنشطة التسعة'],['city','رحلة بيانات المدينة'],['guide','أدوات المعلّم']];
  const content=make(body,'section');let index=Math.max(0,presentationCases.findIndex(s=>s[1]===initial));
  function draw(){
    content.dataset.entrance='slide';content.dataset.motionCue=String(Number(content.dataset.motionCue||0)+1);
    content.replaceChildren();
    for(const btn of tabs.children)btn.setAttribute('aria-pressed',String(btn.dataset.section===section));
    if(section==='cases'){
      make(content,'p','اختَر اسمًا لعرض إجابته والتلميح وقرار المعلّم.');
      const picker=pickField(content,'الطالب',presentationCases.map((p,i)=>[String(i),p[0]+' · '+p[2]]));picker.value=String(index);
      picker.onchange=()=>{index=Number(picker.value);draw();content.querySelector('select').focus()};
      const [name,id,state,first,hint,after,solo,plan]=presentationCases[index];
      make(content,'h3',name+' · '+subjectLessons[id].title);
      for(const [label,text] of [['المحاولة الأولى',first],['تلميح المرشد',hint],['بعد التلميح',after],['المسألة المستقلة',solo],['حصّتي القادمة',plan]]){
        const row=make(content,'article');make(row,'h4',label);make(row,'p',text);
      }
      const buttons=make(content,'div');buttons.className='subject-tabs';
      for(const [step,label] of [[-1,'الحالة السابقة'],[1,'الحالة التالية']]){const btn=make(buttons,'button',label);btn.disabled=index+step<0||index+step>=presentationCases.length;btn.onclick=()=>{index+=step;draw();content.scrollIntoView({block:'start'});content.querySelector('select').focus()}}
    }else if(section==='activities'){
      const entries=Object.entries(subjectLessons);const select=pickField(content,'اختر الدرس',entries.map(([id,l])=>[id,l.title]));
      if(Object.hasOwn(subjectLessons,initial))select.value=initial;
      const result=make(content,'article');
      const render=()=>{initial=select.value;const lesson=subjectLessons[initial],[name,answer]=exampleForActivity(initial);
        result.replaceChildren();make(result,'h4',lesson.title);make(result,'p',lesson.idea);make(result,'h4','مثال محلول');make(result,'p',lesson.model);make(result,'h4',name);make(result,'blockquote',answer)};
      select.onchange=render;render();
    }else if(section==='city'){
      for(const [title,copy] of [['صندوق بلاغات فرق الخليل','بلاغ تدريب: انقطاع الكهرباء في الجامعة. اختار المعلّم ورقة الطاقة، واعتمدت الإدارة الإشعار.'],['إشعار استمرارية التعليم','فتح الطالب الإشعار وحلّ المهمّة دون اتصال؛ وصلت الإجابة للمعلّم بعد عودة الشبكة.'],['توصية الصف','التوصية: تقليل ساعة تشغيل للمدفأة ذات القدرة ٢ كيلوواط يوفّر ٢ كيلوواط ساعة.'],['ردّ فريق الطاقة','ردّ فريق الطاقة: سنراجع أوقات تشغيل المدفأة قبل اعتماد التغيير.']]){const row=make(content,'article');make(row,'h4',title);make(row,'p',copy)}
    }else{
      for(const [title,copy] of [['ملخّص الصف',presentationCases[1][7]],['دروس المواد',subjectLessons.insulate.model],['سجلّ الطالب',presentationCases[0][6]],['المتابعة والتعويض',presentationCases[4][6]],['خطة بديلة لنفس الدرس',subjectLessons.energy.model]]){const row=make(content,'article');make(row,'h4',title);make(row,'p',copy)}
      make(content,'button','تقرير التجارب').onclick=()=>openExperimentReport('energy');
    }
  }
  if(!panes.some(([id])=>id===section))section='cases';
  for(const [key,label] of panes){const btn=make(tabs,'button',label);btn.dataset.section=key;btn.onclick=()=>{section=key;draw()}}
  draw();
}
document.addEventListener('DOMContentLoaded',()=>{
  demoLink(document.getElementById('student-actions'));
  for(const [id,section] of [['city','city'],['hebron','city'],['agents','cases']]){const h=document.querySelector('#'+id+' h2');if(h){const l=demoLink(h.parentNode,section);h.after(l)}}
  const params=new URLSearchParams(location.search);
  if(params.get('view')==='demo'){document.querySelector('#teacher').onclick=()=>demoClass();demoClass(params.get('section')||'cases',params.get('example')||'')}
});
function explainWindow(title){
  let help=modal.querySelector(':scope > .window-help');
  if(!help){help=make(modal,'details');help.className='window-help'}
  help.hidden=title==='صفّ العرض';help.open=false;help.replaceChildren();if(help.hidden)return;
  make(help,'summary','ماذا أعمل في هذه النافذة؟');
  const lessons=Object.entries(subjectLessons);const match=lessons.find(([id,l])=>title===l.title||cases[id]?.title===title);
  let instruction='افتح صفّ العرض لاختيار طالب، ثم قارن إجابته الأولى بنتيجته المستقلة وقرار المعلّم.';
  let section='cases';
  if(match){make(help,'p',match[1].idea);addExample(help,match[0]);section='activities'}
  else{
    if(/تقرير|معلّم|تمرين|متابعة|الحصة|الحصّة|تقييم|إجابات/.test(title)){instruction='ابدأ بالمحاولة الأولى، اقرأ التفسير، ثم قارن الأداء بعد التلميح بالحلّ المستقل.'}
    if(/بيانات|المدينة|قطاع|وكلاء|رحل|فريق|الطاقة في صفّنا/.test(title)){instruction='حدّد مصدر البيانات، افتح القراءة، ثم تتبّع أثرها على النشاط أو الإشعار.';section='city'}
    if(/دخول الطالب/.test(title))instruction='استخدم اسمًا مستعارًا لتجربة نشاطك، أو افتح حالات الطلاب الجاهزة للعرض.';
    make(help,'p',instruction);
  }
  demoLink(help,section,match?.[0]);
}
registerCityTranslations([
 ['ماذا أعمل في هذه النافذة؟','How do I use this window?','Як користуватися цим вікном?'],
 ['افتح صفّ العرض لاختيار طالب، ثم قارن إجابته الأولى بنتيجته المستقلة وقرار المعلّم.','Choose a demo learner and compare the initial response, independent work and teaching decision.','Оберіть учня демонстраційного класу та порівняйте першу відповідь, самостійну роботу й рішення вчителя.'],
 ['ابدأ بالمحاولة الأولى، اقرأ التفسير، ثم قارن الأداء بعد التلميح بالحلّ المستقل.','Start with the first attempt and its explanation, then compare the guided and independent responses.','Почніть з першої спроби й пояснення, потім порівняйте відповіді після підказки та самостійну.'],
 ['حدّد مصدر البيانات، افتح القراءة، ثم تتبّع أثرها على النشاط أو الإشعار.','Check the source, open its reading and follow the effect on the activity or notice.','Перевірте джерело, відкрийте показник і простежте його вплив на завдання чи сповіщення.'],
 ['استخدم اسمًا مستعارًا لتجربة نشاطك، أو افتح حالات الطلاب الجاهزة للعرض.','Use a nickname to try an activity or explore the prepared demo learners.','Скористайтеся псевдонімом для завдання або відкрийте підготовлені приклади учнів.']
]);
