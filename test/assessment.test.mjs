import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const context=vm.createContext({});
for(const filename of ['signals.js','practice-server.js','lab-rules.js'])vm.runInContext(readFileSync(new URL('../'+filename,import.meta.url),'utf8'),context);
const {assessSolo,assessExplanation,learnerReadings,comparisonFacts,scoreRoomSoloEnergy}=context;
test('original comparison recognises evidence, final weight used as gain, and unclear reasoning',()=>{
  assert.equal(assessExplanation('زاد الورق ٣٠، زاد الزجاج ١٠، وزن الزجاج النهائي ٩٠').kind,'supported');
  assert.equal(assessExplanation('زاد الزجاج ٩٠').kind,'mixed');
  assert.equal(assessExplanation('المادتان مختلفتان').kind,'review');
});
test('the same rubric follows changed readings',()=>{
  const v={paper:[14,46],glass:[60,67]};
  assert.equal(assessExplanation('الورق زاد 32، الزجاج زاد 7، الوزن النهائي للزجاج 67',v).kind,'supported');
  assert.equal(assessExplanation('الزجاج زاد 67',v).kind,'mixed');
  assert.equal(assessExplanation('زاد الورق 30، زاد الزجاج 10، وزن الزجاج النهائي 90',v).kind,'review');
});
test('solo variants are repeatable per learner and both materials can be the heavier one',()=>{
  const a=learnerReadings('c2f8b39e01'.repeat(7)),b=learnerReadings('941ca17002'.repeat(7));
  assert.notDeepEqual(a,b);
  assert.deepEqual(a,learnerReadings('c2f8b39e01'.repeat(7)));
  for(const v of [a,b]){
    const f=comparisonFacts(v),end=f.heaviest==='الورق'?v.paper[1]:v.glass[1];
    const reason='زاد الورق '+f.paper+'، زاد الزجاج '+f.glass+'، الوزن النهائي '+f.heaviest+' '+end;
    assert.match(assessSolo({...f,reason},v),/دون تلميح/);
    assert.match(assessSolo({...f,reason,paper:f.paper+1},v),/حساب/);
    assert.match(assessSolo({...f,reason:'مختلف'},v),/اقرأ/);
  }
  assert.match(assessSolo({paper:12,glass:32,heaviest:'الورق',growth:'الزجاج',reason:'زاد الورق 12، زاد الزجاج 32، الوزن النهائي للورق 82'}),/دون تلميح/);
});
test('energy check uses issued readings and retains earlier fixed questions',()=>{
  assert.equal(scoreRoomSoloEnergy({key:'energy-solo-v1',choice:0,library:24,theatre:10},false,{libraryKW:3,libraryHours:8,theatreKW:5,theatreHours:2}).correct,true);
  assert.equal(scoreRoomSoloEnergy({key:'energy-solo-v1',choice:0,library:18,theatre:14}).correct,true);
});
