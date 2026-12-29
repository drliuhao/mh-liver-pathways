"""Apply reviewed text without changing the stable record identifiers or the review round."""
import json,re
from pathlib import Path
phrases=json.loads(Path(__file__).with_suffix('.json').read_text())
def revise(x):
 if isinstance(x,str):return phrases.get(x,x)
 if isinstance(x,list):return [revise(v) for v in x]
 if isinstance(x,dict):return {k:revise(v) for k,v in x.items()}
 return x
acr='https://www.acr.org/Clinical-Resources/Clinical-Tools-and-Reference/Reporting-and-Data-Systems/LI-RADS'
nccn='https://www.nccn.org/guidelines/category_1'
optn='https://www.hrsa.gov/sites/default/files/hrsa/optn/optn_policies.pdf#page=199'
nlrb='https://www.hrsa.gov/sites/default/files/hrsa/optn/adult-meld-exception-transplant-oncology-review-guidance.pdf#page=3'
named={
'Surveillance RCT (Zhang 2004)':15042359,'AASLD 2023':37199193,'BCLC 2026':41151697,'Yuan 2024 RCT':39322951,'Baveno VIII':42624290,'Milan criteria':8594428,'OPTN Policy 9':optn,'EASL 2025':39690085,
'Pre-LT cohorts (Moeckli cohort, VITALITY)':40042053,'ICI after transplant (pooled review)':36102312,'BCLC 2022':34801630,'RASER':35617978,'LEGACY':33739462,'DOSISPHERE-01':33166497,'SARAH':29107679,'#HOPE4LIVER':39225612,'FDA device clearance':'https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN220087.pdf','ASTRO EBRT':34688956,'SBRT vs RFA RCT':39693584,'RTOG 1112':39699905,'TACE + EBRT (Asan trial)':29543938,'IMbrave150 update':34902530,'HIMALAYA / STRIDE':38319892,'CheckMate 9DW':40349714,'NCCN v2.2026':nccn,'LEAP-012 / EMERALD-1 commentary':41503570,
'NCCN NE v1.2026':nccn,'SWOG S0809':25964250,'Partelli 2017 meta-analysis':29196022,'Podrascanin 2025':41366165,'LI-RADS (ACR v2024 treatment response)':acr,'Adult MELD Exceptions for Transplant Oncology (OPTN guidance)':nlrb,
'Adjuvant TACE RCT (high-risk HBV resection; not named in the roadmap)':29420221,'Adjuvant FOLFOX HAI RCT (microvascular invasion; not named in the roadmap)':36525610,
'WHO 2019, 5th edition':'https://publications.iarc.who.int/Book-And-Report-Series/Who-Classification-Of-Tumours/Digestive-System-Tumours-2019','US FDA daraxonrasib approval (2026)':'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/220910Orig1s000lbl.pdf',
}
aasld=('AASLD guidance on HCC',37199193);easl=('EASL guideline on HCC',39690085)
lirads=('ACR LI-RADS reporting and response criteria',acr);astro=('ASTRO guideline on external beam radiation therapy',34688956)
asco=('ASCO guideline on systemic therapy for HCC',38502889)
policy=('OPTN Policy 9.5.I on HCC exceptions',optn)
related={2:[aasld,easl],4:[('ASCO guidance on hepatitis B screening and management before systemic therapy',32716741),aasld],5:[asco,aasld],
8:[('Xu et al. · Downstaging before liver transplantation',39808828),('OPTN review guidance for transplant oncology',nlrb)],11:[aasld,policy],
12:[lirads,aasld],13:[lirads,aasld],14:[lirads],15:[lirads],16:[aasld,('MRI surveillance · systematic review',34574006)],17:[aasld,easl,astro],
23:[('NRG/RTOG 1112 trial',39699905)],24:[astro],25:[lirads,astro],28:[aasld,asco],29:[asco,aasld],30:[('LEAP-012 trial',39798578),('EMERALD-1 trial',39798579)],33:[aasld,lirads],34:[policy],38:[policy,('OPTN review guidance',nlrb),('NCCN guideline directory · sign-in may be required',nccn)]}
cross={2:[3],3:[5,6],6:[11],7:[11],8:[11],9:[15],10:[5],14:[17],15:[17],17:[3,4],18:[8],19:[3],20:[4],21:[12],22:[10],23:[10],24:[10],25:[17],30:[13],32:[2],34:[18],35:[2,18],36:[18,20],37:[2,18],38:[19]}
local={32,35,36,37}
def prepare_reading(doc):
 doc['sets']=revise(doc['sets'])
 scope=doc['sets'].get('roadmap',{});prefix=scope.get('page','')
 prompts={r['id']:r for r in scope.get('questions',[])}
 def register(label,link):
  if isinstance(link,int):link=f'https://pubmed.ncbi.nlm.nih.gov/{link}/'
  for k,v in doc['sources'].items():
   if link in v.get('links',{}).values():return k
  k='reading-'+str(len(doc['sources'])+1)
  doc['sources'][k]=dict(short=label,title=label,kind='Reference',links={'url':link})
  return k
 for group in doc['sets'].values():
  for q in group.get('questions',[])+group.get('shared',[])+group.get('ratify',[]):
   rt=int(q['id'].split('-')[-1]) if q.get('specialty') else 0
   if rt:
    q['specialty']=q['specialty'].replace('Programme operations','Program operations')
    q['where']=[dict(label={'HCC-D2':'Case submission and registry requirements','HCC-D18':'Quality measures and deadlines','HCC-D19':'Policy updates and accountability'}.get(k,prompts[k]['question']),url=prefix+'#question-'+k) for n in cross.get(rt,[]) for k in ['HCC-D'+str(n)]]
   entries=q.get('positions',[])+q.get('studies',[])
   extra=list(related.get(rt,[]))
   for row in entries:
    label=row['source']
    if label in named and not any(v.startswith('https://') for v in doc['sources'].get(row.get('key'),{}).get('links',{}).values() if isinstance(v,str)):
     row['key']=register(label,named[label])
    if label=='Pre-LT cohorts (Moeckli cohort, VITALITY)':
     row['source']='Moeckli et al. · Checkpoint inhibitors before transplant'
     row['additional']=[dict(source='VITALITY cohort',key=register('VITALITY',39255928))]
    if label.startswith('Bridging comparative series'):
     row['source']='Sapisochin et al. · SBRT, TACE and RFA as bridges to transplant'
     row['key']=register(row['source'],28257902)
     row['kind']='Single-center observational study. Treatment groups differed at baseline.'
     row['says']='Complete tumor necrosis on explant occurred in 13.3% after SBRT, 24.3% after TACE and 49.2% after RFA. Liver function worsened in 38.9%, 19.4% and 13.0%, respectively. Waitlist dropout was similar. The team reserved SBRT for patients unsuitable for the other treatments, so these comparisons cannot establish superiority.'
     extra.extend([('Review of explant responses','https://pmc.ncbi.nlm.nih.gov/articles/PMC7897771/'),('Review of liver function after bridging therapy','https://pmc.ncbi.nlm.nih.gov/articles/PMC9496682/')])
    if label.startswith('NCCN') and label in named:row['kind']='NCCN guideline directory · Sign-in may be required to view the cited edition.'
    if label.startswith(('UTHealth','MH CRLM','Local Mixed','Local cHCC')):
     row['kind']='Internal document. The related roadmap section is linked above. The original document requires institutional access.'
     if not q.get('where'):q['where']=[dict(label='Roadmap evidence library',url=prefix+'#evidence')]
   if extra:q['further_reading']=[dict(source=s,key=register(s,l))for s,l in extra]
   if not entries and not extra and prefix:
    if rt in local or not q.get('where'):q.setdefault('where',[]).insert(0,dict(label='Program operations and quality measures',url=prefix+'#ops'))
    q['local_basis']='The team must agree on this local workflow. The linked roadmap sections describe the proposed responsibilities.' if rt in local else 'The team must agree on this local policy. The linked roadmap section gives the clinical or operational context.'
   if rt and extra and not entries:q['local_basis']='These sources inform the discussion. The specialty team must still agree on the local proposal.'

 sequence=json.loads(Path(__file__).with_name('question_sequence.json').read_text())[doc['key']]
 seen=[]
 for group in doc['sets'].values():
  for q in group.get('questions',[])+group.get('shared',[])+group.get('ratify',[]):
   q['number']=sequence[q['id']]
   q['total']=len(sequence)
   seen.append(q['number'])
 assert sorted(seen)==list(range(1,len(sequence)+1))
