'use strict';
const search=document.getElementById('portal-search');

// Merge the two existing indexes in the browser. Keep the source links as a no-script fallback.
(()=>{
 const root=document.getElementById('pathways'),cards=new Map([...root.querySelectorAll('.portal-card')].map(a=>[a.getAttribute('href'),a]));
 const directory=document.createElement('div');directory.className='hpb-directory';
 const el=(parent,tag,cls,text)=>{const n=document.createElement(tag);n.className=cls;n.textContent=text||'';parent.append(n);return n};
 const link=(p,hr,txt,cls)=>{const a=el(p,'a',cls,txt);a.href=hr;return a};
 const all=[];
 const pairs={hcc:'hcc',hilar:'pcca',icca:'icca',crlm:'crlm',nelm:'nelm',adenoma:'hca',hehe:'hehe'};
 const sections=[['Liver',['hcc','crlm','nelm','adenoma','incidental','hehe']],['Bile duct and mixed tumors',['icca','hilar','chcca']],['Pancreas and ampulla',['pdac','pnet','pcyst','ampullary']]];
 const resources=el(directory,'div','hpb-matrices');
 el(resources,'strong','','Compare treatments');
 for(const key of ['lrt/','systemic/']){
   const a=cards.get(key);const jump=link(resources,key,a.querySelector('strong').textContent+' →','');
   all.push([jump,a.dataset.search]);
 }
 const groups=[];
 for(const [name,keys] of sections){
  const group=el(directory,'section','hpb-family');groups.push(group);
  if(groups.length===1)group.id='hpb-roadmaps';
  const h=el(group,'h2','',name);
  if(groups.length===1)el(h,'span','').id='transplant-protocols';
  for(const k of keys){
   const rm=cards.get(k+'/'),tx=cards.get('transplant/'+pairs[k]+'/'),source=rm||tx;
   const row=el(group,'div','hpb-line'), title=el(row,'div','hpb-name'),code=source.querySelector('.portal-code').textContent;
   el(title,'b','',code);el(title,'strong','',source.querySelector('strong').textContent);
   const choices=el(row,'nav','hpb-actions');choices.setAttribute('aria-label',code);
   const add=(path,text,cls)=>link(choices,path,text,cls).setAttribute('aria-label',code+' · '+text);
   if(rm)add(k+'/','Roadmap','rm');
   if(tx)add('transplant/'+pairs[k]+'/','Transplant','tx');
   add((rm?k+'/#questions':'transplant/hehe/#pw-questions'),'Questions','qs');
   all.push([row,[rm?.dataset.search,tx?.dataset.search,rm?'roadmap':'',tx?'transplant':'','questions'].filter(Boolean).join(' ')]);
  }
 }
 const empty=el(directory,'p','hpb-error','No matches. Try a disease name or abbreviation.');empty.hidden=true;
 const extra=el(directory,'section','hpb-extra');
 const tx=el(extra,'nav','');tx.setAttribute('aria-label','Transplant resources');
 link(tx,'transplant/','Transplant overview','');link(tx,'transplant/waiting/','Waiting times','');link(tx,'transplant/high-risk/','High-risk protocol index','risk');
 for(const a of root.querySelectorAll('.portal-lane-note,.portal-how'))extra.append(a);
 root.replaceChildren(directory);root.className='hpb-home';
 search.placeholder='HCC, colorectal, perihilar…';
 const count=document.getElementById('portal-count');
 const filter=()=>{
   const q=search.value.trim().toLowerCase();let total=0;
   for(const [n,index] of all){n.hidden=!index.includes(q);if(!n.hidden)total++}
   for(const g of groups)g.hidden=!g.querySelector('.hpb-line:not([hidden])');
   resources.hidden=!resources.querySelector('a:not([hidden])');
   empty.hidden=!!total;
   count.textContent=q?total+(total===1?' match':' matches'):'12 roadmaps · 7 transplant pathways';
 };
 search.addEventListener('input',filter);filter();
 if(['#transplant-protocols','#hpb-roadmaps'].includes(location.hash))document.getElementById('hpb-roadmaps').scrollIntoView();
})();
