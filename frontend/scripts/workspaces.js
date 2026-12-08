
(()=>{
 const get=id=>document.getElementById(id);
 const actions=get('student-actions');
 // The inbox and profile keep their existing handlers and student identity.
 const inbox=profileButton.previousElementSibling;
 if(inbox?.classList.contains('outline')&&inbox.tagName==='BUTTON')actions.append(inbox);
 actions.append(profileButton);
 const sections={city:get('map-work'),hebron:get('hebron'),agents:get('agents')};
 get('planLesson').onclick=lessonStudio;
 renderSiteNavigation(get('mainNav'),'ar','',true);
 function route(move){
   const hash=location.hash.slice(1),city=Object.hasOwn(sections,hash);
   document.body.classList.toggle('landing',!city&&(!hash||hash==='home'||hash==='institutionRoutes')&&!location.search);
   const teacher=hash==='teaching',catalog=hash==='lessons';
   get('student-space').hidden=city||teacher;get('city-space').hidden=!city;get('teaching-space').hidden=!teacher;
   get('welcome').hidden=catalog;get('entryRoutes').hidden=catalog;get('institutionRoutes').hidden=catalog;get('lessons').hidden=!catalog;
   if(city)get('city-route-hint').textContent={city:'اختر موقعًا على الخريطة لتشاهد كيف تتحوّل بياناته إلى سؤال للطلاب.',hebron:'تابع بلاغات المدينة، ثم راجع خطة المؤسسة وكيف يصل البديل التعليمي للطلاب.',agents:'تتبّع الطلب من فريق المدينة إلى المدرسة، ثم شاهد كيف يستفيد الطالب والمعلّم من الردّ.'}[hash];
   for(const [id,node] of Object.entries(sections))node.hidden=id!==hash;
   document.querySelectorAll('.workspace-nav a,.city-sections a').forEach(a=>{
     const active=a.dataset.work?a.dataset.work===(city?'city':teacher?'teacher':catalog?'student':''):!!a.hash&&a.hash===location.hash;
     if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
   });
   if(move&&(!hash.includes('=')||!hash)){
     const target=hash==='institutionRoutes'?get(hash):hash==='lessons'?get('lessons'):teacher?get('teaching-space'):get('home');
     if(!city){const subject=hash==='lessons'?target:get('student-space');subject.dataset.entrance='rise';subject.dataset.motionCue=hash||'home'}
     target.scrollIntoView({block:'start',behavior:'instant'});
   }
 }
 window.addEventListener('hashchange',()=>route(true));
 document.addEventListener('schooldelivery',()=>{if(location.hash!=='#city'){location.hash='city';route(false)}},true);
 route(false);
 if(Object.hasOwn(sections,location.hash.slice(1)))window.addEventListener('load',()=>route(true),{once:true});
})();
