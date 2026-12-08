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
 nav.replaceChildren(...labels.map(([id,destination,...names])=>{
  const a=document.createElement('a');
  a.href=destination.startsWith('#')&&!localIndex?'index.html'+destination:destination;
  a.textContent=names[index<0?0:index];a.dataset.work=id;
  if(id==='sectors'&&nav.id==='labNav')a.id='sectorDirectory';
  if(active===id)a.setAttribute('aria-current','page');
  return a;
 }));
}
