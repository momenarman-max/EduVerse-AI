(() => {
  const host=document.querySelector('#hebron'), notices=document.querySelector('#hebron-notice');
  const el=(parent,tag,value)=>{const n=document.createElement(tag);if(value)n.textContent=value;parent.append(n);return n};
  const terms=[];
  const t=(ar,en,uk)=>{terms.push([ar,en,uk]);return ar};
  const sectors={
    transport:[t('المواصلات','Transport','Транспорт'),t('إغلاق طريق الوصول وتأخّر الطلبة','Access road closed; arrivals delayed','Під’їзну дорогу закрито, студенти запізнюються')],
    energy:[t('الطاقة','Energy','Енергетика'),t('انقطاع الكهرباء عن المبنى','Building power outage','У будівлі немає електрики')],
    water:[t('المياه','Water','Вода'),t('انقطاع المياه عن المؤسسة','Campus water interruption','Водопостачання закладу перервано')],
    emergency:[t('الطوارئ','Emergency services','Екстрені служби'),t('تحذير يؤثّر على الدوام الحضوري','Emergency warning affects attendance','Попередження впливає на очні заняття')],
    health:[t('الصحة','Public health','Охорона здоров’я'),t('تنبيه صحي يقيّد التجمّعات','Health advisory limits gatherings','Санітарне попередження обмежує зібрання')],
    waste:[t('النفايات','Waste services','Відходи'),t('تنبيه بيئي في محيط المؤسسة','Environmental alert near campus','Екологічне попередження поблизу закладу')]
  };
  const places={university:t('جامعة افتراضية في مدينة الخليل','Model university in Hebron','Модельний університет у Хевроні'),school:t('مدرسة افتراضية في مدينة الخليل','Model school in Hebron','Модельна школа у Хевроні')};
  const modes={
    offline:t('مهمّة تعويضية قابلة للطباعة أو الحلّ دون اتصال','Printed or offline catch-up task','Друковане або автономне завдання'),
    remote:t('لقاء إلكتروني بدل الحضور إلى المبنى','Online session in place of attendance','Онлайн-заняття замість очного'),
    delay:t('تأخير بداية اللقاء لإتاحة الوصول','Later start to allow time for travel','Пізніший початок для доїзду'),
    onsite:t('استمرار اللقاء حضوريًا','Keep the in-person session','Зберегти очне заняття')
  };
  const levels={normal:t('الدوام مستقر','Routine schedule','Звичайний розклад'),moderate:t('الدوام متأثّر','Teaching disrupted','Заняття порушено'),high:t('أولوية مرتفعة لاستمرار التعليم','High priority for continuity','Високий пріоритет безперервності')};
  const agents=[
    t('وكيل مخاطر التعليم','Education Risk Agent','Агент освітніх ризиків'),
    t('وكيل التخطيط الأكاديمي','Academic Planning Agent','Агент академічного планування'),
    t('وكيل أداء الطالب','Student Performance Agent','Агент успішності'),
    t('وكيل التعلّم المخصّص','Personalized Learning Agent','Агент персоналізованого навчання'),
    t('وكيل تنسيق التعليم','Education Coordination Agent','Агент освітньої координації')
  ];
  const txt={
    reports:t('بلاغات القطاعات','Sector reports','Сигнали секторів'),place:t('المؤسسة التعليمية','Institution','Заклад'),time:t('الساعة المقترحة للمحاضرة أو الحصة','Proposed lesson start','Запропонований час заняття'),busy:t('الجدول التجريبي يحجز الساعة 10:00 للمختبر و12:00 للامتحان.','The sample timetable reserves 10:00 for a lab and 12:00 for an exam.','У розкладі 10:00 зайнято лабораторною, а 12:00 — іспитом.'),
    simulate:t('جرّب أزمة الطرق والكهرباء','Simulate road and power disruption','Змоделювати перекриття дороги та знеструмлення'),
    summary:t('نتيجة تحليل الوكلاء','Agent findings','Результати агентів'), conflict:t('تعارض مع موعد محجوز','Conflict with a reserved session','Конфлікт із зайнятим часом'),free:t('الموعد متاح','Slot available','Час вільний'),
    timeFinal:t('موعد الخطة','Planned time','Час за планом'), example:t('تجربة توضيحية لطالب يحتاج إلى مراجعة النسبة واللترات.','Example learner who needs practice converting percentages to litres.','Приклад учня, який потребує практики переведення відсотків у літри.'),
    examplePlan:t('احسب ٢٠٪ من ٦٠٠ لتر، ثم قارنها بـ١٥٪ من ٩٠٠ لتر. راجع معنى النسبة إذا قارنت النسب وحدها.','Find 20% of 600 litres and 15% of 900 litres, then compare the amounts.','Обчисли 20% від 600 літрів і 15% від 900 літрів, потім порівняй об’єми.'),
    student:t('خطة الطالب على هذا الجهاز','Learning plan on this device','План учня на цьому пристрої'), skill:t('المهارة','Skill','Навичка'), review:t('تحتاج المهارة إلى متابعة','Follow-up needed','Потрібне повторення'), ok:t('حلّ مستقل ناجح','Independent solution succeeded','Самостійне розв’язання успішне'),pending:t('نحتاج محاولة مستقلة قبل الحكم','Awaiting independent evidence','Очікуємо самостійну спробу'),extend:t('اشرح طريقتك لزميل ثم اختبرها في مثال جديد.','Explain your method and test it on another example.','Поясни свій метод і перевір його на новому прикладі.'),
    approval:t('بانتظار اعتماد الإدارة. يمكن تجربة الإشعار على هذا الجهاز.','Awaiting approval. Preview the notice on this device.','Очікує схвалення. Перегляньте повідомлення на цьому пристрої.'),preview:t('محاكاة الاعتماد وعرض إشعار الطالب','Simulate approval and show learner notice','Змоделювати схвалення та переглянути повідомлення'),
    publish:t('اعتماد ونشر إشعار التدريب للمؤسسة','Approve and publish training notice','Схвалити й опублікувати навчальне повідомлення'),notice:t('إشعار استمرارية التعليم','Teaching continuity notice','Повідомлення про заняття'),local:t('معاينة محلية بعد الاعتماد التجريبي','Local preview after simulated approval','Локальний перегляд після тестового схвалення'),shared:t('إشعار تدريب معتمد داخل المنصّة','Approved training notice on the platform','Схвалене навчальне повідомлення на платформі'),fail:t('تعذّر نشر الإشعار. تحقّق من حساب المالك والاتصال.','Publication failed. Check owner sign-in and connection.','Не вдалося опублікувати. Перевірте вхід і з’єднання.'), reset:t('لا توجد بلاغات نشطة','No active reports','Немає активних сигналів')
  };
  modes.hold=t('تعليق اللقاء لحين تحديث الإدارة','Pause the session pending an administrative update','Призупинити заняття до уточнення адміністрації');
  modes.reschedule=t('إعادة جدولة الجزء العملي','Reschedule the practical session','Перенести практичне заняття');
  const reasons={
    regular:t('مكان الحصّة متاح ضمن الافتراضات الحالية.','The teaching space is available under the current assumptions.','За поточних умов приміщення доступне.'),
    warning:t('تحذير الطوارئ ما زال نشطًا. تراجع الإدارة البلاغ قبل اعتماد أيّ استئناف.','An emergency warning is active. Management reviews it before authorising resumption.','Діє попередження. Адміністрація перевіряє його перед відновленням занять.'),
    equipment:t('تحتاج التجربة إلى حضور وتجهيزات. تحدّد الإدارة موعدًا بعد تأكيد إتاحة المختبر.','The practical requires attendance and equipment. A new slot needs confirmed lab availability.','Практична робота потребує присутності й обладнання. Новий час визначать після підтвердження доступності лабораторії.'),
    road:t('موعد وصول الطلبة غير مؤكّد في بلاغ الطريق.','The transport report does not confirm when learners can arrive.','Час прибуття учнів ще не підтверджено.'),
    gathering:sectors.health[1],facility:t('لم تؤكّد المؤسسة وجود قاعة بديلة مناسبة.','The institution has not confirmed a suitable alternative room.','Заклад ще не підтвердив придатне резервне приміщення.'),
    arrival:t('بُني التأخير على أول ساعة وصول أكّدها فريق المواصلات.','The delay uses the earliest arrival confirmed by transport.','Затримку визначено за найранішим підтвердженим часом прибуття.'),
    alternative:t('أكّدت المؤسسة توفر قاعة مناسبة ومجهّزة للحصّة.','The institution confirmed an equipped alternative room.','Заклад підтвердив доступність обладнаної аудиторії.')
  };
  const directions={
    hold:t('تابع إشعار المؤسسة التالي. تبقى المهمّة معلّقة حتى مراجعة البلاغ.','Check the next institutional notice. Work remains on hold until review.','Стежте за наступним повідомленням закладу. Завдання призупинено до перегляду.'),
    reschedule:t('تابع موعد المختبر الجديد في إشعار الإدارة.','Check the next notice for the new laboratory booking.','Новий час лабораторної буде в повідомленні адміністрації.'),
    remote:t('افتح قناة الصف المعتادة في الموعد الظاهر. المعلّم يضع رابط اللقاء هناك.','Open the usual class channel at the listed time for the teacher’s meeting link.','У зазначений час відкрийте звичний канал класу для отримання посилання.'),
    offline:t('اشتغل على ورقة الدرس المُجهّزة حين تتاح لك. اتفق مع المعلّم على التسليم ورقيًا أو عند عودة الاتصال.','Use the prepared worksheet when available. Arrange paper submission or delivery after reconnection.','Виконайте підготовлений аркуш за можливості. Узгодьте паперове подання або надсилання після відновлення зв’язку.'),
    onsite:t('راجع القاعة في قناة المؤسسة قبل بدء الحصّة.','Check the room in the institutional channel before the session.','Перед заняттям уточніть аудиторію в каналі закладу.'),
    delay:t('اعتمد الموعد المعدّل بعد تحديث فريق المواصلات.','Use the revised time following the transport update.','Орієнтуйтеся на оновлений час після підтвердження транспорту.')
  };
  const prompts={
    format:t('طبيعة الحصّة','Session type','Тип заняття'), theory:t('درس نظري','Theory lesson','Теоретичний урок'),lab:t('مختبر يتطلّب تجهيزات','Equipment-dependent practical','Практична робота з обладнанням'),
    room:t('قاعة بديلة مجهّزة ومؤكّدة','Confirmed equipped alternative room','Підтверджене резервне приміщення'),
    connected:t('تأكّد المعلّم من اتصال الطلبة وقدرتهم على حضور لقاء مباشر','Teacher confirmed learners can join a live session','Учитель підтвердив можливість учнів долучитися онлайн'),
    arrival:t('أقرب ساعة وصول مؤكّدة بعد بلاغ الطريق','Earliest confirmed arrival after road disruption','Найраніший підтверджений час прибуття'),unknown:t('غير مؤكّد','Unconfirmed','Не підтверджено'),
    review:t('مراجعة الخطة بعد الاعتماد','Review after approval','Перегляд після затвердження'),next:t('موعد مراجعة الإدارة','Administrative review due','Час перегляду адміністрацією'),
    stale:t('هذه الخطة تحتاج تحديثًا من الإدارة. راجع قناة المؤسسة لمعرفة القرار الحالي.','This plan needs a fresh review. Check the institutional channel for the current decision.','План потребує перегляду. Уточніть чинне рішення в каналі закладу.'),
    legacy:t('إشعار سابق دون وقت مراجعة موثّق','Earlier notice without a recorded review time','Попереднє повідомлення без часу перегляду'),
    minute:t('دقيقة','minutes','хв'),when:t('موعد الحصّة الأصلية','Original lesson time','Початковий час заняття'),
    paper:t('للتحضير الورقي، يختار المعلّم نفس الدرس من «خطة بديلة لنفس الدرس».','For paper delivery choose the same lesson in the backup worksheet tool.','Для паперового формату оберіть той самий урок у запасному плані.')
  };
  const importName=t('استيراد بلاغ فريق من ملف JSON','Import a team report (JSON)','Імпортувати сигнал команди (JSON)');
  const badReport=t('تحقّق من رمز القطاع وقيمة active واسم المؤسسة في الملف.','Check the sector code, active flag and institution.','Перевірте код сектору, значення active та заклад.');
  const loaded=t('أُدرج البلاغ في المسوّدة. راجع الخطة قبل اعتمادها.','Report added to draft. Review the plan before approval.','Сигнал додано до чернетки. Перегляньте план перед схваленням.');
  registerCityTranslations(terms);
  const field=(parent,title,options)=>{const l=el(parent,'label',title),s=el(l,'select');for(const [v,label] of options)el(s,'option',label).value=v;return s};
  const controls=el(host,'div');controls.className='hebron-controls';
  const place=field(controls,txt.place,Object.entries(places));
  const slot=field(controls,txt.time,[9,10,11,12].map(i=>[i,i+':00']));
  const subject=field(controls,'درس اليوم',['energy','water','shelter'].map(id=>[id,subjectLessons[id].title]));
  const format=field(controls,prompts.format,[['theory',prompts.theory],['lab',prompts.lab]]);
  const review=field(controls,prompts.review,[15,30,60].map(n=>[n,n+' '+prompts.minute]));review.value='30';
  el(host,'p',txt.busy);
  const box=el(host,'fieldset');el(box,'legend',txt.reports);
  const checks={};
  for(const [id,[team,report]] of Object.entries(sectors)){
    const label=el(box,'label'),input=el(label,'input');input.type='checkbox';checks[id]=input;
    const line=el(label,'span');el(line,'strong',team);el(line,'small',report);
  }
  const conditions=el(host,'div');conditions.className='plan-conditions';
  const arrival=field(conditions,prompts.arrival,[[0,prompts.unknown],...[9,10,11,12,13,14].map(n=>[n,n+':00'])]);
  function flag(text){const label=el(conditions,'label'),control=el(label,'input');control.type='checkbox';el(label,'span',text);return control}
  const connected=flag(prompts.connected),room=flag(prompts.room);
  const scenario=el(host,'button',txt.simulate),out=el(host,'div');out.className='hebron-output';
  const exchange=document.createElement('details');host.insertBefore(exchange,scenario);
  el(exchange,'summary',importName);
  el(exchange,'code','{"sector":"transport","place":"university","active":true}');
  el(exchange,'p',hebronSectors.join(' · '));el(exchange,'p','university / school');
  const upload=el(exchange,'input');upload.type='file';upload.accept='.json,application/json';upload.setAttribute('aria-label',importName);
  const receipt=el(exchange,'p');receipt.setAttribute('role','status');
  upload.onchange=async()=>{
    const f=upload.files[0];if(!f)return;
    try{
      if(f.size>16384)throw Error();
      const report=JSON.parse(await f.text());
      if(!hebronSectors.includes(report.sector)||report.place!==place.value||typeof report.active!=='boolean')throw Error();
      checks[report.sector].checked=report.active;draw();receipt.textContent=loaded;
    }catch{receipt.textContent=badReport}
    upload.value='';
  };
  const teamTools=document.createElement('section');teamTools.className='city-services';controls.before(teamTools);
  el(teamTools,'h3','أدوات فرق المدينة');teamTools.append(exchange);
  teamInbox(teamTools,sectors,places,r=>{
    if(place.value!==r.place){place.value=r.place;room.checked=false;connected.checked=false;arrival.value='0';for(const k of hebronSectors)checks[k].checked=false}
    checks[r.sector].checked=r.active;draw();out.scrollIntoView({block:'start'});
  });
  worksheet(teamTools);
  const planTitle=document.createElement('h3');planTitle.textContent='إعداد خطة المؤسسة';controls.before(planTitle);
  const resultTitle=document.createElement('h3');resultTitle.textContent=txt.summary;out.before(resultTitle);
  const values=()=>({place:place.value,slot:Number(slot.value),alerts:hebronSectors.filter(k=>checks[k].checked),format:format.value,subject:subject.value,review:Number(review.value),access:checks.transport.checked?Number(arrival.value):0,connected:connected.checked,room:room.checked});
  function notice(node,input,label){
    node.replaceChildren();el(node,'strong',label);el(node,'p',places[input.place]);const d=hebronDecision(input);
    el(node,'p',subjectLessons[input.subject||'energy'].title);el(node,'p',prompts.when+' · '+input.slot+':00');
    if(input.approvedAt){const due=input.approvedAt+(input.review||30)*60000;el(node,'p',prompts.next+' · '+new Date(due).toLocaleString(document.documentElement.lang,{timeZone:'Asia/Hebron'}));
      if(Date.now()>=due){el(node,'strong',prompts.stale);return false}
    }else if(label===txt.shared){el(node,'p',prompts.legacy);el(node,'p',prompts.stale);return false}
    el(node,'strong',modes[d.mode]);el(node,'p',reasons[d.reason]);if(d.hour!==null)el(node,'p',txt.timeFinal+' · '+d.hour+':00');
    el(node,'p',directions[d.mode]);return true;
  }
  function stage(i){const a=el(out,'article');el(a,'h3',agents[i]);return a}
  let owner=false;
  function draw(){
    const input=values(),d=hebronDecision(input);
    out.dataset.entrance='fade';const decisionCue=[d.mode,d.level,d.reason,d.hour].join('/');if(out.dataset.motionCue!==decisionCue)out.dataset.motionCue=decisionCue;
    out.replaceChildren();
    arrival.parentElement.hidden=!input.alerts.includes('transport');room.parentElement.hidden=!input.alerts.some(k=>['water','energy','waste'].includes(k));
    connected.parentElement.hidden=!input.alerts.length;
    const risk=stage(0);el(risk,'strong',levels[d.level]);if(!input.alerts.length)el(risk,'p',txt.reset);
    input.alerts.forEach(k=>el(risk,'p',sectors[k][1]));
    const plan=stage(1);el(plan,'strong',modes[d.mode]);el(plan,'p',reasons[d.reason]);el(plan,'p',directions[d.mode]);
    if(d.conflict)el(plan,'p',txt.conflict+' · '+d.conflict+':00');if(d.hour!==null)el(plan,'p',txt.timeFinal+' · '+d.hour+':00');
    if(d.mode==='offline')el(plan,'p',prompts.paper);
    const perf=stage(2),personal=stage(3);
    const entries=Object.entries(state.lessons||{}).filter(([key,l])=>cases[key]&&l.first);
    if(d.mode==='hold'){el(perf,'p',txt.pending);el(personal,'p',directions.hold)}else {
    if(state.flow?.shelterTransfer){el(perf,'p','مظلّة واحدة');el(perf,'p',txt.pending);el(personal,'p','راجع ارتباط الرقم بالموقع وسبب الأولوية.')}
    if(!entries.length&&!state.flow?.shelterTransfer){el(perf,'p',txt.pending);el(personal,'strong',subjectLessons[input.subject].title);el(personal,'p',subjectLessons[input.subject].idea)}
    for(const [key,log] of entries){
      el(perf,'strong',cases[key].skill);el(perf,'p',!log.transfer?txt.pending:log.transfer.passed?txt.ok:txt.review);
      el(personal,'strong',cases[key].skill);el(personal,'p',log.transfer?.passed?txt.extend:cases[key].hint);
    }
    }
    const coord=stage(4);el(coord,'p',txt.approval);
    const demo=el(coord,'button',txt.preview),feedback=el(coord,'div');feedback.setAttribute('role','status');
    demo.onclick=()=>notice(feedback,input,txt.local);
    if(owner){const send=el(coord,'button',txt.publish);send.onclick=async()=>{
      send.disabled=true;
      try{const res=await fetch('/api/hebron-notice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)});
        if(!res.ok)throw Error();notice(feedback,input,txt.shared);readNotice();
      }catch{el(feedback,'p',txt.fail);send.disabled=false}
    }}
  }
  scenario.onclick=()=>{for(const k of hebronSectors)checks[k].checked=['transport','energy'].includes(k);place.value='university';slot.value='10';format.value='theory';subject.value='energy';arrival.value='0';connected.checked=false;room.checked=false;draw()};
  place.onchange=()=>{room.checked=false;connected.checked=false;arrival.value='0';for(const k of hebronSectors)checks[k].checked=false;receipt.textContent=''};
  host.addEventListener('change',draw);draw();
  let requestNumber=0,lastNotice='';
  async function readNotice(){const current=++requestNumber;try{
    const res=await fetch('/api/hebron-notice');if(!res.ok)return;
    const data=await res.json();if(current!==requestNumber)return;if(data.owner!==owner){owner=data.owner;draw()}
    const published=(data.notices||(data.input?[data.input]:[])).filter(validHebronInputs);
    const signature=JSON.stringify([document.documentElement.lang,published,published.map(i=>Date.now()>=i.approvedAt+i.review*60000)]);
    if(lastNotice===signature)return;lastNotice=signature;
    notices.replaceChildren();notices.hidden=!published.length;
    for(const input of published){const card=el(notices,'article'),active=notice(card,input,txt.shared);
      if(active&&learner){const code=localStorage.getItem('recent-room-'+learner.token);if(code){roomApi('mine',code).then(d=>{if(d.room.place===input.place&&card.isConnected)roomButton(card,'تأكيد الخطة في حصّتي',()=>studentRoom(code))}).catch(()=>{})}}
      if(active&&hebronDecision(input).mode==='offline'&&(!input.subject||input.subject==='energy')){
        const link=el(card,'a','افتح مهمّة الطاقة التعويضية');link.href='/energy-task.html';
        const note=el(card,'p','جارٍ تجهيز المهمّة للاستخدام دون اتصال…');
        (async()=>{try{
          await navigator.serviceWorker.register('/energy-offline-sw.js');
          await navigator.serviceWorker.ready;
          note.textContent='المهمّة جاهزة للفتح والحلّ دون اتصال على هذا الجهاز.';
        }catch{note.textContent='افتح المهمّة الآن واتركها مفتوحة قبل انقطاع الاتصال.'}})();
      }
    }
  }catch{}}
  readNotice();window.addEventListener('focus',readNotice);window.addEventListener('city-language-change',readNotice);setInterval(()=>{if(!document.hidden)readNotice()},60000);
  document.querySelector('dialog')?.addEventListener('close',draw);
})();
