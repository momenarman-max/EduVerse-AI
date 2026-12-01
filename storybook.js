// Original classroom illustrations. Shared outlines keep the six subjects visually related.
const storyArt=(()=>{
 const ink='#25283d',green='#9ae646',blue='#80d9ff',pink='#ffb2c9',gold='#ffcf52',violet='#bba3ff';
 const path=(d,fill='none')=>'<path d="'+d+'" fill="'+fill+'"/>';
 const rect=(x,y,w,h,r,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
 const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
 const face=(x,y)=>'<g transform="translate('+x+' '+y+')">'+circle(-13,0,4,ink)+circle(13,0,4,ink)+path('M-6 11 Q0 18 7 10')+'</g>';
 const sparkle=(x,y)=>'<g transform="translate('+x+' '+y+')">'+path('M0 -10 Q1 -2 9 0 Q1 2 0 11 Q-2 2 -9 0 Q-2 -2 0 -10',gold)+'</g>';
 const book=path('M-71 -10 Q-36 -23 0 -2 Q31 -22 67 -12 L59 51 Q28 45 0 63 Q-36 45 -66 51Z',blue)+path('M0 -2 V60')+path('M-53 4 Q-29 2 -15 13 M14 13 Q33 3 47 4');
 const readerLayer=(name,art)=>'<svg class="reader-layer reader-'+name+'" viewBox="0 0 340 270" focusable="false"><g stroke="'+ink+'" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">'+art+'</g></svg>';
 function reader(){
   const outline='M115 141 Q111 113 131 96 Q121 72 144 80 L154 88 Q166 61 181 83 L185 89 Q212 73 210 99 Q240 122 225 167 Q238 192 214 211 Q192 233 157 224 Q118 222 112 194 Q103 167 115 141Z';
   const feet=path('M141 219 L130 237 Q112 235 109 244 L140 244 155 222',ink)+path('M192 218 L203 236 Q222 233 225 244 L194 244 180 222',ink);
   const cover='<g transform="translate(174 167) rotate(-7) scale(.78)">'+book+'</g>';
   const body=path(outline,'url(#reader-green)')+path('M140 89 Q141 64 117 57 Q112 80 140 89Z','#55c540');
   const shading='<defs><linearGradient id="reader-green" x1="0%" y1="20%" x2="100%" y2="85%"><stop stop-color="#a9ed61"/><stop offset=".6" stop-color="'+green+'"/><stop offset="1" stop-color="#79c632"/></linearGradient></defs>';
   const ground='<ellipse cx="169" cy="249" rx="62" ry="4" fill="'+ink+'" opacity=".23" stroke="none"/>';
   return '<span class="story-art reader-scene" aria-hidden="true">'+readerLayer('ground',ground)+
     '<span class="reader-turn">'+readerLayer('stars',sparkle(77,90)+sparkle(263,174))+
     readerLayer('back',path('M120 184 Q94 166 98 149 L109 142 Q115 151 130 153',gold)+feet+path(outline,'#77bf39'))+
     readerLayer('body',shading+body)+readerLayer('face',face(170,130))+
     readerLayer('book',cover+circle(119,173,10,gold)+circle(226,164,10,gold))+'</span></span>';
 }
 const school=rect(84,115,170,98,10,'#ffe19d')+path('M75 117 L168 58 265 117Z',pink)+rect(152,164,30,49,9,violet)+rect(100,135,30,25,5,blue)+rect(209,135,30,25,5,blue)+circle(169,122,15,'white')+path('M169 112 V122 L178 125')+path('M168 60 V33 L202 42 169 50',green);
 // A bus at its stop marks the transport statistics lesson.
 const bus=rect(79,106,147,78,16,'#78ceb4')+rect(89,119,44,30,5,'#e6f7ff')+
   rect(142,119,36,30,5,'#e6f7ff')+rect(187,119,27,53,5,'#e6f7ff')+
   path('M90 160 H174')+circle(111,184,13,ink)+circle(196,184,13,ink)+
   circle(111,184,5,'white')+circle(196,184,5,'white')+
   path('M243 108 V193 M233 194 H253')+circle(243,89,24,'#fff5ce')+path('M243 75 V89 L253 95');
 const shapes={bus,energy:path('M165 43 L101 148 H145 L130 218 225 103 H173 L190 43Z',gold),water:path('M166 45 Q83 132 107 177 Q129 219 172 215 Q225 209 229 157 Q230 129 166 45Z',blue)+face(166,150),waste:rect(116,85,103,127,16,green)+rect(104,74,128,18,8,'#5ec66a')+path('M146 68 Q163 42 188 68')+face(167,136),health:rect(95,97,147,107,17,pink)+path('M132 94 V78 Q132 65 146 65 H186 Q199 65 199 79 V96')+path('M153 116 H177 V133 H195 V155 H177 V172 H153 V155 H136 V133 H153Z','white'),crisis:path('M161 57 Q168 44 178 57 L243 176 Q250 192 233 193 H99 Q84 192 92 176Z',gold)+rect(160,95,17,51,8,ink)+circle(169,166,6,ink),shelter:path('M75 143 Q90 72 169 74 Q237 72 260 143 Q235 126 214 145 Q193 125 169 145 Q142 126 120 145 Q99 126 75 143Z',violet)+path('M169 145 V198 Q168 231 143 207')};
 return id=>id==='home'?reader():'<svg class="story-art" viewBox="0 0 340 270" aria-hidden="true" focusable="false"><g stroke="'+ink+'" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">'+sparkle(77,90)+sparkle(263,174)+(id==='school'?school:shapes[id]||school)+path('M105 249 H230','#fff')+'</g></svg>';
})();
registerCityTranslations([
 ['الرئيسية','Home','Головна'],['اختَر نافذتك','Choose your workspace','Обери свій простір'],
 ['افتح أنشطة الطالب','Open student activities','Відкрити завдання учня'],['افتح شاشة المعلّم','Open teacher workspace','Відкрити простір учителя'],
 ['تابع محاولات الصف، واعرف أيّ مهارة تحتاج شرحًا في الحصّة القادمة.','Review class attempts and decide what to teach next.','Переглянь спроби класу й визнач, що пояснити на наступному уроці.'],
 ['اربط قراءات الفريق وبلاغاته بدرس أو بخطّة لاستمرار التعليم.','Connect team readings and reports to lessons and continuity plans.','Пов’язуй дані й повідомлення команд з уроками та планами навчання.'],
 ['تابع نشاطًا بدأت به','Resume an activity','Продовжити розпочате завдання'],['العودة للرئيسية','Back to home','На головну']
]);
(()=>{
 const home=document.querySelector('.student-cover'),heroImg=home.querySelector('[data-hero-art]');
 heroImg.outerHTML=storyArt('home');
 const catalogueWindow=document.querySelector('#lessons');
 const launch=document.createElement('section');launch.className='role-doors';
 const door=(title,desc,label,art,href,action)=>{
   const row=make(launch,'section');const copy=make(row,'div');make(copy,'h2',title);make(copy,'p',desc);
   const c=make(copy,href?'a':'button',label);c.className='story-link';if(href)c.href=href;else c.onclick=action;
   row.insertAdjacentHTML('beforeend',storyArt(art));
 };
 door('شاشة المعلّم','تابع محاولات الصف، واعرف أيّ مهارة تحتاج شرحًا في الحصّة القادمة.','افتح شاشة المعلّم','school',null,()=>document.querySelector('#teacher').click());
 door('مختبر المدينة','اربط قراءات الفريق وبلاغاته بدرس أو بخطّة لاستمرار التعليم.','الخريطة والبيانات','water','#city');
 catalogueWindow.before(launch);
 const back=make(catalogueWindow,'a','العودة للرئيسية');back.href='#home';back.className='story-back';catalogueWindow.prepend(back);
 for(const article of document.querySelectorAll('#lesson-list article'))article.insertAdjacentHTML('afterbegin',storyArt(subjectLessons[article.dataset.lesson]?.art||article.dataset.lesson));
 function switchWindow(){
   const catalog=location.hash==='#lessons';
   const actions=document.querySelector('#student-actions');
   if(catalog)catalogueWindow.querySelector('h2').after(actions);else home.firstElementChild.append(actions);
   actions.querySelector('.choose-activity').hidden=catalog;
   home.hidden=catalog;launch.hidden=catalog;catalogueWindow.hidden=!catalog;
   if(catalog)scrollTo(0,0);
 }
 window.addEventListener('hashchange',switchWindow);switchWindow();
 const unfinished=catalogue.find(e=>e.id==='shelter'?state.draft&&!independentShelter():state.lessons[e.id]?.first&&!state.lessons[e.id]?.transfer);
 if(unfinished){const btn=make(document.querySelector('#student-actions'),'button','تابع نشاطًا بدأت به');btn.onclick=()=>document.querySelector('[data-lesson="'+unfinished.id+'"] button').click()}
 const footer=document.createElement('footer');footer.className='story-footer';document.querySelector('main').after(footer);
 make(footer,'strong','مدينتي مختبر');for(const [name,href] of [['الرئيسية','#home'],['مساحة الطالب','#lessons'],['مختبر المدينة','#city']])make(footer,'a',name).href=href;
})();
