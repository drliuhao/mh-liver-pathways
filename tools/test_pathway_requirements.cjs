const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const D=JSON.parse(read('transplant/assets/content.json')),M=JSON.parse(read('tools/pathway_criteria_reviewed.json')),ctx={window:{}};vm.runInNewContext(read('assets/pathway-criteria-data.js'),ctx);assert.deepEqual(JSON.parse(JSON.stringify(ctx.window.PathwayCriteria)),M);
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
let count=0;
for(const [key,c] of Object.entries(D.assistants))for(const q of c.questions){
 const k=key+'/'+q.id,e=M.entries[k];assert(e,k+' missing criteria');assert.equal(e.question_sha256,crypto.createHash('sha256').update(JSON.stringify(canonical(q))).digest('hex'),k+' source changed');assert(e.items.length||q.criteria.length,k+' no actual criteria');assert(!e.title.includes('?')&&!e.items.some(t=>t.includes('?')),k+' question in criteria');assert.deepEqual(e.refs,q.refs,k+' source refs');count++;
}
assert.equal(count,102);assert.equal(Object.keys(M.entries).length,count);
const primary=M.entries['nelm/distribution/primary'];assert(primary.items.some(x=>x.includes('primary tumor must be resected')));assert(primary.items.some(x=>x.includes('remain unresectable')));assert(primary.items.some(x=>x.includes('Before a MELD-exception request')));
const body=read('assets/transplant-workspace.js');assert(!body.includes('q.label +'));assert(!body.includes("make('p','tw-criterion-question',q.label)"));assert(body.includes("'Criteria and requirements'"));assert(body.includes("'All of the following"));
const nav=read('assets/portal-navigation.js');assert(nav.indexOf("'pathway-criteria-data.js'")<nav.indexOf("'transplant-workspace.js'"));assert(nav.includes("'assets/'+file+'?v=20261203-hcc-conversion1'"));
console.log('PASS: all 102 assessment items have source-guarded declarative criteria; NET primary treatment, resectability and exception timing explicit; required source data loads before rendering.');

const replacements=JSON.parse(read('tools/roadmap_criteria_copy.json'));assert.equal(Object.keys(replacements).length,4);
const workspaceContext={window:{}};vm.runInNewContext(read('assets/decision-workspace-data.js'),workspaceContext);const workspace=workspaceContext.window.DecisionWorkspaceData;
const all=Object.values(workspace.topics).flatMap(t=>t.criteria);
for(const [old,value] of Object.entries(replacements)){assert(all.includes(old),'unmatched roadmap source: '+old);assert(!value.includes('?'));}
const flow=read('assets/roadmap-flow.js');const fragment=flow.slice(flow.indexOf(' const criteriaCopy = '),flow.indexOf(' function initial('));const sandbox={};vm.createContext(sandbox);vm.runInContext(fragment+';result={criteriaCopy,criteriaText};',sandbox);assert.deepEqual(JSON.parse(JSON.stringify(sandbox.result.criteriaCopy)),replacements);for(const [old,value] of Object.entries(replacements))assert.equal(sandbox.result.criteriaText(old),value);assert.equal(sandbox.result.criteriaText('unchanged criterion'),'unchanged criterion');
console.log('PASS: four reviewed roadmap wording substitutions match authored source criteria; all other criteria pass through unchanged.');
