(()=>{
  const share=new URLSearchParams(location.hash.slice(1));
  if(share.has('follow')){
    for(const elem of document.querySelector('main').children)if(elem.tagName!=='A')elem.hidden=true;
    energyFollowPanel(null,'',{id:share.get('id'),student:share.get('student'),pass:share.get('follow')});return;
  }
  const form=document.querySelector('form'),status=document.querySelector('#status');
  let student=JSON.parse(localStorage.getItem('citylab-learner')||'null');
  if(!student){student={name:'',token:crypto.randomUUID()};localStorage.setItem('hebron-energy-guest',localStorage.getItem('hebron-energy-guest')||student.token);student.token=localStorage.getItem('hebron-energy-guest')}
  const key=EnergyDelivery.prefix+student.token,draftKey=key+'-draft';
  const fields=form.elements;
  function net(){document.querySelector('#network').textContent=navigator.onLine?'متصل بالشبكة':'دون اتصال · يمكنك متابعة الحلّ'}
  function paint(){
    net();const item=JSON.parse(localStorage.getItem(key)||'null');
    if(!item)return;
    if(status.dataset.motionCue!==item.status)status.dataset.motionCue=item.status;
    const a=item.answer;for(const k of ['name','science','arts','choice','unit','reason'])fields[k].value=a[k];
    form.querySelector('fieldset').disabled=true;
    status.textContent=item.status==='sent'?'وصلت إجابتك إلى المعلّم.':'إجابتك محفوظة على هذا الجهاز. ستُرسل تلقائيًا عند عودة الاتصال وفتح المنصّة.';
  }
  function values(){return Object.fromEntries(new FormData(form))}
  const draft=JSON.parse(localStorage.getItem(draftKey)||'{}');
  fields.name.value=student.name;for(const [k,v] of Object.entries(draft))if(fields[k])fields[k].value=v;
  form.oninput=()=>{localStorage.setItem(draftKey,JSON.stringify(values()));for(const i of form.querySelectorAll('input,textarea'))i.setCustomValidity('')};
  form.onsubmit=e=>{
    e.preventDefault();if(localStorage.getItem(key)){paint();return}
    const a=values();
    for(const k of ['name','reason']){a[k]=a[k].trim();if(!a[k]){fields[k].setCustomValidity('أكمل هذا الحقل');fields[k].reportValidity();return}}
    for(const k of ['science','arts']){
      const n=a[k].trim().replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace('٫','.');
      if(!/^\d+(\.\d+)?$/.test(n)||!Number.isFinite(Number(n))){fields[k].setCustomValidity('أدخل عددًا صالحًا');fields[k].reportValidity();return}
      a[k]=Number(n);
    }
    if(!localStorage.getItem('citylab-learner'))localStorage.setItem('citylab-learner',JSON.stringify({name:a.name,token:student.token}));
    a.id=crypto.randomUUID();localStorage.setItem(key,JSON.stringify({status:'pending',answer:a,token:student.token}));localStorage.removeItem(draftKey);
    paint();EnergyDelivery.flush();
  };
  for(const e of ['offline','online','energy-delivery'])window.addEventListener(e,paint);paint();EnergyDelivery.flush();energyFollowPanel(student,key);
})();
