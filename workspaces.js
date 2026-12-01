registerCityTranslations([
 ['مساحة الطالب','Student space','Простір учня'],['مختبر المدينة','City lab','Лабораторія міста'],
 ['تعلّم من بيانات الخليل','Learn with data from Hebron','Навчайся на даних Хеврона'],
 ['اختر نشاطًا من المدينة، جرّب حلّك، ثم اختبر فهمك بمسألة جديدة.','Choose a city activity, try your solution, then test it on a new problem.','Обери міське завдання, запропонуй розв’язання і перевір себе на новій задачі.'],
 ['الخليل، فلسطين · بيانات ومحاكاة تعليمية','Hebron, Palestine · Educational data and simulations','Хеврон, Палестина · Навчальні дані та симуляції'],
 ['الخريطة والبيانات','Map and data','Карта й дані'],['رحلة الوكلاء','Agent walkthrough','Робота агентів'],
 ['مساحات المنصّة','Workspaces','Простори платформи'],['أقسام مختبر المدينة','City lab sections','Розділи лабораторії'],
 ['ملخّص الصف','Class overview','Огляд класу'],['سجلّ الطالب','Student record','Запис учня'],
 ['المتابعة والتعويض','Follow-up and catch-up','Повторення й надолуження'],['أدوات المعلّم','Teaching tools','Інструменти вчителя']
]);
(()=>{
 const get=id=>document.getElementById(id);
 const actions=get('student-actions');
 // The inbox and profile keep their existing handlers and student identity.
 const inbox=profileButton.previousElementSibling;
 if(inbox?.classList.contains('outline')&&inbox.tagName==='BUTTON')actions.append(inbox);
 actions.append(profileButton);
 const sections={city:get('map-work'),hebron:get('hebron'),agents:get('agents')};
 function route(move){
   const hash=location.hash.slice(1),city=Object.hasOwn(sections,hash);
   get('student-space').hidden=city;get('city-space').hidden=!city;
   for(const [id,node] of Object.entries(sections))node.hidden=id!==hash;
   document.querySelectorAll('.workspace-nav a,.city-sections a').forEach(a=>{
     const active=a.dataset.work?(city?a.dataset.work==='city':a.hash===location.hash):a.hash===location.hash;
     if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
   });
   if(move&&(!hash.includes('=')||!hash)){
     const target=hash==='lessons'?get('lessons'):get('home');
     if(!city){const subject=hash==='lessons'?target:get('student-space');subject.dataset.entrance='rise';subject.dataset.motionCue=hash||'home'}
     target.scrollIntoView({block:'start',behavior:'instant'});
   }
 }
 window.addEventListener('hashchange',()=>route(true));
 document.addEventListener('schooldelivery',()=>{if(location.hash!=='#city'){location.hash='city';route(false)}},true);
 route(false);
 if(Object.hasOwn(sections,location.hash.slice(1)))window.addEventListener('load',()=>route(true),{once:true});
})();
