function openEnergySubmissions(){
  show('إجابات مهمّة الطاقة التعويضية');const list=el('section','');
  let last='';
  async function refresh(){
    if(!modal.open||!list.isConnected)return;
    try{
      const res=await fetch('/api/hebron-energy');if(!res.ok)throw Error();
      const rows=await res.json();if(!modal.open||!list.isConnected)return;
      const sig=JSON.stringify(rows);
      if(sig!==last){
        last=sig;list.replaceChildren();
        if(!rows.length)make(list,'p','بانتظار أول إجابة');
        for(const a of rows){
          const card=make(list,'article');make(card,'h3',a.name).translate=false;
          make(card,'strong',a.correct?'ميّز بين القدرة والطاقة في المسألة المستقلة':'تحتاج المهارة إلى متابعة');
          make(card,'p','قاعة العلوم: '+num(a.science)+' · قاعة الفنون: '+num(a.arts));
          make(card,'p',(a.unit==='kwh'?'كيلوواط ساعة':'كيلوواط')+' · '+(a.choice==='science'?'قاعة العلوم':'قاعة الفنون'));
          make(card,'blockquote',a.reason).translate=false;
          make(card,'small','الحكم الآلي يفحص القيم والوحدة والاختيار. راجع تفسير الطالب.');
        }
      }
    }catch{if(list.isConnected){last='';list.textContent='تعذّر تحميل الإجابات. سنعيد المحاولة.'}}
    if(modal.open&&list.isConnected)setTimeout(refresh,5000);
  }
  refresh();
}
