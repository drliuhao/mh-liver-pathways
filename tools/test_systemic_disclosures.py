"""Protect clinical text, metadata and links during the presentation-only change."""
from pathlib import Path
from collections import Counter
from urllib.parse import urlsplit
import json
import subprocess
from lxml import html

ROOT = Path(__file__).resolve().parents[1]
BASELINE = '33746b0'
direct_links = json.loads((ROOT / 'tools/systemic_link_targets.json').read_text())
def canonical_links(text):
    for old_url, new_url in direct_links.items(): text = text.replace(old_url, new_url)
    return text
from revision_text import apply_text, systemic_pdf_status, mark_library
base = lambda file: canonical_links(subprocess.check_output(['git', 'show', f'{BASELINE}:systemic/{file}'], cwd=ROOT).decode().replace('Full-text update: ', ''))
# Recorded clinical revisions (tools/clinical_revisions/) are the only permitted change: replayed on the baseline.
pdf_now = systemic_pdf_status(json.loads(base('references.json')), json.loads((ROOT / 'systemic/references.json').read_text()))
old = html.fromstring(mark_library(canonical_links(subprocess.check_output(['git', 'show', f'{BASELINE}:systemic/index.html'], cwd=ROOT).decode()), pdf_now))
new = html.fromstring((ROOT / 'systemic/index.html').read_text())
matrix = json.loads((ROOT / 'systemic/matrix.json').read_text())
refs = json.loads((ROOT / 'systemic/references.json').read_text())
norm = lambda s: ' '.join(s.replace('Full-text update: ', '').split())

# Explicitly approved December 3 additions; existing external links remain protected.
ADDED_CARDS = {'hcc-conversion-resection', 'hcc-perioperative-triple'}
ADDED_PMIDS = ['42624156','41820518','37730273','43025725']
def added_links():
    out=[]
    for c in matrix['cards']:
        if c['id'] not in ADDED_CARDS: continue
        for pm in c['refs']:
            r=refs[pm];out += [r['pubmed'],'https://doi.org/'+r['doi'],r['tmc']]
        out += [u for _,u in c['links']]
    for pm in ADDED_PMIDS:
        r=refs[pm];out += [r['pubmed'],'https://doi.org/'+r['doi'],r['tmc']]
    out += ['https://pubmed.ncbi.nlm.nih.gov/43025725/']
    return out


for file in ['matrix.json', 'references.json', 'publication-manifest.json']:
    assert (ROOT / 'systemic' / file).read_text() == apply_text(f'systemic/{file}', base(file)), file
assert new.get('data-systemic-ui') == 'disclosures'
assert len(new.xpath('//article[@class="regimen-card"]')) == 51
assert len(new.xpath('//article[@class="library-entry"]')) == 100
assert len(new.xpath('//*[@class="matrix-panel"]')) == 4
assert not new.xpath('//details[@open]'), 'All explanatory disclosures start closed'
ids = [e.get('id') for e in new.xpath('//*[@id]')]
assert len(ids) == len(set(ids)), 'Duplicate IDs'
for card in matrix['cards']:
    node = new.get_element_by_id(card['id'])
    assert node.get('data-tumors').split() == card['tumors']
    assert node.get('data-setting') == card['setting']
    for key in ['title', 'position', 'who', 'evidence', 'limits', 'transplant']:
        assert norm(card[key]) in norm(node.text_content()), (card['id'], key)
    if card['id'] in ADDED_CARDS:
        expected=[]
        for pm in card['refs']:
            r=refs[pm];expected += [r['pubmed'],'https://doi.org/'+r['doi'],r['tmc']]
        expected += [u for _,u in card['links']]
        assert expected == [u for u in node.xpath('.//a/@href') if not u.startswith('#sources-')]
        continue
    before = old.get_element_by_id(card['id'])
    expected_links = before.xpath('.//a/@href') + ([u for _, u in card['links']] if card['id'] in ('crlm-conversion', 'hcc-tki', 'hcc-tace-combination', 'btc-adjuvant') else [])
    assert expected_links == [u for u in node.xpath('.//a/@href') if not u.startswith('#sources-')]
    # Clinical revisions are now intentional. The canonical matrix above must
    # equal the pinned data plus recorded revisions, and all six of its fields
    # must appear here. Comparing old paragraphs would require restoring errors.
for before, after in zip(old.xpath('//article[@class="library-entry"]'), new.xpath('//article[@class="library-entry"]')):
    assert before.get('data-pdf') == after.get('data-pdf')
    pm=next(u.rstrip('/').split('/')[-1] for u in after.xpath('.//a/@href') if 'pubmed.ncbi.nlm.nih.gov/' in u)
    assert sorted(after.get('data-tumors').split()) == sorted(refs[pm]['diseases'])
    assert refs[pm]['title'].rstrip('.') in after.text_content()
    assert before.xpath('.//a/@href') == after.xpath('.//a/@href')
for section_id in ['molecular', 'supportive', 'guidelines']:
    before, after = old.get_element_by_id(section_id), new.get_element_by_id(section_id)
    assert norm(before.text_content()) == norm(after.text_content()), section_id
    assert before.xpath('.//a/@href') == after.xpath('.//a/@href')
for before, after, row in zip(old.xpath('//table[@class="safety-table"]/tbody/tr'), new.xpath('//details[@class="safety-disclosure"]'), matrix['safety']):
    for text in row[:3]:
        assert norm(text) in norm(after.text_content()), text
    assert before.xpath('.//a/@href') + (['https://pubmed.ncbi.nlm.nih.gov/43025725/'] if row[0]=='Checkpoint inhibitors' else []) == after.xpath('.//a/@href')
before_links = Counter(u for u in old.xpath('//a/@href') if not u.startswith('#'))
after_links = Counter(u for u in new.xpath('//a/@href') if not u.startswith('#'))
before_links.update(u for card in matrix['cards'] if card['id'] in ('crlm-conversion', 'hcc-tki', 'hcc-tace-combination', 'btc-adjuvant') for _, u in card['links'])
before_links.update(added_links())
assert before_links == after_links, 'Source/destination links changed beyond the recorded CAIRO5, HCC bridging and TACE-combination outcome sources'
for u in new.xpath('//a/@href'):
    if u.startswith('#'):
        assert u[1:] in ids, u
assert len(new.xpath('//div[@class="matrix-option"]')) == len(old.xpath('//table[@class="therapy-matrix"]//td/p')) + 2
assert new.xpath('//button[@data-view="options"]/@aria-selected') == ['true']
assert new.xpath('//button[@data-filter="hcc"]/@aria-pressed') == ['true']
print('PASS: 51 regimen records and safety rows match revision-guarded canonical data; 100 reference identities/tags, source links, native disclosures and four views valid.')
