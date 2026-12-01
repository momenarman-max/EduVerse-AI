function labSection(host,title){
  const box=make(host,'section');box.className='lesson-lab';make(box,'h3',title);return box;
}
function labSelect(host,label,items){
  const select=pickField(host,label,[['','اختر إجابة'],...items]);select.required=true;return select;
}
function labRange(host,label,min,max,step,value,format){
  const wrap=make(host,'label',label),readout=make(wrap,'output'),input=make(wrap,'input');
  input.type='range';input.min=min;input.max=max;input.step=step;input.value=value;input.dir='ltr';
  const paint=()=>{const s=format(input.valueAsNumber);readout.value=s;input.setAttribute('aria-valuetext',s)};
  input.addEventListener('input',paint);paint();return input;
}
const roadHints={
  'closing-clock':'هاي الساعة اللي فتح فيها الطريق. كم دقيقة مرّت من وقت الإغلاق؟',
  markers:'راجع البلاغين وحدّد وقت الإغلاق ووقت الفتح على الخطّ.',
  duration:'احسب الدقائق حتى رأس الساعة، ثم أضف الدقائق بعدها.'
};
function roadLab(host,code,lab){
  const box=labSection(host,'مختبر الطريق · الوقت والمدّة');
  function render(){
    box.replaceChildren();make(box,'h3','مختبر الطريق · الوقت والمدّة');
    const stage=!lab.first?'first':!lab.first.correct&&!lab.corrected?'corrected':!lab.independent?'independent':'delayed';
    if(lab.first&&stage==='corrected'){const receipt=make(box,'details');make(receipt,'summary','محاولتي الأولى');make(receipt,'p',lab.first.answer+' · '+(lab.first.correct?'صحيحة':roadHints[lab.first.issue]));}
    if(stage==='delayed'){
      make(box,'p',lab.independent.correct?'حللت المسألة الجديدة باستقلالية.':'تحتاج إجابتك المستقلّة إلى مراجعة.');
      if(!code)return;
      if(lab.delayed){make(box,'strong',lab.delayed.correct?'حللت متابعة اليومين باستقلالية.':'وصلت متابعة اليومين وتحتاج إلى مراجعة.');return}
      const due=lab.independent.time+roadDelay;
      if(Date.now()<due){make(box,'p','تفتح مسألة جديدة دون تلميح في '+new Date(due).toLocaleString(document.documentElement.lang,{timeZone:'Asia/Hebron'})+' · توقيت الخليل');return}
    }
    const assisted=stage==='corrected',solo=stage==='independent'||stage==='delayed';
    make(box,'h4',solo?(stage==='delayed'?'متابعة اليومين · بدون تلميح':'طريق آخر · حلّ مستقل'):'بلاغا المواصلات · مثال تدريبي');
    if(assisted)make(box,'blockquote',roadHints[lab.first.issue]);
    const [a,b]=roadRounds[stage],lo=Math.floor(a/30)*30-5,hi=Math.ceil(b/30)*30+5;
    const notices=make(box,'div');notices.className='lab-reports';
    make(notices,'p','إغلاق الطريق · '+clockLabel(a));make(notices,'p','إعادة فتح الطريق · '+clockLabel(b));
    const form=roomForm(box,solo?'سلّم محاولتي المستقلّة':'تحقّق من إجابتي',async()=>{
      const entry={stage,start:start.valueAsNumber,end:end.valueAsNumber,answer:minutes.value.trim()};
      const result=roadResult(stage,entry);if(!result)throw Error('أدخل عدد الدقائق أو الوقت الذي توصّلت إليه.');
      if(assisted&&!result.correct){note.textContent=roadHints[result.issue];return}
      lab[stage]=code?await roomApi('road',code,entry):{...result,time:Date.now()};render();
    });
    const fields=roomInputs(form);make(fields,'p','حرّك مؤشّري الإغلاق والفتح على نفس المقياس، ثم اكتب كم دقيقة بقي الطريق مغلقًا.');
    const axis=make(fields,'div');axis.className='lab-axis';axis.dir='ltr';
    for(let t=lo;t<=hi;t+=5){const tick=make(axis,'span',t%15===0?clockLabel(t):'');tick.dir='ltr';tick.style.left=(100*(t-lo)/(hi-lo))+'%'}
    const interval=make(axis,'i');interval.setAttribute('aria-hidden','true');
    const start=labRange(fields,'الإغلاق',lo,hi,5,lo,clockLabel),end=labRange(fields,'الفتح',lo,hi,5,hi,clockLabel);
    const showInterval=()=>{const x=start.valueAsNumber,y=end.valueAsNumber;interval.style.left=100*(Math.min(x,y)-lo)/(hi-lo)+'%';interval.style.width=100*Math.abs(y-x)/(hi-lo)+'%'};
    for(const marker of [start,end])marker.addEventListener('input',showInterval);showInterval();
    const minutes=roomField(fields,'المدّة بالدقائق');minutes.maxLength=20;minutes.autocomplete='off';const note=make(fields,'p');note.setAttribute('role','status');
  }
  render();
}
async function energyReading(action,id=''){
  const res=await fetch('/api/power-project?'+new URLSearchParams({action,id}),{cache:'no-store'});
  if(!res.ok)throw Error(res.status===409?'تغيّر بلاغ الفريق. افتح التجربة مجددًا.':'تعذّر وصول ردّ فريق الطاقة. أعد المحاولة.');
  return res.json();
}
function energyLab(host,code,saved){
  const box=labSection(host,'مختبر الطاقة · اختبر توقّعك');
  if(saved){make(box,'p','وصل تفسيرك للمعلّم.');make(box,'p',saved.report.devices.map(v=>v.name+' · '+v.kw*v.hours+' كيلوواط ساعة').join(' / '));make(box,'blockquote',saved.reason).translate=false;return}
  let begun=false;
  const launch=roomButton(box,'افتح بلاغ الطاقة',async()=>{
    if(begun)return;
    const brief=await energyReading('brief');begun=true;launch.hidden=true;
    make(box,'p',(brief.mode==='demo'?'بلاغ تدريبي':'بلاغ الفريق')+' · '+brief.source);
    for(const v of brief.devices)make(box,'p',v.name+' · '+v.kw+' كيلوواط');
    make(box,'h4','أيّ المبنيين استهلك طاقة أكثر خلال فترة التقرير؟');
    const options=make(box,'div');options.className='lab-choices';const note=make(box,'p');note.setAttribute('role','status');
    brief.devices.forEach(v=>roomButton(options,v.name,()=>{note.textContent='القدرة وحدها لا تحدّد الاستهلاك. ما القياس الناقص؟'}));
    roomButton(options,'البيانات ما بتكفي',()=>{note.textContent='نحتاج ساعات تشغيل كل مبنى.';request.hidden=false});
    const request=roomButton(box,'اطلب ساعات التشغيل من فريق الطاقة',async()=>{
      const report=await energyReading('hours',brief.id);options.remove();request.hidden=true;note.textContent='وصل ردّ فريق الطاقة · '+report.source;
      for(const v of report.devices)make(box,'p',v.name+' · '+v.hours+' ساعات تشغيل');
      const choice=labSelect(box,'اختياري بعد وصول الردّ',[...report.devices.map((v,i)=>[String(i),v.name]),['2','الاستهلاك متساوٍ']]);
      make(box,'h4','ماذا لو شغّلنا مكتبة المدرسة ساعة إضافية؟');
      make(box,'p','تجربة افتراضية · قدرة المكتبة ثابتة عند ٣ كيلوواط، وتشغيلها الحالي ساعتان.');
      const pred=labSelect(box,'توقّعي لاستهلاك الطاقة',[['rise','يزداد'],['same','يبقى ثابتًا'],['fall','ينخفض']]);
      const lock=roomButton(box,'ثبّت توقّعي وجرّب',()=>{
        if(!choice.reportValidity()||!pred.reportValidity())return;
        lock.hidden=true;pred.disabled=true;choice.disabled=true;
        const form=roomForm(box,'احفظ تفسيري',async()=>{
          if(slider.valueAsNumber!==3)throw Error('اضبط المؤشّر على ثلاث ساعات لتختبر ساعة إضافية.');
          if(!reason.value.trim())throw Error('اكتب تفسيرك قبل التسليم.');
          const row={prediction:pred.value,choice:Number(choice.value),report:report.id,reason:reason.value.trim()};
          if(code){await roomApi('energy-lab',code,row);await studentRoom(code);return}
          form.replaceChildren();make(form,'strong',code?'وصل تفسيرك للمعلّم.':'اكتملت التجربة.');make(form,'blockquote',row.reason).translate=false;
          const totals=report.devices.map(x=>x.kw*x.hours);make(form,'p',report.devices.map((d,i)=>d.name+' · '+totals[i]+' كيلوواط ساعة').join(' / '));
        });
        const f=roomInputs(form),slider=labRange(f,'ساعات تشغيل المكتبة',1,5,1,2,n=>String(n));
        const output=make(f,'output');output.className='lab-energy';output.setAttribute('aria-live','polite');
        const paint=()=>{const n=slider.valueAsNumber;output.textContent='القدرة ٣ كيلوواط × '+n+' ساعات = '+3*n+' كيلوواط ساعة'};
        slider.addEventListener('input',paint);paint();make(f,'p','أضف ساعة إلى الساعتين. ما الذي تغيّر؟');
        const reason=roomField(f,'فسّر أثر الساعة الإضافية وعلّل اختيار المبنى بعد وصول البيانات.','',true);
      });
    });request.hidden=true;
  });
}
function lessonLab(host,id,code='',lab={}){
  if(id==='crisis')roadLab(host,code,lab);
  if(id==='energy')energyLab(host,code,lab.energy);
}

