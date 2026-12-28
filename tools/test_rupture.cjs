const assert=require('node:assert/strict'),D=require('../transplant/assets/content.json'),R=require('../transplant/assets/risk-routing.js'),A=require('../transplant/assets/assistant.js');
const p=D.index.find(x=>x.slug==='hcc');
let n=0;
for(const id of ['curative-route','allocation']){
 const k='hcc/'+id,i=p.steps.findIndex(x=>x.id===id),config=D.assistants[k];
 const combinations=config.questions.filter(q=>q.id!=='spread').reduce((all,q)=>all.flatMap(a=>q.options.map(o=>({...a,[q.id]:o.value}))),[{}]);
 for(const spread of ['acute','rupture','possible'])for(const other of combinations){
  const a={...other,spread},session=A.createSession(p,D.assistants);
  session.answers[k]=a;
  const res=A.evaluate(config,a,p.steps[i].branches);
  assert.equal(res.kind,spread==='acute'?'stop':'hold');assert.equal(res.branch,null);
  if(spread==='rupture')assert(res.text.includes('12 months')&&res.text.includes('Refer early'));
  if(spread==='acute')assert(res.text.includes('resuscitation')&&res.text.includes('embolization'));
  for(let j=i;j<=5;j++){
   const ctx=R.evaluate(p,j,session,{},D.assistants);
   assert(ctx.guard,JSON.stringify([id,j,a]));
   assert(!ctx.options.some(o=>o.mode==='review'||o.mode==='readiness'));n++;
  }
 }
}
console.log('PASS',n,'clinical checks including later favorable decisions after acute, previous or uncertain rupture.');
