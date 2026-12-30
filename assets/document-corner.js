(() => {
// Presentation order only. The published IDs remain stable for source links and prior responses.
const sections = {
 hcc:[
  ['Resectability and liver reserve','5 6 7'],
  ['Liver-directed treatment','3 9 8 10 4 12 16'],
  ['Systemic therapy, combinations and response','14 13 21 R1 17'],
  ['Transplant considerations','11 15'],
  ['Program leadership, workflow and audit','1 2 18 19 20']],
 pcca:[
  ['Diagnosis and nodal staging','14 15 8 6'],
  ['Drainage and resection','2 3 16'],
  ['Adjuvant and advanced disease treatment','5 10 12 11 13 R1'],
  ['Transplant program and clinical operations','1 4 7 9']],
 icca:[
  ['Diagnosis, staging and resectability','9 16 10 6 17'],
  ['Local and systemic treatment','7 2 3 13 12 15 R1'],
  ['Transplant assessment and follow-up','11 14'],
  ['Program scope, testing and oversight','1 4 5 8']],
 crlm:[
  ['Resection, ablation and surgical planning','7 8 15 10 R1'],
  ['Systemic and regional treatment','12 14 13 19'],
  ['Transplant protocol and selection','4 5 6'],
  ['Clinical services, referral and governance','1 2 3 9 16 17 18']],
 nelm:[
  ['Diagnosis and tumor biology','7'],
  ['Surgery and liver-directed treatment','3 9 1 4 R1'],
  ['Systemic treatment and surveillance','2 10 13'],
  ['Transplant assessment','5 15 14'],
  ['Program safety and oversight','6 8 11']],
 hca:[
  ['Imaging, subtyping and risk','1 2 14 7'],
  ['Observation, resection and bleeding','3 4 5 6 9 16'],
  ['Transplant assessment','8 10'],
  ['Communication, audit and governance','13 15 17 11 12']],
 chcca:[
  ['Diagnosis, pathology and resection','3 12 4'],
  ['Transplant selection','5 11 14 8 15'],
  ['Systemic treatment, response and follow-up','6 7 R1 9'],
  ['Program scope and approvals','1 2 10 13']],
 pdac:[
  ['Resectability and preoperative treatment','1 12 13 2 3 14'],
  ['Postoperative treatment and surveillance','4 5 11'],
  ['Advanced disease and treatment response','6 7 8 R1'],
  ['Program oversight and evidence review','16 B1 B2']],
 pnet:[
  ['Diagnosis, genetics and staging','11 8 15 4 6'],
  ['Observation, resection and follow-up','1 2 12 13 R1'],
  ['Referral, communication and program quality','5 7 9 14 3 10']],
 ampullary:[
  ['Diagnosis, pathology and risk','1 5 6 9'],
  ['Endoscopic treatment and surgery','2 3 11 12 7'],
  ['Adjuvant treatment, advanced disease and follow-up','4 14 R1 8'],
  ['Program quality and oversight','13 15 10']],
 pcyst:[
  ['Risk assessment, sampling and imaging','4 8 13 6 7 15'],
  ['Management and surveillance','2 3 11 5 9 10 18 19'],
  ['Guideline adoption and program quality','1 12 14 16 17']],
 incidental:[
  ['Initial assessment and discharge','9 2 1 7'],
  ['Imaging and tissue diagnosis','3 4 12 13 5 14'],
  ['Follow-up and risk communication','6 16 8 11'],
  ['Guideline oversight','10 15']]
}
function groups(data){
 const list=[],{roadmap,standard,highrisk}=data.sets;
 const add=(name,section,rows)=>{if(rows?.length)list.push({name,section,rows})};
 if(roadmap){
  const open=roadmap.questions.filter(x=>!x.resolved), pool=new Map(open.map(q=>[q.id.split('-').pop(),q]));
  for(const [name,seq] of sections[data.key]||[]){
   const chosen=[];
   for(const ref of seq.split(' ')){
    const code=/^\d/.test(ref)?'D'+ref:ref;
    if(pool.has(code)){chosen.push(pool.get(code));pool.delete(code)}
   }
   add(name,'roadmap',chosen);
  }
  add('Additional roadmap questions','roadmap',Array.from(pool.values()));
 }
 if(standard){
  const open=standard.questions.filter(q=>!q.resolved);
  add('Standard transplant pathway','standard',open.filter(q=>!q.id.includes(' B1.1')));
  add('AFP response and transplant review','standard',open.filter(q=>q.id.includes(' B1.1')));
 }
 if(highrisk){
  add('High-risk transplant protocols','highrisk',highrisk.questions.filter(q=>!q.resolved));
  add('Shared protocol approvals','shared',highrisk.shared);
 }
 if(roadmap?.ratify?.length){
  const specialties=new Set(roadmap.ratify.map(q=>q.specialty));
  for(const role of specialties)add('Specialty sign-off · '+role,'ratify',roadmap.ratify.filter(q=>q.specialty===role))
 }
 for(const [k,s] of Object.entries(data.sets))add('Guidance and completed corrections','resolved',s.questions.filter(q=>q.resolved))
 return list;
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const displayId=q=>'Q'+q.number;
const idOf=q=>q.id.replace(/[^A-Za-z0-9.]+/g,'-');
const recordAnchor=q=>(q.specialty?'ratify-':'question-')+idOf(q);
function renderCard(data,q,review=false){
 const risk=q.set==='highrisk'||q.id.startsWith('ALLOC-');
 const ref=(label,key)=>{
  const links=data.sources?.[key]?.links||{};
  const href=[links.pubmed,links.doi,links.url,links.tmc,links.pmc].find(url=>typeof url==='string'&&/^https?:\/\//i.test(url));
  return href?'<a target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">'+esc(label)+'</a>':esc(label);
 };
 const loc=text=>text?'<small>'+esc(text)+'</small>':'';
 const list=values=>Array.isArray(values)&&values.length?'<ul>'+values.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'';
 const row=(title,detail)=>detail&&(!Array.isArray(detail)||detail.length)?'<div class="cq-fact"><b>'+esc(title)+'</b> '+(Array.isArray(detail)?list(detail):esc(detail))+'</div>':'';
 const block=(name,content,count='')=>content?'<section class="cq-block"><h4>'+name+(count?'<span>'+count+'</span>':'')+'</h4>'+content+'</section>':'';
 const positions=q.positions||[],studies=q.studies||[];
 const reading=(q.further_reading||[]).map(x=>'<li>'+ref(x.source,x.key)+'</li>').join('');
 const evidence=positions.map(x=>'<section class="cq-source"><b>'+ref(x.source,x.key)+(x.additional||[]).map(a=>' · '+ref(a.source,a.key)).join('')+'</b>'+loc(x.kind)+'<p>'+esc(x.says)+'</p>'+loc(x.locator)+'</section>').join('');
 const reports=studies.map(x=>'<section class="cq-source"><b>'+ref(x.source,x.key)+'</b>'+loc(x.read)+row('Population and selection',x.population)+row('Results',x.results)+row('Limitations',x.limits)+loc(x.locator)+'</section>').join('');
 const basis=(q.rationale?'<div class="cq-fact">'+esc(q.rationale)+'</div>':'')+row('Uncertainty and counterarguments',q.counter)+row('Certainty',q.certainty)+row('What would change this position',q.change)+row('Basis for thresholds',q.threshold_basis)+row('Roadmap note',q.note)+row('Supporting sources',q.supporting);
 const process=row('Tests and records',q.tests)+row('Allocation',q.allocation)+row('Responsible team',q.owners)+row('Audit',q.audit);
 const where=(q.where||[]).filter(w=>/^[a-z0-9\/-]+\/#[-\w.]+$/i.test(w.url)).map(w=>'<a '+(review?'target="_blank" rel="noopener" href="/mh-liver-pathways/'+esc(w.url):'href="#'+esc(w.url.split('#')[1]))+'">'+esc(w.label)+'</a>').join(' · ');
 const header=q.resolved?'Reference position':q.specialty?'Position for sign-off':risk?'Proposed position · High-risk review':'Draft position';
 const blank=!evidence&&!reports&&!reading&&!q.local_basis;
 const kind=q.specialty?'Specialty sign-off · '+q.specialty:q.kind;
 const riskBadge=({
  'CRLM-B5':'Closed · Lung-only study proposed',
  'HCC-B5':'Closed to transplantation · Registry follow-up only',
  'HCC-B4':'Research only · No active protocol',
  'iCCA-B3':'Study in development · No transplantation',
  'iCCA-B4':'Closed to transplantation',
  'pCCA-B1':'Expansion closed',
  'pCCA-B3':'Alternative regimens are not approved',
  'NET-B3':'Individual review · Expansion not approved',
  'NET-B4':'Resected nodes after clearance · Awaiting approval'
 })[q.id]||(/No transplant for/.test(q.status||'')?'No transplant for presumed microscopic disease':'Proposal awaiting approval');
 const status=q.specialty?'Awaiting sign-off':q.resolved?q.status||'Reviewed':/PDAC/.test(q.status||'')?'No pancreatic cancer transplant pathway':risk?riskBadge:/^(OPEN|Discussion required|Proposed)/i.test(q.status||'')?'Awaiting agreement':q.status||'Awaiting review';
 const difference=q.divergence&&!/^No source positions/i.test(q.divergence)?row('Where sources differ',q.divergence):'';
 if(!review)return layeredCard(q,{ref,loc,list,where,kind,status,risk,header,difference,basis,process,reading,blank});
 return '<article class="cq-card'+(risk?' cq-risk':'')+'" id="'+esc(recordAnchor(q))+'" data-question="'+esc(q.id)+'"><div class="cq-top"><span class="cq-id">'+esc(displayId(q))+'</span><span class="cq-kind">'+esc(kind)+'</span><span class="cq-status">'+esc(status)+'</span></div>'+
 '<h3>'+esc(q.question)+'</h3>'+(q.context?'<p class="cq-context">'+esc(q.context)+'</p>':'')+
 (where?'<p class="cq-where">Related decisions · '+where+'</p>':'')+
 '<div class="cq-proposal"><b>'+header+'</b><p>'+esc(q.proposal||'The team has yet to propose a position.')+'</p>'+list(q.rules)+loc(q.proposal_locator)+'</div>'+
 difference+block('Rationale and uncertainty',basis)+block('Guideline and source positions',evidence,positions.length)+block('Studies, outcomes and limitations',reports,studies.length)+
 (q.local_basis?'<p class="cq-none">'+esc(q.local_basis)+'</p>':'')+block('Related evidence',reading?'<ul>'+reading+'</ul>':'')+
 (blank&&!q.resolved?'<p class="cq-none">'+(/governance|operational|implementation/.test(kind)?'Local program decision.':'This proposal requires a local decision.')+'</p>':'')+
 block('Requirements, responsibilities and audit',process)+
 (!review&&!q.resolved?'<p class="cq-decision">Group decision pending</p>':'')+'</article>';
}

// Tables keep the population, endpoint and limitations together. At phone widths
// CSS repeats the column headings within the corresponding source row.
function sourceTable(headings,items){
 if(!items.length)return '';
 return '<div class="cq-table"><table><thead><tr>'+headings.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+
 items.map(cells=>'<tr>'+cells.map((v,i)=>'<td data-field="'+esc(headings[i])+'">'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function fold(label,content,count,cls=''){
 if(!content)return '';
 return '<details class="cq-fold '+cls+'"><summary>'+esc(label)+(count?'<span>'+count+'</span>':'')+'</summary>'+content+'</details>';
}
function layeredCard(q,v){
 const {ref,loc,list,where,kind,status,risk,header,difference,basis,process,reading,blank}=v;
 const pos=q.positions||[], studies=q.studies||[], tx=!!q.set&&q.set!=='roadmap',specialty=!!q.specialty;
 const target=(tx?'pw-':'')+recordAnchor(q);
 const positions=sourceTable(['Source','Position','Where stated'],pos.map(x=>[
  '<b>'+ref(x.source,x.key)+(x.additional||[]).map(a=>' · '+ref(a.source,a.key)).join('')+'</b>'+loc(x.kind),
  esc(x.says),loc(x.locator)]));
 const reports=sourceTable(['Study','Population and selection','Results and limitations'],studies.map(x=>[
  '<b>'+ref(x.source,x.key)+'</b>'+loc(x.read),esc(x.population),esc(x.results)+(x.limits?loc('Limitations · '+x.limits):'')+loc(x.locator)]));
 const other=reading?'<div class="cq-fact"><b>Related evidence</b><ul>'+reading+'</ul></div>':'';
 const evidence=fold('Guidelines, trials and other evidence',positions+reports+other,pos.length+studies.length+(q.further_reading||[]).length,'cq-evidence');
 const note=q.local_basis?'<p class="cq-none">'+esc(q.local_basis)+'</p>':blank&&!q.resolved?'<p class="cq-none">'+(/governance|operational|implementation/.test(kind)?'Local program decision.':'This proposal requires a local decision.')+'</p>':'';
 const reasoning=fold(process?'Rationale and responsibilities':'Rationale and uncertainty',basis+process,null,'cq-reasons');
 const proposal='<div class="cq-proposal"><b>'+header+'</b><p>'+esc(q.proposal||'The team has yet to propose a position.')+'</p>'+list(q.rules)+loc(q.proposal_locator)+'</div>';
 const related=where?'<p class="cq-where">Related decisions · '+where+'</p>':'';
 const context=q.context?'<p class="cq-context">'+esc(q.context)+'</p>':'';
 const pending=q.resolved?'':'<p class="cq-decision">Group decision pending</p>';
 const attrs=' id="'+esc(target)+'" data-question="'+esc(q.id)+'"';
 const num='<span class="cq-id">'+esc(displayId(q))+'</span>';
 if(specialty){
  return '<tr class="cq-signoff"'+attrs+'><td data-field="Item">'+num+loc(q.specialty)+loc(status)+'</td><td data-field="Question"><b>'+esc(q.question)+'</b>'+context+related+'</td>'+
   '<td data-field="Position for sign-off">'+proposal+difference+note+evidence+reasoning+'</td></tr>';
 }
 const card='<article class="cq-card'+(risk?' cq-risk':'')+'"'+(tx?'':attrs)+'>'+
  '<div class="cq-top">'+(tx?'':num)+'<span class="cq-kind">'+esc(kind)+'</span>'+(tx&&risk?'':'<span class="cq-status">'+esc(status)+'</span>')+'</div>'+
  (tx&&(!risk||!q.title||q.title===q.question)?'':'<h3>'+esc(q.question)+'</h3>')+context+related+evidence+note+difference+proposal+reasoning+pending+'</article>';
 if(!tx)return card;
 const href=/^[a-z0-9/-]+\/#[-\w.]+$/i.test(q.web||'')?'#'+q.web.split('#')[1]:'';
 const name=esc(risk&&q.title?q.title:q.question);
 const label='<b>'+num+'</b> <span>'+name+'</span>';
 const record=href?'<a class="qn-record" href="'+esc(href)+'">'+(risk?'View the protocol review':'View the discussion record')+' →</a>':'';
 return '<li'+attrs+'><div class="qn-title">'+label+'</div>'+(risk?loc(status):'')+
  '<details class="cq-position"><summary>Position and evidence</summary>'+card+record+'</details></li>';
}
// One directory per disease. Each record keeps its original ID and document.
function directory(data,tx){
 const list=groups(data), records=[], panes=new Map();
 for(const g of list){
  const scope=g.section==='ratify'?'Specialty sign-off':g.section==='resolved'?'Reviewed':g.section==='roadmap'?'Roadmap':'Transplant';
  const name=g.name.replace('Specialty sign-off · ','');
  const rows=g.rows.map(q=>{
   const other=!!q.set&&q.set!=='roadmap';
   const page=other?data.sets.standard.page:data.sets.roadmap.page;
   const href=(tx===other?'':(tx?'../../':'../')+page)+'#'+(other?'pw-':'')+recordAnchor(q);
   const key=displayId(q),label=q.question||q.title,summary=[key,label,q.title,name,scope,q.id,q.specialty].join(' ').toLowerCase();
   const entry={q,href,key,label,scope,name,summary,high:g.section==='highrisk'||g.section==='shared'};
   records.push(entry);return entry;
  });
  if(!panes.has(scope))panes.set(scope,[]);
  panes.get(scope).push({name,rows});
 }
 return {panes,records};
}
function finder(data,tx){
 const {panes,records}=directory(data,tx);
 const topics=[...panes.entries()].map(([scope,gs])=>{
   const links=gs.map(({rows,name})=>{
     const first=rows[0],last=rows[rows.length-1],range=first.key+(rows.length>1?'–'+last.key:'');
     return '<a class="qn-topic'+(first.high?' qn-risk':'')+'" href="'+esc(first.href)+'"><span>'+esc(name)+'</span><small>'+esc(range)+'</small></a>';
   }).join('');
   return '<div class="qn-col"><div class="qn-scope">'+esc(scope)+'<span>'+gs.reduce((n,g)=>n+g.rows.length,0)+'</span></div>'+links+'</div>';
 }).join('');
 return '<nav class="qn" id="'+(tx?'pw-':'')+'questions-all" aria-label="Find a consensus question"><div class="qn-find"><label><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" placeholder="Search by topic or Q number" aria-label="Search all '+records.length+' questions" autocomplete="off"></label><button type="button" aria-expanded="false" aria-controls="qn-list">List all '+records.length+'</button></div><div class="qn-topics" data-size="'+panes.size+'">'+topics+'</div><div id="qn-list" hidden><div role="status"></div><div class="qn-results"></div></div></nav>';
}
function connectFinder(body,data,tx){
 const finder=body.querySelector('.qn'),field=finder.querySelector('input'),button=finder.querySelector('button'),list=finder.querySelector('#qn-list'),topics=finder.querySelector('.qn-topics');
 const {records}=directory(data,tx),home=tx?'#pw-questions':'#questions';
 // Send clinical discussion links to the matching consensus question. Meeting
 // bookmarks and detailed high-risk reviews still open their original records.
 if(tx){
   const byRecord=new Map(records.filter(r=>r.q.web?.includes('/#meeting-')).map(r=>[r.q.web.split('#')[1],r]));
   const refresh=()=>{
     for(const a of document.querySelectorAll('a.issue-link[href^="#meeting-"]')){
       const r=byRecord.get(a.hash.slice(1));if(!r)continue;
       a.href=r.href;const number=a.querySelector('span'),purpose=a.querySelector('.issue-arrow');
       if(number)number.textContent=r.key;
       if(purpose)purpose.textContent='Position and evidence →';
     }
     const selected=byRecord.get(location.hash.slice(1))||records.find(r=>r.high&&r.q.web?.split('#')[1]===location.hash.slice(1));
     if(!selected)return;
     const id=location.hash.slice(1).replace(/^meeting-/,'');
     const block=document.getElementById(id);
     if(block?.matches('.issue-record,.hr-protocol')&&!block.querySelector('.qn-context')){
       const a=document.createElement('a');a.className='qn-context';a.href=selected.href;
       a.textContent='← '+selected.key+' · '+selected.name;
       block.prepend(a);
     }
   };
   const mount=document.getElementById('app');
   if(mount&&!mount.qnActive){mount.qnActive=true;new MutationObserver(refresh).observe(mount,{childList:true,subtree:true});window.addEventListener('hashchange',refresh)}
   refresh();
 }
 const results=list.querySelector('.qn-results');
 function display(show){
   topics.hidden=show;list.hidden=!show;button.textContent=show?'By topic':'List all '+records.length;
   button.setAttribute('aria-expanded',String(show));
   if(!show){field.value='';return}
   const needle=field.value.trim().toLowerCase(),num=needle.match(/^q?\s*(\d+)$/);
   const matched=records.filter(r=>num?r.q.number===+num[1]:needle.split(/\s+/).every(w=>r.summary.includes(w)));
   list.querySelector('[role=status]').textContent=matched.length?matched.length+(matched.length===1?' question':' questions'):'No matches. Try another word or question number.';
   results.innerHTML=matched.map(r=>'<a class="qn-result'+(r.high?' qn-risk':'')+'" href="'+esc(r.href)+'"><strong>'+r.key+'</strong><span>'+esc(r.label)+'<small>'+esc(r.scope+' · '+r.name)+'</small></span></a>').join('');
   results.scrollTop=0;
 }
 button.onclick=()=>display(list.hidden);
 field.oninput=()=>display(!!field.value.trim());
 field.onkeydown=e=>{
   if(e.key==='Escape'){display(false);return}
   if(e.key==='Enter'||e.key==='ArrowDown'){e.preventDefault();const a=results.querySelector('a');if(!list.hidden&&a){if(e.key==='Enter')a.click();else a.focus()}}
 };
 const track=document.createElement('nav');
 track.className='qn-track';track.hidden=true;track.setAttribute('aria-label','Question navigation');
 finder.after(track);
 let index=-1;
 function update(i){
  if(i===index)return;
  index=i;
  const r=records[i];track.hidden=!r;
  if(!r)return;
  const link=(n,dir)=>{const next=records[n];return next?'<a aria-label="'+esc(dir+' · '+next.key+' · '+next.label)+'" title="'+esc(next.label)+'" href="'+esc(next.href)+'">'+(n<i?'← ':'')+next.key+(n>i?' →':'')+'</a>':''};
  track.innerHTML='<a href="'+home+'" class="qn-home">↑ Topics</a><span>'+esc(r.key+' · '+r.name)+'</span>'+link(i-1,'Previous')+link(i+1,'Next');
 }
 const targets=records.map((r,i)=>({i,el:r.href.startsWith('#')&&document.getElementById(r.href.slice(1))})).filter(o=>o.el);
 let pending=false;
 const measure=()=>{
  pending=false;
  if(!body.isConnected||body.hidden||!body.offsetHeight)return;
  const top=parseFloat(getComputedStyle(track).top)||0;
  const start=finder.getBoundingClientRect().bottom,limit=body.getBoundingClientRect().bottom;
  if(start>top+2||limit<top+55){update(-1);return}
  let chosen;
  for(const o of targets){
   const box=o.el.getBoundingClientRect();
   if(box.height>0){if(!chosen||box.top<=top+84)chosen=o;if(box.top>top+84)break}
  }
  update(chosen?.i??-1);
 };
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(measure)}};
 const ctl=new AbortController();
 for(const event of ['scroll','resize','hashchange'])window.addEventListener(event,schedule,{passive:true,signal:ctl.signal});
 const obs=new ResizeObserver(()=>{if(!body.isConnected){ctl.abort();obs.disconnect();return}schedule()});obs.observe(body);
 body.addEventListener('click',e=>{
  const a=e.target.closest('.qn a,.qn-track a');if(!a)return;
  if(a.matches('.qn-home'))display(false);
  if(a.pathname===location.pathname&&a.hash===location.hash){e.preventDefault();body.cqPaint?.()}
 });
 schedule();
}
function layeredCollection(data,transplant){
 const all=groups(data);
 const filter=section=>all.filter(g=>g.section===section);
 const rows=section=>filter(section).flatMap(g=>g.rows);
 const index=finder(data,transplant);
 const card=q=>renderCard(data,q);
 const fixed=rows('resolved').filter(q=>transplant?q.set!=='roadmap':q.set==='roadmap');
 const extra=fold('Guidance and completed corrections',fixed.length?(transplant?'<ul class="pw-list">'+fixed.map(card).join('')+'</ul>':fixed.map(card).join('')):'',fixed.length,'cq-resolved');
 if(transplant){
  return index+all.filter(g=>['standard','highrisk','shared'].includes(g.section)).map(g=>{
    const cls=g.section==='standard'?'':' pw-consensus-risk';
    return '<h4 class="pw-sub'+cls+'">'+esc(g.name)+'</h4><ul class="pw-list'+cls+'">'+g.rows.map(card).join('')+'</ul>';
   }) .join('')+extra;
 }
 const signoffs=rows('ratify');
 const table=signoffs.length?'<details class="cq-fold cq-ratify" id="cq-signoffs"><summary>Specialty sign-off <span>'+signoffs.length+'</span></summary>'+
   '<div class="cq-table"><table><thead><tr><th scope="col">Item</th><th scope="col">Question</th><th scope="col">Position for sign-off</th></tr></thead><tbody>'+signoffs.map(card).join('')+'</tbody></table></div></details>':'';
 const note=(data.not_applicable||[]).map(n=>'<p class="cq-na"><b>Previously treated extrahepatic disease.</b> '+esc(n.text)+'</p>').join('');
 return index+filter('roadmap').map(g=>'<h4 class="cq-group-heading">'+esc(g.name)+'</h4>'+g.rows.map(card).join('')).join('')+extra+table+note;
}

if(typeof module==='object' && module.exports)module.exports={groups,renderCard,idOf,recordAnchor,layeredCollection};
/* Standardized documents (29 October 2026, Analyst B): a Documents menu in the top-right corner of every tumor page,
   and the roadmaps' "Questions for consensus" section. Presentation only: nothing is stored, nothing changes a
   recommendation, and every word shown comes from documents/<tumor>/questions.json, which is built from the roadmap,
   the transplant protocol data and the recorded reviews (tools/build_consensus.py).

   Each tumor has up to three sets (roadmap, standard pathway, high-risk pathway), each with
   a full-content Word file and a questions-for-consensus Word file, plus one decision-discussion file for all settings.
   The corner offers the set that belongs to the page in view, so every file has exactly one place to download it. */
(() => {
  'use strict';
  if(typeof document==='undefined')return;
  const root = new URL('../', document.currentScript.src);
  const KEY = '20261230-nav1';
  function revealBasis(){
    if(!['#ops','#evidence'].includes(location.hash))return;
    const sec=document.getElementById(location.hash.slice(1)),btn=sec?.querySelector('button[data-fold]');
    const body=btn&&document.getElementById(btn.dataset.fold);
    if(body&&(body.hidden||getComputedStyle(body).display==='none'))btn.click();
    if(sec)requestAnimationFrame(()=>sec.scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange',revealBasis);
  if(document.readyState==='complete')revealBasis();else window.addEventListener('load',revealBasis,{once:true});
  const path = location.pathname.slice(root.pathname.length).split('/').filter(Boolean);
  const ROADMAP = {hcc: 'hcc', hilar: 'pcca', icca: 'icca', crlm: 'crlm', nelm: 'nelm', adenoma: 'hca', chcca: 'chcca', pdac: 'pdac',
    pnet: 'pnet', ampullary: 'ampullary', pcyst: 'pcyst', incidental: 'incidental'};
  const TRANSPLANT = {hcc: 'hcc', pcca: 'pcca', icca: 'icca', crlm: 'crlm', nelm: 'nelm', hehe: 'hehe', hca: 'hca'};
  const transplant = path[0] === 'transplant';
  const key = transplant ? TRANSPLANT[path[1]] : ROADMAP[path[0]];
  if (!key) return;
  const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const ready = fn => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn, {once: true}) : fn();
  const setInView = () => !transplant ? 'roadmap' : /^#high-risk/.test(location.hash) ? 'highrisk' : 'standard';
  const LABELS = {
    roadmap: [['roadmap_info', 'Roadmap', 'Full content'], ['roadmap_questions', 'Roadmap questions for consensus', 'Positions, proposed selection, decision fields'],
      ['decision', 'Decision discussion', 'All settings for this tumor']],
    standard: [['standard_info', 'Standard pathway', 'Full content'], ['standard_questions', 'Standard pathway questions for consensus', 'Positions, proposed selection, decision fields'],
      ['decision', 'Decision discussion', 'All settings for this tumor']],
    highrisk: [['highrisk_info', 'High-risk pathway', 'Full content'], ['highrisk_questions', 'High-risk pathway questions for consensus', 'Positions, proposed selection, decision fields'],
      ['decision', 'Decision discussion', 'All settings for this tumor']]
  };

  function corner(t) {
    if (document.documentElement.dataset.edition === 'share') return;  // share edition: no downloadable documents
    const nav = document.querySelector('nav.shared-portal-nav');
    if (!nav || nav.querySelector('.doc-corner')) return;
    const box = make('details', 'doc-corner'), summary = make('summary', '', 'Documents'), list = make('div', 'doc-corner-list');
    box.append(summary, list);
    const fill = () => {
      const set = setInView();
      list.innerHTML = `<p class="doc-corner-head">${esc(t.code)} · ${esc({roadmap: 'Roadmap', standard: 'Standard pathway', highrisk: 'High-risk pathway'}[set])}</p>` +
        LABELS[set].filter(([k]) => t.files[k]).map(([k, label, note]) =>
          `<a href="${esc(new URL(`documents/${key}/${t.files[k]}`, root).href)}" download data-doc="${esc(k)}"><b>${esc(label)}</b><small>${esc(note)} · Word source edition</small></a>`).join('');
      box.dataset.set = set;
    };
    fill();
    if (transplant) window.addEventListener('hashchange', fill);
    nav.append(box);
    document.addEventListener('click', ev => { if (!box.contains(ev.target)) box.open = false; });
    box.addEventListener('keydown', ev => { if (ev.key === 'Escape') { box.open = false; summary.focus(); } });
  }

  /* ---------- roadmap: Questions for consensus ---------- */
  // One full record at a time. The index is a list, not a second set of disclosures.
  function bindReader(body,data){
    const idx=transplant?'pw-questions':'questions';
    const section=body.closest('section'),toggle=section.querySelector(transplant?'.pw-toggle':'.xpand');
    const open=on=>{
      body.hidden=!on;
      if(toggle){toggle.textContent=on?'Hide':'Show';toggle.setAttribute('aria-expanded',String(on))}
    };
    if(!transplant)toggle.addEventListener('click',()=>open(body.hidden));
    body.innerHTML=layeredCollection(data,transplant);
    connectFinder(body,data,transplant);
    // Clinical panels and web fonts finish laying out after the first anchor scroll.
    // Stop following the target as soon as the reader interacts with the page.
    let stop=()=>{};
    function align(target,hash){
      const ctl=new AbortController(), options={passive:true,signal:ctl.signal};
      let frame=0,watch;
      const cancel=()=>{ctl.abort();watch?.disconnect();cancelAnimationFrame(frame)};
      stop=cancel;
      const adjust=()=>{
        if(ctl.signal.aborted||frame)return;
        frame=requestAnimationFrame(()=>{
          frame=0;
          if(!target.isConnected||hash!==location.hash){cancel();return}
          const gap=parseFloat(getComputedStyle(target).scrollMarginTop)||0;
          if(Math.abs(target.getBoundingClientRect().top-gap)>2)target.scrollIntoView({block:'start',behavior:'instant'});
        });
      };
      for(const event of ['pointerdown','wheel','touchstart','keydown','pagehide','hashchange'])window.addEventListener(event,cancel,options);
      if('ResizeObserver' in window){watch=new ResizeObserver(adjust);watch.observe(document.body)}
      if(document.readyState!=='complete')window.addEventListener('load',adjust,options);
      document.fonts?.ready.then(adjust);
      adjust();setTimeout(cancel,2200);
    }
    function paint(){
      stop();
      const hash=location.hash;let id;try{id=decodeURIComponent(hash.slice(1))}catch{return}
      const isIndex=id===idx||id===idx+'-all';
      const target=isIndex?section:document.getElementById(id);
      if(!isIndex&&(!target||!body.contains(target)))return;
      open(true);
      if(!isIndex){
        for(let p=target;p&&p!==body;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
        if(transplant){const item=target.querySelector('.cq-position');if(item)item.open=true}
        else if(target.matches('article.cq-card'))target.querySelectorAll('details.cq-fold').forEach(d=>{d.open=true});
      }
      align(target,hash);
    }
    body.cqPaint=paint;
    paint();
  }
  let txData;
  function attachTx(){
    const box=document.getElementById('pw-questions-body');
    if(box&&txData&&!box.cqPaint)bindReader(box,txData);
  }
  if(transplant){
   document.addEventListener('pathway-questions-ready',attachTx);
   fetch(new URL('documents/'+key+'/questions.json?v='+KEY,root)).then(r=>r.ok?r.json():null).then(data=>{txData=data;attachTx()}).catch(()=>{});
  }
  window.addEventListener('hashchange',()=>{
   const body=document.querySelector(transplant?'#pw-questions-body':'#questions .cq-body');
   if(body?.cqPaint)body.cqPaint(true);
  });
  function questions(t) {
    const ops = document.getElementById('ops'), evidence = document.getElementById('evidence');
    const anchor = ops || evidence;
    if (!anchor || document.getElementById('questions')) return;
    fetch(new URL(`documents/${key}/questions.json?v=${KEY}`, root)).then(r => r.ok ? r.json() : null).then(data => {
      const set = data && data.sets.roadmap;
      if (!set) return;
      const sec = make('section', 'consensus-questions'); sec.id = 'questions'; sec.dataset.hierarchyRole = 'background';
      sec.innerHTML='<div class="sechead"><h3 class="ch-background-title">Questions for consensus</h3><button class="xpand" type="button" aria-expanded="false" aria-controls="roadmap-question-list">Show</button></div><div class="cq-body" id="roadmap-question-list" hidden></div>';
      anchor.before(sec);
      bindReader(sec.querySelector('.cq-body'),data);
      const nav = document.querySelector('header.top nav.sec');
      if (nav && !document.querySelector('.portal-sections') && !nav.querySelector('a[href="#questions"]')) {
        const a = make('a', 'cq-nav', 'Questions for consensus'); a.href = '#questions';
        const menu = nav.querySelector('details'); menu ? menu.before(a) : nav.append(a);
      }
    }).catch(() => {});
  }

  fetch(new URL(`assets/documents.json?v=${KEY}`, root)).then(r => r.ok ? r.json() : null).then(m => {
    const t = m && m.tumors[key];
    if (!t) return;
    ready(() => { corner(t); if (!transplant) questions(t); });
  }).catch(() => {});
})();

})();