registerCityTranslations([["مختبر الطريق · الوقت والمدّة","Road lab · time and duration","Дорожня лабораторія · час і тривалість"],["المدّة بالدقائق","Duration in minutes","Тривалість у хвилинах"],["طريق آخر · حلّ مستقل","Another road · solve independently","Інша дорога · розв’яжи самостійно"],["بلاغا المواصلات · مثال تدريبي","Two transport notices · practice data","Два повідомлення транспорту · навчальні дані"],["الإغلاق","Closure","Закриття"],["الفتح","Reopening","Відкриття"],["إغلاق الطريق","Road closed","Дорогу закрито"],["إعادة فتح الطريق","Road reopened","Дорогу відкрито"],["هاي الساعة اللي فتح فيها الطريق. كم دقيقة مرّت من وقت الإغلاق؟","That is the reopening time. How many minutes passed since the road closed?","Це час відкриття. Скільки хвилин минуло від закриття дороги?"],["راجع البلاغين وحدّد وقت الإغلاق ووقت الفتح على الخطّ.","Check the notices and mark both times on the timeline.","Звір повідомлення й познач обидва моменти на шкалі."],["احسب الدقائق حتى رأس الساعة، ثم أضف الدقائق بعدها.","Count to the next full hour, then add the remaining minutes.","Порахуй хвилини до наступної повної години й додай решту."],["حرّك مؤشّري الإغلاق والفتح على نفس المقياس، ثم اكتب كم دقيقة بقي الطريق مغلقًا.","Mark the closure and reopening on the same scale, then enter the duration.","Познач час закриття та відкриття на спільній шкалі й запиши тривалість."],["تحقّق من إجابتي","Check my answer","Перевірити відповідь"],["سلّم محاولتي المستقلّة","Submit independent attempt","Надіслати самостійну спробу"],["متابعة اليومين · بدون تلميح","Two-day follow-up · no hint","Перевірка через два дні · без підказки"],["مختبر الطاقة · اختبر توقّعك","Energy lab · test your prediction","Енергетична лабораторія · перевір прогноз"],["افتح بلاغ الطاقة","Open energy report","Відкрити звіт енергокоманди"],["أيّ المبنيين استهلك طاقة أكثر خلال فترة التقرير؟","Which building used more energy during the reporting period?","Яка будівля спожила більше енергії за звітний період?"],["البيانات ما بتكفي","There is not enough data","Даних недостатньо"],["القدرة وحدها لا تحدّد الاستهلاك. ما القياس الناقص؟","Power alone does not determine consumption. Which measurement is missing?","Самої потужності недостатньо. Якого виміру бракує?"],["نحتاج ساعات تشغيل كل مبنى.","We need the operating hours of each building.","Потрібен час роботи кожної будівлі."],["اطلب ساعات التشغيل من فريق الطاقة","Request operating hours from the energy team","Запитати час роботи в енергокоманди"],["اختياري بعد وصول الردّ","My choice after receiving the reply","Мій вибір після відповіді"],["الاستهلاك متساوٍ","Equal consumption","Споживання однакове"],["ماذا لو شغّلنا مكتبة المدرسة ساعة إضافية؟","What if the school library operated one extra hour?","Що буде, якщо шкільна бібліотека працюватиме на годину довше?"],["تجربة افتراضية · قدرة المكتبة ثابتة عند ٣ كيلوواط، وتشغيلها الحالي ساعتان.","Simulation · the library draws a constant 3 kW and currently runs for two hours.","Модель · потужність бібліотеки стала, 3 кВт, початковий час роботи — дві години."],["توقّعي لاستهلاك الطاقة","My prediction for energy use","Мій прогноз споживання енергії"],["يزداد","Increases","Зросте"],["يبقى ثابتًا","Stays the same","Не зміниться"],["ينخفض","Decreases","Зменшиться"],["ثبّت توقّعي وجرّب","Lock prediction and test","Зафіксувати прогноз і перевірити"],["ساعات تشغيل المكتبة","Library operating hours","Години роботи бібліотеки"],["أضف ساعة إلى الساعتين. ما الذي تغيّر؟","Add one hour to the original two. What changed?","Додай одну годину до початкових двох. Що змінилося?"],["احفظ تفسيري","Save my reasoning","Зберегти пояснення"],["فسّر أثر الساعة الإضافية وعلّل اختيار المبنى بعد وصول البيانات.","Explain the effect of the extra hour and justify your building choice with the data.","Поясни вплив додаткової години й обґрунтуй вибір будівлі за даними."],["اعرض إجابتين للنقاش","Show two answers for discussion","Показати дві відповіді для обговорення"],["اختيار تفسيرين","Choose two explanations","Обрати два пояснення"],["ابدأ العرض المجهول","Present anonymously","Показати анонімно"],["التفسير أ","Explanation A","Пояснення А"],["التفسير ب","Explanation B","Пояснення Б"],["أيّ تفسير تدعمه البيانات؟","Which explanation does the data support?","Яке пояснення підтверджують дані?"],["إنهاء النقاش وتجهيز سؤال الخروج","Finish discussion and prepare an exit ticket","Завершити обговорення й підготувати підсумкове завдання"],["حفظ ملاحظة المعلّم","Save teacher note","Зберегти нотатку вчителя"],["ما الذي احتاج الصفّ إلى شرحه؟","What did the class need explained?","Що довелося пояснити класу?"],["تجربة ميدانية في الخليل · رموز طلاب ومتابعة بعد يومين","Hebron field lesson · student codes and two-day follow-up","Урок у Хевроні · коди учнів і перевірка через два дні"]]);
