const rationaleOptions={
 energy:['قارنت الطاقة بعد ضرب القدرة بالزمن.','قارنت القدرة وحدها.'],
 water:['قارنت كميّة المياه الموفّرة باللتر.','قارنت نسب التوفير وحدها.'],
 waste:['قارنت مقدار الزيادة بين القياسين.','قارنت الوزنين النهائيين فقط.'],
 crisis:['قارنت المدّة بين الإغلاق والفتح.','قارنت ساعة إعادة الفتح فقط.'],
 health:['قارنت وقت بدء اللقاءين.','قارنت وقت انتهاء اللقاءين.']
};
function pickField(host,title,items){
 const select=make(make(host,'label',title),'select');
 for(const [value,text] of items)make(select,'option',text).value=value;
 return select;
}
function reasoningField(form,id){
 const items=rationaleOptions[id],options=items.map((v,i)=>[v,v]);
 if(crypto.getRandomValues(new Uint8Array(1))[0]%2)options.reverse();
 const sel=pickField(form,'على أي أساس قارنت؟',[['','اختر من القائمة'],...options]);sel.required=true;return sel;
}
function worksheet(host){
 const section=make(host,'details');make(section,'summary','خطة بديلة لنفس الدرس');
 const select=pickField(section,'درس اليوم',catalogue.map(e=>[e.id,(cases[e.id]||e).title]));
 const sheet=make(section,'article');sheet.className='lesson-sheet';
 function draw(){
   sheet.replaceChildren();const id=select.value,c=cases[id],lesson=c||catalogue[0];
   make(sheet,'h3',lesson.title);make(sheet,'p',lesson.skill);make(sheet,'small','الخليل، فلسطين · بيانات ومحاكاة تعليمية');
   const columns=c?c.columns:['الموقف','عدد المنتظرين','دقائق الانتظار'];
   const rows=c?activeCase(id).rounds[0].data.map((r,i)=>[c.names[i],...r]):[['البريد',45,12],['الحديقة',20,8]];
   const table=make(sheet,'table'),head=table.createTHead().insertRow();columns.forEach(v=>make(head,'th',v));
   const body=table.createTBody();for(const row of rows){const tr=body.insertRow();row.forEach(v=>make(tr,'td',String(v)))}
   make(sheet,'p',c?.prompt||'اكتب توصية للمجلس تحدّد الموقف وتستخدم رقمًا وتشرح سبب الأولوية.');
   make(sheet,'p','إجابتي ودليلي');make(sheet,'div').className='answer-lines';
 }
 select.onchange=draw;draw();
 make(section,'button','طباعة الورقة أو حفظها PDF').onclick=()=>{
   const copy=sheet.cloneNode(true);copy.id='print-lesson';document.getElementById(copy.id)?.remove();document.body.append(copy);
   window.addEventListener('afterprint',()=>copy.remove(),{once:true});window.print();
 };
}
function teamInbox(host,sectors,places,apply){
 const box=make(host,'details');make(box,'summary','صندوق بلاغات فرق الخليل');
 const team=pickField(box,'الفريق',Object.entries(sectors).map(([k,v])=>[k,v[0]]));
 const place=pickField(box,'المؤسسة التعليمية',Object.entries(places));
 const mode=pickField(box,'نوع البيانات',[['demo','بلاغ تجريبي'],['team','بلاغ من الفريق']]);
 const condition=pickField(box,'حالة البلاغ',[['active','الخدمة متأثّرة'],['clear','عادت الخدمة']]);
 const input=make(make(box,'label','مفتاح الفريق'),'input');input.type='password';input.autocomplete='off';
 const send=make(box,'button','تسليم البلاغ'),key=make(box,'button','إصدار مفتاح جديد للفريق'),message=make(box,'p'),list=make(box,'div');
 message.setAttribute('role','status');key.hidden=true;
 const refresh=make(box,'button','تحديث البلاغات');
 async function read(){
   const response=await fetch('/api/sector-inbox',{cache:'no-store'});if(!response.ok)throw Error();
   const data=await response.json();key.hidden=!data.owner;input.parentElement.hidden=data.owner;list.replaceChildren();
   if(!data.reports.length){make(list,'p','لم تصل بلاغات بعد.');demoLink(list,'city')}
   for(const r of data.reports){
     const row=make(list,'article');make(row,'strong',sectors[r.sector][0]+' · '+places[r.place]);
     make(row,'p',[r.active?sectors[r.sector][1]:'عادت الخدمة',r.demo?'بلاغ تجريبي':'بلاغ من الفريق',new Date(r.time).toLocaleString(document.documentElement.lang,{timeZone:'Asia/Hebron'})].join(' · '));
     make(row,'button','استخدم البلاغ في الخطة').onclick=()=>apply(r);
   }
 }
 const fail=()=>message.textContent='تعذّر إتمام الطلب. تحقّق من الاتصال ومفتاح الفريق.';
 box.ontoggle=()=>{if(box.open)read().catch(fail)};refresh.onclick=()=>read().catch(fail);
 team.onchange=()=>{input.value='';message.replaceChildren()};
 key.onclick=async()=>{if(!confirm(cityLanguage.translated('إصدار مفتاح جديد يلغي المفتاح السابق لهذا الفريق. متابعة؟')))return;
   try{const res=await fetch('/api/sector-inbox?key&sector='+team.value,{method:'POST'});if(!res.ok)throw Error();message.textContent=(await res.json()).token;message.translate=false}catch{fail()}};
 send.onclick=async()=>{send.disabled=true;try{
   const res=await fetch('/api/sector-inbox?sector='+team.value,{method:'PUT',headers:{'Content-Type':'application/json','X-Team-Key':input.value.trim()},body:JSON.stringify({place:place.value,active:condition.value==='active',demo:mode.value==='demo'})});
   if(!res.ok)throw Error();message.translate=true;message.textContent='وصل البلاغ إلى صندوق المدينة.';await read();
 }catch{fail()}finally{send.disabled=false}};
}
function rationaleIssue(id,a){
 const lower=(a.explanation||'').toLowerCase();
 const powerOnly=id==='energy'&&/(قدرتها? (أعلى|اكبر|أكبر)|higher power|більш[ау] потужність)/u.test(lower)&&!/(زمن|ساع|وقت|مد[ةّ]|تشغيل|hour|time|годин|час)/u.test(lower);
 if(a.basis!==rationaleOptions[id][0]||powerOnly)return a.passed?'الحساب والاختيار صحيحان. راجع أساس المقارنة في تفسيرك.':'راجع أساس المقارنة في تفسيرك.';
 return '';
}
registerCityTranslations([
 ['على أي أساس قارنت؟','What did you compare?','За чим ти порівнював?'],
 ['قارنت الطاقة بعد ضرب القدرة بالزمن.','I compared energy after multiplying power by time.','Я порівняв енергію, помноживши потужність на час.'],
 ['قارنت القدرة وحدها.','I compared power alone.','Я порівняв лише потужність.'],
 ['قارنت كميّة المياه الموفّرة باللتر.','I compared litres saved.','Я порівняв заощаджені літри.'],['قارنت نسب التوفير وحدها.','I compared percentages alone.','Я порівняв лише відсотки.'],
 ['قارنت مقدار الزيادة بين القياسين.','I compared the increases.','Я порівняв прирости.'],['قارنت الوزنين النهائيين فقط.','I compared final weights alone.','Я порівняв лише кінцеву вагу.'],
 ['قارنت المدّة بين الإغلاق والفتح.','I compared closure durations.','Я порівняв тривалість перекриття.'],['قارنت ساعة إعادة الفتح فقط.','I compared reopening times alone.','Я порівняв лише час відкриття.'],
 ['قارنت وقت بدء اللقاءين.','I compared start times.','Я порівняв час початку.'],['قارنت وقت انتهاء اللقاءين.','I compared end times.','Я порівняв час завершення.'],
 ['الحساب والاختيار صحيحان. راجع أساس المقارنة في تفسيرك.','Calculation and choice are correct. Review the reasoning behind your comparison.','Обчислення і вибір правильні. Переглянь пояснення порівняння.'],['راجع أساس المقارنة في تفسيرك.','Review the reasoning behind your comparison.','Переглянь пояснення порівняння.'],
 ['طريقة المقارنة في المحاولة الأولى','Reasoning on the first attempt','Пояснення першої спроби'],['طريقة المقارنة بعد التلميح','Reasoning after a hint','Пояснення після підказки'],['طريقة المقارنة في المسألة الجديدة','Reasoning on the new problem','Пояснення нової задачі'],
 ['خطة بديلة لنفس الدرس','Backup plan for this lesson','Запасний план уроку'],['درس اليوم','Today’s lesson','Сьогоднішній урок'],['إجابتي ودليلي','My answer and evidence','Моя відповідь і докази'],['طباعة الورقة أو حفظها PDF','Print or save as PDF','Надрукувати або зберегти PDF'],
 ['صندوق بلاغات فرق الخليل','Hebron team reports','Повідомлення команд Хеврона'],['الفريق','Team','Команда'],['نوع البيانات','Data type','Тип даних'],['بلاغ تجريبي','Practice report','Навчальне повідомлення'],['بلاغ من الفريق','Team report','Повідомлення команди'],['حالة البلاغ','Service status','Стан послуги'],['الخدمة متأثّرة','Service disrupted','Послугу порушено'],['عادت الخدمة','Service restored','Послугу відновлено'],['مفتاح الفريق','Team key','Ключ команди'],['تسليم البلاغ','Submit report','Подати повідомлення'],['إصدار مفتاح جديد للفريق','Issue a new team key','Видати новий ключ команді'],['تحديث البلاغات','Refresh reports','Оновити повідомлення'],['استخدم البلاغ في الخطة','Apply report to plan','Застосувати до плану'],['لم تصل بلاغات بعد.','No reports yet.','Повідомлень ще немає.'],['وصل البلاغ إلى صندوق المدينة.','Report received.','Повідомлення отримано.'],['تعذّر إتمام الطلب. تحقّق من الاتصال ومفتاح الفريق.','Check the connection and team key.','Перевірте з’єднання та ключ команди.'],['إصدار مفتاح جديد يلغي المفتاح السابق لهذا الفريق. متابعة؟','Replace the previous key for this team?','Замінити попередній ключ цієї команди?']
]);
