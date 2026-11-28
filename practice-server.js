// A separate item for each observable error, including tied errors in one activity.
const drills={
  shelter_site:['shelter','غياب الموقع المقترح','المجلس سيضع مظلّة عند البريد أو المكتبة. أيّ جملة تحدّد موقعًا يستطيع الفريق تنفيذه؟',['نحتاج مظلّة قريبًا.','ضعوا المظلّة عند مدخل المكتبة.','الانتظار طويل.'],1],
  shelter_number:['shelter','غياب دليل رقمي','ينتظر ٤٥ شخصًا عند البريد و٢٠ عند الحديقة. أيّ دليل يدعم اختيار البريد لخدمة عدد أكبر؟',['البريد مكان مزدحم.','الحديقة أبعد.','عدد المنتظرين عند البريد يزيد عن الحديقة بـ٢٥ شخصًا.'],2],
  shelter_reason:['shelter','غياب تعليل الأولوية','الانتظار عند السوق ١٦ دقيقة وعند المكتبة ٧. أيّ تعليل يدعم إعطاء السوق الأولوية؟',['لأن من ينتظر وقتًا أطول يستفيد من الظل مدة أطول.','لأن المكتبة بجوار مدرسة.','لأن في المدينة موقفين.'],0],
  water_value:['water',errorLabels.water,'تستهلك الحديقة ٤٠٠ لتر. كم لترًا توفّر إذا خفّضت الاستهلاك بنسبة ١٥٪؟',['١٥ لترًا','٦٠ لترًا','٣٤٠ لترًا'],1],
  water_choice:['water','اختيار الحديقة غير المناسب','توفر حديقة السرو ٢٠٪ من ٦٠٠ لتر، وحديقة الليمون ٣٠٪ من ٣٠٠ لتر. أيّهما أولى إذا أردنا توفير لترات أكثر؟',['الليمون لأن النسبة أكبر','توفّران الكمية نفسها','السرو لأنها توفر ١٢٠ لترًا مقابل ٩٠'],2],
  waste_value:['waste',errorLabels.waste,'ارتفع وزن الورق المفروز من ٤٨ إلى ٧٣ كغ. ما مقدار الزيادة؟',['٢٥ كغ','٧٣ كغ','١٢١ كغ'],0],
  waste_choice:['waste','اختيار المادة غير المناسب','ارتفع الزجاج من ٢٠ إلى ٥٠ كغ والورق من ٨٠ إلى ٩٠ كغ. أي مادة حقّقت زيادة أكبر؟',['الورق','الزجاج','الزيادة متساوية'],1],
  health_value:['health',errorLabels.health,'لقاء الحي يبدأ ١٤:٠٠ وينتهي ١٦:٠٠. ما الوقت الذي تكتبه للأهالي للحضور عند البداية؟',['١٦:٠٠','١٥:٠٠','١٤:٠٠'],2],
  health_choice:['health','اختيار المركز غير المناسب','لقاء الشمال من ٩ إلى ١٣، ولقاء الجنوب من ١٠ إلى ١١. أين يبدأ اللقاء أبكر؟',['الشمال','الجنوب','يبدآن معًا'],0],
  crisis_value:['crisis',errorLabels.crisis,'أُغلق الطريق الساعة ١٠:٤٥ وفُتح ١١:١٠. كم دقيقة استمر الإغلاق؟',['٣٥ دقيقة','٢٥ دقيقة','٦٥ دقيقة'],1],
  crisis_choice:['crisis','اختيار الطريق غير المناسب','أغلق طريق السوق من ٨:٥٠ إلى ٩:١٥، وطريق الجامعة من ٩:٢٠ إلى ٩:٤٠. أيهما استمر إغلاقه أطول؟',['الجامعة','المدتان متساويتان','السوق'],2],
  energy_value:['energy',errorLabels.energy,'تعمل مضخّة قدرتها ٣ كيلوواط لمدة ٤ ساعات. كم تستهلك من الطاقة؟',['١٢ كيلوواط ساعة','٧ كيلوواط ساعة','٣ كيلوواط ساعة'],0],
  energy_choice:['energy','اختيار المبنى غير المناسب','في المكتبة جهاز قدرته ٥ كيلوواط يعمل ساعتين، وفي المسرح جهاز قدرته ٢ كيلوواط يعمل ٦ ساعات. أيّهما يستهلك طاقة أكبر؟',['المكتبة','المسرح','الاستهلاك متساوٍ'],1]
};
const secondRound={
  waste_value:{id:'waste_value_next',hint:'حدّد وزن البداية ووزن النهاية. اطرح وزن البداية من وزن النهاية حتى تجد مقدار الزيادة.',prompt:'زاد وزن الزجاج المفروز من ٣٦ كغ إلى ٥٨ كغ. كم كيلوغرامًا أُضيف؟',choices:['٥٨ كغ','٢٢ كغ','٩٤ كغ'],correct:1},
  waste_choice:{id:'waste_choice_next',hint:'احسب الفرق بين النهاية والبداية لكل مادة أولًا، ثم قارن الزيادتين.',prompt:'زاد الورق من ٣٠ إلى ٥٦ كغ والزجاج من ٦٠ إلى ٧١ كغ. أيّ مادة زادت أكثر؟',choices:['الورق','الزجاج','الزيادة متساوية'],correct:0}
};
for(const [parent,q] of Object.entries(secondRound))drills[q.id]=[...drills[parent].slice(0,2),q.prompt,q.choices,q.correct];
const independentSort={id:'waste_value_solo',activity:'waste',error:errorLabels.waste,parent:'waste_value_next',independent:true,prompt:'سجّلت المدرسة ٦٤ كغ من الكرتون المفروز يوم الأحد و٩٥ كغ يوم الخميس. كم كيلوغرامًا زادت كمية الكرتون المفروز؟'};
const comparison={id:'waste_compare_transfer',activity:'waste',parent:independentSort.id,comparison:true,error:'مقارنة الورق والزجاج',prompt:'ارتفع وزن الورق من ٢٠ إلى ٥٠ كغ، ووزن الزجاج من ٨٠ إلى ٩٠ كغ. قارن الزيادتين وفسّر اختيارك.'};
const soloComparison={comparison:true,soloComparison:true,id:'waste_compare_solo',parent:comparison.id,activity:'waste',error:'مقارنة مستقلة',prompt:'في أسبوع جديد، ارتفع وزن الورق من ٧٠ إلى ٨٢ كغ، والزجاج من ٢٤ إلى ٥٦ كغ. قارن الزيادتين وفسّر اختيارك بكلماتك.'};
function validComparison(a){
  return a&&[a.paper,a.glass].every(v=>Number.isSafeInteger(v)&&v>=0)&&
    [a.heaviest,a.growth].every(v=>['الورق','الزجاج'].includes(v))&&typeof a.reason==='string'&&a.reason.trim()&&a.reason.length<=800;
}
// Map the comparison vocabulary to the same rubric while retaining the submitted text.
function comparisonClauses(reason){
  return reason.normalize('NFKC').toLowerCase().replace(/[\u064B-\u065F\u0670ـ]/g,'')
    .replace(/[أإآ]/g,'ا').replace(/[٠-٩]/g,n=>'٠١٢٣٤٥٦٧٨٩'.indexOf(n))
    .replace(/\bpaper\b|пап(?:ір|ер)[а-яіїєґ]*/gu,'الورق')
    .replace(/\bglass\b|(?:скло|скла|склу|склом)(?![а-яіїєґ])/gu,'الزجاج')
    .replace(/\b(?:increased?|grew|gained|added|growth|gain|difference|rose)\b|(?:збільш|зрос|зріс|приріс|дода|приріст|прирост|різниц)[а-яіїєґ]*/gu,'زاد')
    .replace(/\b(?:final|end|ended|heavier|heaviest)\b|(?:кінцев|наприкінці|важч|найважч|підсумков)[а-яіїєґ]*/gu,'النهائي')
    .split(/[.,;،؛!؟\n]|بينما|ولكن|لكن|\b(?:whereas|while|but)\b|(?:^|\s)(?:але|проте|тоді як)\s/u);
}
function assessSolo(a){
  const clauses=comparisonClauses(a.reason);
  const linked=(material,number,concept)=>clauses.some(s=>s.includes(material)&&new RegExp('\\b'+number+'\\b').test(s)&&concept.test(s));
  const numbers=a.paper===12&&a.glass===32,choices=a.heaviest==='الورق'&&a.growth==='الزجاج';
  const evidence=linked('الورق',82,/اثقل|النهاي|النهائي/)&&linked('الورق',12,/زاد|زياد|اضف|الفرق/)&&linked('الزجاج',32,/زاد|زياد|اضف|الفرق/);
  if(!choices)return 'تحتاج المقارنة بين الوزن النهائي والزيادة إلى مراجعة.';
  if(!numbers)return 'اختار المادتين بشكل صحيح. راجع حساب الزيادتين معه.';
  return evidence?'ميّز بين الوزن النهائي والزيادة دون تلميح، ودعم المقارنة بالأرقام.':'الحساب والاختياران صحيحان. اقرأ التفسير للتحقّق من طريقة المقارنة.';
}
function assessExplanation(reason){
  const clauses=comparisonClauses(reason);
  const swapped=clauses.find(c=>!/ليس|ليست|لم يكن|لا يعني|\bnot\b|(?:^|\s)не\s/.test(c)&&
    (/الزجاج (?:هو )?(?:الذي )?(?:زاد (?:وزنه )?اكثر|الاكثر زيادة|الاكبر زيادة)/.test(c)||
     /(?:زيادة (?:وزن )?الزجاج|زاد (?:وزن )?الزجاج)\s*(?:كانت |هي |بمقدار |بـ?\s*)?90(?:\D|$)/.test(c)||
     /(?:زيادة (?:وزن )?الورق|زاد (?:وزن )?الورق)\s*(?:كانت |هي |بمقدار |بـ?\s*)?50(?:\D|$)/.test(c)||
     /(?:الزجاج\s+زاد\s+(?:(?:by|на)\s+)?90|الورق\s+زاد\s+(?:(?:by|на)\s+)?50)(?:\D|$)/.test(c)));
  const mistaken=reason.split(/[.!؟،؛;\n]/u).find(sentence=>{
    const normalized=comparisonClauses(sentence).join(' ');
    return /(?:لانه|لانها|لانو|because|оскільки|тому)/iu.test(normalized)&&/اثقل|النهائي|النهاي/.test(normalized)&&/اختر|اختار|الاكبر زياد|اكثر زياد|chose|обра/iu.test(normalized)&&!/ليس|ليست|not|لا اعتمد/.test(normalized);
  });
  if(mistaken)return {kind:'mixed',note:'«'+mistaken.trim()+'»',hint:'الأثقل في النهاية قد يبدأ بوزن أكبر. اطرحي وزن البداية من النهاية لكل مادة، ثم قارني الزيادتين.'};
  if(swapped)return {kind:'mixed',note:'التفسير يخلط بين الوزن النهائي ومقدار الزيادة.',hint:'٩٠ كغ وزن الزجاج في النهاية. كم أُضيف إلى الـ٨٠ التي بدأ بها؟ احسبي الفرق للورق أيضًا، ثم قارني الفرقين ووضّحي أيّ مادة بقيت أثقل.'};
  const paper=clauses.some(c=>/الورق/.test(c)&&/زاد|زياد|اضف|الفرق/.test(c)&&/\b30\b/.test(c));
  const glass=clauses.some(c=>/الزجاج/.test(c)&&/زاد|زياد|اضف|الفرق/.test(c)&&/\b10\b/.test(c));
  const finalMass=clauses.some(c=>/الزجاج/.test(c)&&/اثقل|النهاي|النهائي/.test(c)&&/\b90\b/.test(c));
  if(paper&&glass&&finalMass)return {kind:'supported',note:'ربط النص وزن الزجاج النهائي بقراءة النهاية، وذكر مقدار الزيادة لكل مادة.'};
  return {kind:'review',note:'يحتاج التفسير إلى مراجعة المعلّم للتحقّق من الربط بين كل مادة وفرق وزنيها.',hint:'اكتبي مقدار ما زاد الورق وما زاد الزجاج. ثم اذكري الوزن النهائي الذي اعتمدتِ عليه لتحديد المادة الأثقل.'};
}
function reasonHistory(data){
  return (data.reasons||[data.answer.reason]).map(reason=>({reason,...assessExplanation(reason)}));
}
function question(id){
  if(id===soloComparison.id)return soloComparison;
  if(id===comparison.id)return comparison;
  if(id===independentSort.id)return independentSort;
  const [activity,error,prompt,choices]=drills[id];
  const parent=Object.keys(secondRound).find(k=>secondRound[k].id===id);
  return {id,activity,error,prompt,choices,parent,hint:parent?secondRound[parent].hint:undefined};
}
async function listPractice(bucket,prefix){
  let cursor;const records=[];
  do{
    const page=await bucket.list({prefix,cursor,include:['customMetadata']});
    for(const obj of page.objects){
      const [,student,id]=obj.key.split('/');
      const q=question(id),m=obj.customMetadata;
      if(q.comparison){
        const data=m.status==='pending'?null:await (await bucket.get(obj.key)).json();
        records.push({...q,student,name:decodeURIComponent(m.name),status:m.status,answer:data?.answer,reviews:data&&!q.soloComparison?reasonHistory(data):[],finding:q.soloComparison&&data?assessSolo(data.answer):undefined});continue;
      }
      const answerText=q.independent?Number(m.answer).toLocaleString('ar-EG')+' كغ':q.choices[Number(m.answer)];
      records.push({...q,student,name:decodeURIComponent(m.name),status:m.status,hint:m.hint?decodeURIComponent(m.hint):q.hint,answerText:m.answer!==undefined?answerText:undefined});
    }
    cursor=page.truncated?page.cursor:undefined;
  }while(cursor);
  const completed=new Set(records.filter(r=>r.independent).map(r=>r.student));
  for(const r of records.filter(r=>r.id===independentSort.parent&&r.status==='improved'&&!completed.has(r.student))){
    records.push({...independentSort,student:r.student,name:r.name,status:'pending'});
  }
  const done=new Set(records.filter(r=>r.soloComparison).map(r=>r.student));
  for(const r of records.filter(r=>r.id===comparison.id&&r.reviews?.length>1&&!done.has(r.student))){
    records.push({...soloComparison,student:r.student,name:r.name,status:'pending'});
  }
  return records;
}
async function practiceRequest(req,url,bucket){
  const method=req.method, teacher=url.searchParams.has('class');
  if(method!=='GET'&&req.headers.get('Origin')!==url.origin)return json({},403);
  if(teacher){
    if(req.headers.get('oai-authenticated-user-email')?.toLowerCase()!==teacherOwnerEmail)return json({},403);
    if(method==='GET')return json({catalog:[...Object.keys(drills).map(question),comparison],records:await listPractice(bucket,'practice/')});
    if(method!=='POST')return json({},405);
    const {id,students,hint}=await req.json();
    if(id===comparison.id){
      if(!Array.isArray(students)||students.length!==1||!/^[0-9a-f]{64}$/.test(students[0]))return json({},400);
      const prefix='practice/'+students[0]+'/';
      const prior=await bucket.get(prefix+comparison.parent);
      if(prior?.customMetadata.status!=='improved')return json({},409);
      await bucket.put(prefix+id,'{}',{customMetadata:{name:prior.customMetadata.name,status:'pending'},onlyIf:{etagDoesNotMatch:'*'}});
      return json({count:1});
    }
    if(!Object.hasOwn(drills,id)||!Array.isArray(students)||students.some(s=>typeof s!=='string'||!/^[0-9a-f]{64}$/.test(s)))return json({},400);
    const [activity,error]=drills[id];
    const q=question(id);
    if(q.parent&&(students.length!==1||typeof hint!=='string'||!hint.trim()||hint.length>160))return json({},400);
    let count=0;
    for(const student of new Set(students)){
      const attempt=await bucket.get('class/'+student+'/'+activity);
      if(!attempt)continue;
      const record=await attempt.json();
      if(!learningSignals(record).errors.includes(error))continue;
      const metadata={name:encodeURIComponent(record.name),status:'pending'};
      if(q.parent){
        const first=await bucket.get('practice/'+student+'/'+q.parent);
        if(first?.customMetadata.status!=='practice')return json({},409);
        metadata.hint=encodeURIComponent(hint.trim());
      }
      await bucket.put('practice/'+student+'/'+id,'{}',{customMetadata:metadata,onlyIf:{etagDoesNotMatch:'*'}});
      count++;
    }
    return json({count});
  }
  const token=req.headers.get('X-Learner-Key')||'';
  if(!/^[a-f0-9-]{36}$/.test(token))return json({},403);
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
  const prefix='practice/'+Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')+'/';
  if(method==='GET')return json(await listPractice(bucket,prefix));
  if(method!=='POST')return json({},405);
  const {id,answer,revision,previousCount}=await req.json();
  if(id===soloComparison.id){
    if(!validComparison(answer)||revision!==undefined)return json({},400);
    const prior=await bucket.get(prefix+comparison.id);
    if(!prior||((await prior.json()).reasons?.length||0)<2)return json({},403);
    const key=prefix+id,status='submitted';
    await bucket.put(key,JSON.stringify({answer:{paper:answer.paper,glass:answer.glass,heaviest:answer.heaviest,growth:answer.growth,reason:answer.reason.trim()}}),{customMetadata:{name:prior.customMetadata.name,status},onlyIf:{etagDoesNotMatch:'*'}});
    return json({status});
  }
  if(id===comparison.id){
    const item=await bucket.get(prefix+id);if(!item)return json({},404);
    if(revision!==undefined){
      if(item.customMetadata.status==='pending'||typeof revision!=='string'||!revision.trim()||revision.length>800)return json({},400);
      const data=await item.json(),reasons=data.reasons||[data.answer.reason],next=revision.trim();
      if(reasons.at(-1)===next)return json({review:assessExplanation(next)});
      if(reasons.length!==previousCount)return json({},409);
      if(reasons.length>=30)return json({},400);
      const saved=await bucket.put(prefix+id,JSON.stringify({...data,reasons:[...reasons,next]}),{customMetadata:item.customMetadata,onlyIf:{etagMatches:item.etag}});
      return saved?json({review:assessExplanation(next)}):json({},409);
    }
    if(item.customMetadata.status!=='pending')return json({status:item.customMetadata.status});
    if(!validComparison(answer))return json({},400);
    const {paper,glass,heaviest,growth,reason}=answer;
    const status=paper===30&&glass===10&&heaviest==='الزجاج'&&growth==='الورق'?'improved':'practice';
    const saved=await bucket.put(prefix+id,JSON.stringify({answer:{paper,glass,heaviest,growth,reason:reason.trim()}}),{customMetadata:{...item.customMetadata,status},onlyIf:{etagMatches:item.etag}});
    return saved?json({status,review:assessExplanation(reason)}):json({},409);
  }
  if(id===independentSort.id){
    if(!Number.isSafeInteger(answer)||answer<0)return json({},400);
    const previous=await bucket.get(prefix+independentSort.parent);
    if(previous?.customMetadata.status!=='improved')return json({},403);
    const key=prefix+id,status=answer===31?'improved':'practice';
    const saved=await bucket.put(key,JSON.stringify({answer}),{customMetadata:{name:previous.customMetadata.name,status,answer:String(answer)},onlyIf:{etagDoesNotMatch:'*'}});
    return saved?json({status}):json({status:(await bucket.get(key)).customMetadata.status});
  }
  if(!Object.hasOwn(drills,id)||!Number.isInteger(answer)||answer<0||answer>=drills[id][3].length)return json({},400);
  const key=prefix+id,item=await bucket.get(key);
  if(!item)return json({},404);
  if(item.customMetadata.status!=='pending')return json({status:item.customMetadata.status});
  const status=answer===drills[id][4]?'improved':'practice';
  const saved=await bucket.put(key,JSON.stringify({answer}),{customMetadata:{...item.customMetadata,status,answer:String(answer)},onlyIf:{etagMatches:item.etag}});
  if(!saved)return json({},409);
  return json({status});
}
