/* Alternative findings must not be presented as simultaneous eligibility requirements. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const d=JSON.parse(read('transplant/assets/content.json')),q=d.assistants['nelm/distribution'].questions.find(q=>q.id==='spread');
assert(q.criteriaOnly && q.criteria.length);
assert(q.criteria[0].items.some(t=>t.startsWith('No current extrahepatic metastases')));
assert(q.criteria[0].items.some(t=>t.includes('at least 6 months')));
assert(q.criteria[0].items.some(t=>t.includes('solid-organ metastases')));
const R=require(path.join(root,'transplant/assets/assistant.js'));
const steps=d.index.find(p=>p.slug==='nelm').steps,branches=steps.find(s=>s.id==='distribution').branches;
for(const [spread,kind] of [['none','advance'],['cleared','hold'],['active','stop'],['solid','stop']]){
 const out=R.evaluate(d.assistants['nelm/distribution'],{primary:'yes',spread},branches);assert.equal(out.kind,kind,spread);
}
for(const primary of ['yes','no','unknown',''])for(const spread of ['active','solid'])assert.equal(R.evaluate(d.assistants['nelm/distribution'],{primary,spread},branches).kind,'stop');
for(const spread of ['unknown',''])assert.notEqual(R.evaluate(d.assistants['nelm/distribution'],{primary:'yes',spread},branches).kind,'advance');
const js=read('assets/transplant-workspace.js');assert(js.includes('window.PathwayCriteria?.entries'));assert(!js.includes("make('p','tw-criterion-question',q.label)"));assert(!js.includes("make('ul', 'tw-categories')"));
assert(read('assets/roadmap-flow.js').includes('Some findings describe alternative presentations'));
for(const p of d.index){const html=read('transplant/'+p.slug+'/index.html');assert(html.includes('20261203-hcc-conversion1'));const embedded=JSON.parse(html.match(/<script[^>]*id="protocol-data"[^>]*>([\s\S]*?)<\/script>/)[1]);assert.deepEqual(embedded.assistants,d.assistants);}
console.log('PASS: eligibility separate from alternatives; all NET histories, unknowns and exclusion precedence; shared rendering and seven embedded pathways consistent.');
