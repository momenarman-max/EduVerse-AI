// Minute offsets from midnight keep duration calculations independent of timezone.
const roadRounds={
  first:[525,550], corrected:[525,550], independent:[590,625], delayed:[705,735]
};
const roadDelay=48*60*60*1000;
function clockLabel(minutes){return Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')}
function labDigits(value){
  return String(value).trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/：/g,':');
}
function roadResult(stage,d){
  if(!Object.hasOwn(roadRounds,stage)||!Number.isInteger(d.start)||!Number.isInteger(d.end)||typeof d.answer!=='string'||d.answer.length>20)return null;
  const [start,end]=roadRounds[stage],answer=labDigits(d.answer);
  if(!/^(?:\d{1,3}|\d{1,2}:\d{2})$/.test(answer)||d.start<0||d.start>1439||d.end<0||d.end>1439)return null;
  const clock=answer.match(/^(\d{1,2}):(\d{2})$/);
  if(clock&&(Number(clock[1])>23||Number(clock[2])>=60))return null;
  const issue=clock&&Number(clock[1])*60+Number(clock[2])===end?'closing-clock':d.start!==start||d.end!==end?'markers':clock||Number(answer)!==end-start?'duration':'';
  return {stage,start:d.start,end:d.end,answer,issue,correct:!issue};
}
function roadStageAllowed(stage,lab,now){
  if(stage==='first')return true;
  if(stage==='corrected')return !!lab.first&&!lab.first.correct;
  if(stage==='independent')return !!(lab.first?.correct||lab.corrected?.correct);
  return stage==='delayed'&&!!lab.independent&&now>=lab.independent.time+roadDelay;
}
