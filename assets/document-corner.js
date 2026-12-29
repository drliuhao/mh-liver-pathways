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

if(typeof module==='object' && module.exports)module.exports={groups,renderCard,idOf,recordAnchor};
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
  const KEY = '20261229-sequence1';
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
    const idx=transplant?'pw-questions':'questions', all=idx+'-all';
    const every=groups(data);
    const grouped=every.map(g=>({...g,rows:g.rows.filter(q=>g.section==='resolved'?(transplant?q.set!=='roadmap':q.set==='roadmap'):transplant?!['roadmap','ratify'].includes(g.section):['roadmap','ratify'].includes(g.section))})).filter(g=>g.rows.length);
    const entries=grouped.flatMap(g=>g.rows.map(q=>({q,g,id:(transplant?'pw-':'')+recordAnchor(q)})));
    if(!entries.length)return;
    const section=body.closest('section');
    const allEntries=every.flatMap(g=>g.rows);
    const urlFor=q=>{
      const here=entries.find(e=>e.q===q);
      if(here)return '#'+here.id;
      const dest=transplant?data.sets.roadmap.page:data.sets.standard.page;
      return new URL(dest+'#'+(transplant?'':'pw-')+recordAnchor(q),root).href;
    };
    const links=every.map(g=>'<section class="cq-unit'+(['highrisk','shared'].includes(g.section)?' cq-risk':'')+'"><h4>'+esc(g.name)+'</h4>'+g.rows.map(q=>'<a href="'+esc(urlFor(q))+'"><small>'+esc(displayId(q))+'</small>'+esc(q.title||q.question)+'</a>').join('')+'</section>').join('');
    const note=transplant?'':(data.not_applicable||[]).map(n=>'<p class="cq-na"><b>Previously treated extrahepatic disease.</b> '+esc(n.text)+'</p>').join('');
    body.hidden=false;
    const toggle=section.querySelector('.pw-toggle');
    if(toggle){toggle.setAttribute('aria-expanded','true');toggle.textContent='Hide'}
    let last=0;
    function paint(scroll){
      const hash=location.hash.slice(1),at=entries.findIndex(e=>e.id===hash);
      const isIndex=hash===all;
      const i=at<0?0:at;
      if(body.dataset.focused!==(isIndex?all:entries[i].id)){
       body.dataset.focused=isIndex?all:entries[i].id;
       if(isIndex){
        body.innerHTML='<div class="cq-pager"><a href="#'+esc(entries[last].id)+'">Back to question '+entries[last].q.number+'</a></div><nav class="cq-groups" aria-label="All questions">'+links+'</nav>'+note;
       }else{
        last=i;
        const {q,g}=entries[i], other=transplant&&q.web&&/^[a-z0-9/-]+\/#[-\w.]+$/i.test(q.web)?'<a href="#'+esc(q.web.split('#')[1])+'">Discussion record</a>':'';
        const neighbor=(n,label)=>allEntries[n]?'<a href="'+esc(urlFor(allEntries[n]))+'">'+label+'</a>':'<span aria-disabled="true">'+label+'</span>';
        const pager='<div class="cq-pager">'+neighbor(q.number-2,'Previous')+'<a href="#'+all+'">All questions</a>'+neighbor(q.number,'Next')+'</div>';
        body.innerHTML='<div class="cq-steps">'+pager+'<div class="cq-loc"><b>'+q.number+' of '+q.total+'</b> · '+esc(g.name)+' '+other+'</div></div>'+renderCard(data,q)+pager;
        if(transplant)body.querySelector('.cq-card').id=entries[i].id;
       }
      }
      if(scroll&&(isIndex||at>=0||hash===idx)){
        body.hidden=false;
        if(toggle){toggle.setAttribute('aria-expanded','true');toggle.textContent='Hide'}
        requestAnimationFrame(()=>{if(section.isConnected)section.scrollIntoView({block:'start',behavior:'instant'})});
      }
    }
    body.cqPaint=paint;
    paint(true);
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
    const slug = path[0];
    const ops = document.getElementById('ops'), evidence = document.getElementById('evidence');
    const anchor = ops || evidence;
    if (!anchor || document.getElementById('questions')) return;
    fetch(new URL(`documents/${key}/questions.json?v=${KEY}`, root)).then(r => r.ok ? r.json() : null).then(data => {
      const set = data && data.sets.roadmap;
      if (!set) return;
      const sec = make('section', 'consensus-questions'); sec.id = 'questions'; sec.dataset.hierarchyRole = 'background';
      sec.innerHTML='<div class="sechead"><h3 class="ch-background-title">Questions for consensus</h3></div><div class="cq-body"></div>';
      anchor.before(sec);
      bindReader(sec.querySelector('.cq-body'),data);
      const nav = document.querySelector('header.top nav.sec');
      if (nav && !nav.querySelector('a[href="#questions"]')) {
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
