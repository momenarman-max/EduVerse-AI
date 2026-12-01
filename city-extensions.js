const extraActivities={
  "waitmean": {
    "sub": "math",
    "art": "bus",
    "title": "متوسط انتظار الحافلة",
    "domain": "المواصلات",
    "idea": "لإيجاد المتوسط، اجمع أزمنة الانتظار واقسم على عدد الرحلات.",
    "model": "عند موقف في الخليل، كانت فترات الانتظار ٣ و٥ و٧ دقائق. المتوسط ١٥ ÷ ٣ = ٥ دقائق.",
    "q": "انتظر ركّاب ثلاث رحلات ٤ و٨ و١٢ دقيقة. ما متوسط الانتظار؟",
    "choices": [
      "٨ دقائق",
      "٢٤ دقيقة"
    ],
    "why": "المجموع ٢٤ دقيقة. نقسمه على ٣ رحلات فنحصل على ٨ دقائق.",
    "right": 0,
    "task": "الموقف أ: ٣ و٩ دقائق. الموقف ب: ٥ و٦ و٧ دقائق. أيّهما أقلّ متوسطًا؟ فسّر بحساب المتوسطين.",
    "options": [
      "الموقف أ",
      "الموقف ب",
      "المتوسطان متساويان"
    ],
    "answer": 2
  },
  "insulate": {
    "sub": "science",
    "art": "insulation",
    "title": "أيّ غلاف يحفظ الحرارة؟",
    "domain": "الطاقة",
    "idea": "قارن انخفاض الحرارة خلال الزمن نفسه، مع تثبيت كمية الماء وحرارته الأولى ونوع الوعاء.",
    "model": "بدأ كوبان عند ٦٠°م. بعد عشر دقائق صار الأول ٥٤°م والثاني ٥٠°م. فقد الأول ٦ درجات والثاني ١٠؛ حفظ غلاف الأول الحرارة أكثر.",
    "q": "في أي تجربة نقدر نقارن الغلافين بعدل؟",
    "choices": [
      "نغيّر الغلاف وكمية الماء معًا",
      "نغيّر الغلاف وحده"
    ],
    "why": "تثبيت بقية الشروط يساعدنا على تفسير الفرق بأثر الغلاف.",
    "right": 1,
    "task": "بدأت أكواب متطابقة عند ٥٠°م وبنفس كمية الماء. بعد ١٠ دقائق: الصوف ٤٧°م، الورق ٤٤°م، دون غلاف ٤٠°م. أيّ حالة فقدت أقل حرارة؟ استشهد بمقدار الانخفاض.",
    "options": [
      "غلاف الصوف",
      "غلاف الورق",
      "دون غلاف"
    ],
    "answer": 0
  },
  "factopinion": {
    "sub": "arabic",
    "art": "bulletin",
    "title": "الخبر والرأي في نشرة الحيّ",
    "domain": "الخدمات البلدية",
    "idea": "الخبر القابل للتحقّق يمكن فحصه بسجلّ أو ملاحظة. الرأي يعبّر عن تفضيل أو حكم شخصي.",
    "model": "«زُرعت عشر شجرات» عبارة يمكن التحقّق منها بعدّ الأشجار. «هذا أجمل شارع» تعكس ذوق الكاتب.",
    "q": "أيّ عبارة يمكن فحصها في سجلّ المكتبة؟",
    "choices": [
      "زار المكتبة ٣٠ قارئًا أمس.",
      "المكتبة أمتع مكان في الحيّ."
    ],
    "why": "عدد الزوّار يمكن مراجعته، أمّا المتعة فتختلف من شخص لآخر.",
    "right": 0,
    "task": "تريد تحرير نشرة محايدة لمدرسة في الخليل. اختر عبارة يمكن التحقّق منها، واذكر مصدرًا مناسبًا لفحصها.",
    "options": [
      "الحملة أجمل مبادرة.",
      "جمع الصف ١٨ كغ من الورق.",
      "كل الحملات مملّة."
    ],
    "answer": 1
  }
};
registerCityTranslations([["متوسط انتظار الحافلة","Mean bus waiting time","Середній час очікування автобуса"],["المواصلات","Transport","Транспорт"],["لإيجاد المتوسط، اجمع أزمنة الانتظار واقسم على عدد الرحلات.","Add the waiting times and divide by the number of trips.","Додай час очікування й поділи на кількість поїздок."],["عند موقف في الخليل، كانت فترات الانتظار ٣ و٥ و٧ دقائق. المتوسط ١٥ ÷ ٣ = ٥ دقائق.","At a Hebron stop the waits were 3, 5 and 7 minutes. The mean is 15 ÷ 3 = 5 minutes.","На зупинці Хеврона чекали 3, 5 та 7 хвилин. Середнє: 15 ÷ 3 = 5 хвилин."],["انتظر ركّاب ثلاث رحلات ٤ و٨ و١٢ دقيقة. ما متوسط الانتظار؟","Three trips had waits of 4, 8 and 12 minutes. What was the mean?","Для трьох поїздок чекали 4, 8 і 12 хвилин. Яке середнє?"],["٨ دقائق","8 minutes","8 хвилин"],["٢٤ دقيقة","24 minutes","24 хвилини"],["المجموع ٢٤ دقيقة. نقسمه على ٣ رحلات فنحصل على ٨ دقائق.","Divide the total of 24 minutes by 3 trips to get 8 minutes.","Поділи суму 24 хвилини на 3 поїздки й отримаєш 8 хвилин."],["الموقف أ: ٣ و٩ دقائق. الموقف ب: ٥ و٦ و٧ دقائق. أيّهما أقلّ متوسطًا؟ فسّر بحساب المتوسطين.","Stop A: 3 and 9 minutes. Stop B: 5, 6 and 7 minutes. Which mean is lower? Show both calculations.","Зупинка А: 3 і 9 хвилин. Зупинка Б: 5, 6 і 7 хвилин. Де середнє менше? Наведи обидва обчислення."],["الموقف أ","Stop A","Зупинка А"],["الموقف ب","Stop B","Зупинка Б"],["المتوسطان متساويان","Equal means","Середні однакові"],["أيّ غلاف يحفظ الحرارة؟","Which wrap retains heat?","Яка обгортка зберігає тепло?"],["الطاقة","Energy","Енергетика"],["قارن انخفاض الحرارة خلال الزمن نفسه، مع تثبيت كمية الماء وحرارته الأولى ونوع الوعاء.","Compare temperature drops over equal time with the same water volume, starting temperature and container.","Порівняй спад температури за однаковий час, об’єм води, початкову температуру й тип посудини."],["بدأ كوبان عند ٦٠°م. بعد عشر دقائق صار الأول ٥٤°م والثاني ٥٠°م. فقد الأول ٦ درجات والثاني ١٠؛ حفظ غلاف الأول الحرارة أكثر.","Two cups start at 60°C. After ten minutes they reach 54°C and 50°C. The first lost 6 degrees and the second 10, so the first wrap retained more heat.","Дві чашки мали 60°C. Через десять хвилин мають 54°C і 50°C. Перша втратила 6 градусів, друга 10: перша обгортка зберегла більше тепла."],["في أي تجربة نقدر نقارن الغلافين بعدل؟","Which experiment fairly compares the wraps?","У якому досліді порівняння обгорток коректне?"],["نغيّر الغلاف وكمية الماء معًا","Change both wrap and water volume","Змінюємо обгортку й об’єм води"],["نغيّر الغلاف وحده","Change only the wrap","Змінюємо лише обгортку"],["تثبيت بقية الشروط يساعدنا على تفسير الفرق بأثر الغلاف.","Keeping the other conditions fixed isolates the effect of the wrap.","Однакові інші умови допомагають визначити вплив обгортки."],["بدأت أكواب متطابقة عند ٥٠°م وبنفس كمية الماء. بعد ١٠ دقائق: الصوف ٤٧°م، الورق ٤٤°م، دون غلاف ٤٠°م. أيّ حالة فقدت أقل حرارة؟ استشهد بمقدار الانخفاض.","Identical cups with equal water volumes start at 50°C. After 10 minutes: wool 47°C, paper 44°C, bare 40°C. Which lost the least heat? Cite the temperature drop.","Однакові чашки з однаковим об’ємом води мали 50°C. Через 10 хв: вовна 47°C, папір 44°C, без обгортки 40°C. Де втрачено найменше тепла? Наведи спад температури."],["غلاف الصوف","Wool wrap","Вовняна обгортка"],["غلاف الورق","Paper wrap","Паперова обгортка"],["دون غلاف","No wrap","Без обгортки"],["الخبر والرأي في نشرة الحيّ","Fact and opinion in a local bulletin","Факт і думка в місцевому бюлетені"],["الخدمات البلدية","Municipal services","Міські служби"],["الخبر القابل للتحقّق يمكن فحصه بسجلّ أو ملاحظة. الرأي يعبّر عن تفضيل أو حكم شخصي.","A factual claim can be checked against a record or observation. An opinion expresses a preference or judgment.","Фактичне твердження можна перевірити записом чи спостереженням. Думка виражає вподобання або оцінку."],["«زُرعت عشر شجرات» عبارة يمكن التحقّق منها بعدّ الأشجار. «هذا أجمل شارع» تعكس ذوق الكاتب.","“Ten trees were planted” can be checked by counting. “This is the prettiest street” reflects the writer’s taste.","«Посадили десять дерев» можна перевірити підрахунком. «Це найгарніша вулиця» відображає смак автора."],["أيّ عبارة يمكن فحصها في سجلّ المكتبة؟","Which statement could the library register verify?","Яке твердження можна перевірити в журналі бібліотеки?"],["زار المكتبة ٣٠ قارئًا أمس.","Thirty readers visited yesterday.","Учора прийшло 30 читачів."],["المكتبة أمتع مكان في الحيّ.","The library is the most enjoyable place in the neighbourhood.","Бібліотека — найцікавіше місце в районі."],["عدد الزوّار يمكن مراجعته، أمّا المتعة فتختلف من شخص لآخر.","The visitor count can be checked. Enjoyment varies from person to person.","Кількість відвідувачів можна перевірити. Вподобання різняться."],["تريد تحرير نشرة محايدة لمدرسة في الخليل. اختر عبارة يمكن التحقّق منها، واذكر مصدرًا مناسبًا لفحصها.","Edit a neutral bulletin for a Hebron school. Choose a verifiable statement and name a suitable source for checking it.","Для нейтрального бюлетеня школи Хеврона обери твердження, яке можна перевірити, і назви відповідне джерело."],["الحملة أجمل مبادرة.","The campaign is the nicest initiative.","Це найгарніша ініціатива."],["جمع الصف ١٨ كغ من الورق.","The class collected 18 kg of paper.","Клас зібрав 18 кг паперу."],["كل الحملات مملّة.","All campaigns are boring.","Усі кампанії нудні."],["اختياري ودليلي","My choice and evidence","Мій вибір і доказ"],["اعرض تسليمات هذا النشاط","View submissions for this activity","Показати відповіді на це завдання"],["لم تصل تسليمات بعد.","No submissions yet.","Відповідей ще немає."],["تمّ التسليم. اختيارك صحيح.","Submitted. Your choice is correct.","Надіслано. Вибір правильний."],["تمّ التسليم. راجع اختيارك مع المعلّم.","Submitted. Review your choice with the teacher.","Надіслано. Обговори вибір з учителем."],["اختر إجابة واكتب دليلك.","Choose an answer and explain your evidence.","Обери відповідь та обґрунтуй її."],["اكتب تفسيرك","Write your explanation","Запиши пояснення"],["يختار الإجابة ويدعمها بدليل يتصل بالسؤال.","Selects an answer and supports it with relevant evidence.","Обирає відповідь і підкріплює її доречним доказом."]]);
Object.assign(subjectLessons,extraActivities);
function extraApplication(id){
  if(!learner){sessionStorage.setItem('extra-resume',id);askName();return}
  const activity=extraActivities[id];show(activity.title);const body=el('section','');body.className='subject-lesson';
  make(body,'h3','التطبيق المستقل');make(body,'p',activity.task);
  const form=make(body,'form');
  const choices=pickField(form,'اختياري',[['','اختر من القائمة'],...activity.options.map((v,i)=>[String(i),v])]);choices.required=true;
  const reason=make(make(form,'label','اكتب تفسيرك'),'textarea');reason.required=true;reason.maxLength=500;
  const drafts=state.extraWork||={};const prev=drafts[id]||{};choices.value=prev.choice??'';reason.value=prev.reason||'';
  function saveDraft(){drafts[id]={choice:choices.value,reason:reason.value};save()}
  form.oninput=saveDraft;
  const send=make(form,'button','تسليم المحاولة المستقلة'),note=make(body,'p');note.setAttribute('role','status');
  form.onsubmit=async e=>{e.preventDefault();if(!reason.value.trim()){note.textContent='اختر إجابة واكتب دليلك.';return}saveDraft();send.disabled=true;
    try{const r=await fetch('/api/extension?activity='+id,{method:'POST',headers:{'Content-Type':'application/json','X-Learner-Key':learner.token},body:JSON.stringify({name:learner.name,choice:Number(choices.value),reason:reason.value})});
      if(!r.ok)throw Error();const data=await r.json();note.textContent=data.correct?'تمّ التسليم. اختيارك صحيح.':'تمّ التسليم. راجع اختيارك مع المعلّم.';
    }catch{note.textContent='تعذّر الاتصال. حاول مجددًا.'}finally{send.disabled=false}
  };
}
function extraTeacher(host,id){
  const button=make(host,'button','اعرض تسليمات هذا النشاط'),results=make(host,'section');results.setAttribute('aria-live','polite');
  button.onclick=async()=>{button.disabled=true;results.replaceChildren();try{
    const r=await fetch('/api/extension?activity='+id,{cache:'no-store'});if(r.status===401||r.status===403){make(results,'p','نتائج الصف متاحة لحساب مالك الموقع.');addExample(results,id);return}
    if(!r.ok)throw Error();const records=await r.json();if(!records.length){make(results,'p','لم تصل تسليمات بعد.');addExample(results,id)}
    for(const rec of records){const item=make(results,'article');make(item,'h4',rec.name).translate=false;make(item,'p',extraActivities[id].options[rec.choice]);make(item,'strong',rec.correct?'اختيار صحيح':'الاختيار يحتاج مراجعة');make(item,'blockquote',rec.reason).translate=false}
  }catch{make(results,'p','تعذّر الاتصال. حاول مجددًا.')}finally{button.disabled=false}};
}
for(const [id,lesson] of Object.entries(extraActivities)){
  const card=make(document.querySelector('#lesson-list'),'article');card.dataset.lesson=id;
  make(card,'small',subjectNames[lesson.sub]+' · '+lesson.domain);make(card,'h3',lesson.title);make(card,'p',lesson.idea);
  const actions=make(card,'div');actions.className='lesson-actions';
  make(actions,'button','ابدأ الدرس').onclick=()=>openSubjectLesson(id);
  const url=new URL(location.pathname,location.origin);url.searchParams.set('lesson',id);
  const link=make(actions,'a','رابط النشاط');link.href=url.href;link.className='extra-link';
}
document.addEventListener('DOMContentLoaded',()=>{const id=sessionStorage.getItem('extra-resume');sessionStorage.removeItem('extra-resume');if(learner&&Object.hasOwn(extraActivities,id))extraApplication(id)});
registerCityTranslations([["الاختيار يحتاج مراجعة","Choice needs review","Вибір потребує перегляду"]]);
