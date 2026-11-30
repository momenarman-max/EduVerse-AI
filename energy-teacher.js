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
          if(!a.correct){
            if(!a.follow){
              const send=make(card,'button','إرسال تمرين على الغلطة');
              send.onclick=async()=>{
                send.disabled=true;
                try{
                  const res=await fetch('/api/hebron-energy?follow=assign&student='+a.student+'&id='+a.id,{method:'POST'});
                  if(!res.ok)throw Error();last='';await refresh();
                }catch{send.disabled=false;make(card,'p','تعذّر إرسال التمرين. أعد المحاولة.')}
              };
            }else{
              make(card,'h4','تمرين التصحيح');const f=a.follow;
              make(card,'p',!f.repair?'أُرسل التمرين إلى الطالب':f.repair.correct?'صحّح الغلطة في التمرين الموجّه':'يحتاج إلى إعادة تمرين التصحيح');
              function evidence(v,names){
                make(card,'p',names[0]+' '+num(v.left)+' · '+names[1]+' '+num(v.right)+' · '+(v.unit==='kw'?'كيلوواط':'كيلوواط ساعة')+' · '+names[v.choice==='left'?0:1]);
                make(card,'blockquote',v.reason).translate=false;
              }
              if(f.repair)evidence(f.repair,['الحاسوب','القراءة']);
              if(f.repair?.correct){make(card,'h4','مسألة جديدة دون تلميح');make(card,'strong',!f.solo?'بانتظار المحاولة المستقلة':f.solo.correct?'ميّز بين القدرة والطاقة في مثال جديد دون تلميح':'يحتاج شرحًا إضافيًا بعد التصحيح');if(f.solo)evidence(f.solo,['الرسم','الموسيقى'])}
            }
          }
          make(card,'small','الحكم الآلي يفحص القيم والوحدة والاختيار. راجع تفسير الطالب.');
        }
      }
    }catch{if(list.isConnected){last='';list.textContent='تعذّر تحميل الإجابات. سنعيد المحاولة.'}}
    if(modal.open&&list.isConnected)setTimeout(refresh,5000);
  }
  refresh();
}
