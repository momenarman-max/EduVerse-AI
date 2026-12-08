// Main destinations are shared by the catalogue, sector directory and data lab.
function renderSiteNavigation(nav,language,active,localIndex=false,sectorHref='sectors.html'){
 const labels=[
  ['home','#home','الرئيسية','Home','Головна'],
  ['student','#lessons','الطالب','Student','Учень'],
  ['teacher','#teaching','المعلّم','Teacher','Учитель'],
  ['sectors',sectorHref,'القطاعات','Sectors','Сектори'],
  ['city','#city','مختبر المدينة','City lab','Міська лабораторія']
 ];
 const index=['ar','en','uk'].indexOf(language);
 const signature=JSON.stringify([language,active,localIndex,sectorHref]);
 if(nav.dataset.navigation===signature)return;
 nav.dataset.navigation=signature;
 nav.setAttribute('aria-label',['مساحات المنصّة','Site navigation','Навігація сайтом'][index<0?0:index]);
 let toggle=document.getElementById(nav.id+'Toggle');
 if(!toggle){
  toggle=document.createElement('button');
  toggle.type='button';toggle.id=nav.id+'Toggle';toggle.className='atlas-menu';
  toggle.setAttribute('aria-controls',nav.id);
  nav.before(toggle);
  const setOpen=open=>{
   nav.classList.toggle('menu-open',open);
   toggle.setAttribute('aria-expanded',String(open));
  };
  setOpen(false);
  document.addEventListener('pointerdown',event=>{
   if(nav.classList.contains('menu-open')&&!nav.contains(event.target)&&!toggle.contains(event.target))setOpen(false);
  });
  document.addEventListener('focusin',event=>{
   if(nav.classList.contains('menu-open')&&!nav.contains(event.target)&&event.target!==toggle)setOpen(false);
  });
  toggle.onclick=()=>setOpen(!nav.classList.contains('menu-open'));
  nav.addEventListener('click',event=>{if(event.target.closest('a'))setOpen(false)});
  document.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&nav.classList.contains('menu-open')){setOpen(false);toggle.focus()}
  });
  matchMedia('(max-width:800px)').addEventListener('change',()=>setOpen(false));
 }
 toggle.textContent=['القائمة','Menu','Меню'][index<0?0:index];
 nav.replaceChildren(...labels.map(([id,destination,...names])=>{
  const a=document.createElement('a');
  a.href=destination.startsWith('#')&&!localIndex?'index.html'+destination:destination;
  a.textContent=names[index<0?0:index];a.dataset.work=id;
  if(id==='sectors'&&nav.id==='labNav')a.id='sectorDirectory';
  if(active===id)a.setAttribute('aria-current','page');
  return a;
 }));
}
