"""Independent feasibility test of Internet Archive OCR against pinned Greek text.
No Masoretica requests, page mappings, HTR anchors or production index writes.
"""
import argparse, collections, gzip, hashlib, json, re, unicodedata, xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import quote
import requests
import edlib

ITEM='codex-alexandrinus'
ROOT='https://archive.org'
SAMPLE={22,88,149,150,151,152,153,154,155,156}
GREEK=set('ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ')
CONFUSIONS=str.maketrans('ABCEHIKMNOPTYXZ','ΑΒϹΕΗΙΚΜΝΟΡΤΥΧΖ')
def norm(s,ocr=False):
    s=unicodedata.normalize('NFD',s.upper()).replace('Ϲ','Σ').replace('ϲ','Σ')
    if ocr:s=s.translate(CONFUSIONS).replace('Ϲ','Σ')
    return ''.join(c for c in s if c in GREEK)
def local(e):return e.tag.split('}')[-1]
def acquire(out):
    session=requests.Session()
    session.headers['User-Agent']='DGTBible-OT independent OCR alignment feasibility research'
    meta=session.get(f'{ROOT}/metadata/{ITEM}',timeout=40);meta.raise_for_status()
    files=meta.json()['files']
    candidates=[f for f in files if f['name'].endswith('_djvu.xml')]
    print('OCR INVENTORY',json.dumps([{k:f.get(k) for k in ('name','size','format','sha1')} for f in files if any(s in f['name'] for s in ('djvu','hocr','chocr','scandata'))]),flush=True)
    if len(candidates)!=1:raise ValueError('Expected a unique positional DjVu XML file')
    f=candidates[0]
    if int(f.get('size',0))>150_000_000:raise ValueError('XML exceeds pilot download limit')
    path=out/'archive-ocr.xml'
    sha=hashlib.sha1()
    with session.get(f'{ROOT}/download/{ITEM}/'+quote(f['name'],safe=''),stream=True,timeout=(20,100)) as response:
        response.raise_for_status()
        size=0
        with path.open('wb') as w:
            for chunk in response.iter_content(1048576):
                size+=len(chunk)
                if size>150_000_000:raise ValueError('Download limit exceeded')
                sha.update(chunk);w.write(chunk)
    if f.get('sha1') and sha.hexdigest()!=f['sha1']:raise ValueError('Source hash mismatch')
    print('OCR SOURCE',json.dumps({'name':f['name'],'size':size,'sha1':sha.hexdigest()}),flush=True)
    return path
def page_lines(obj):
    W,H=int(obj.attrib['width']),int(obj.attrib['height'])
    rows=[]
    for line in obj.iter():
        if local(line)!='LINE':continue
        words=[]
        for w in line.iter():
            if local(w)!='WORD' or not w.get('coords'):continue
            text=norm(''.join(w.itertext()),True)
            if not text:continue
            a=[int(x) for x in w.get('coords').split(',')[:4]]
            if len(a)!=4:continue
            x,y,X,Y=min(a[0],a[2])/W,min(a[1],a[3])/H,max(a[0],a[2])/W,max(a[1],a[3])/H
            if not (0<=x<X<=1 and 0<=y<Y<=1):continue
            words.append((x,y,X,Y,text))
        # Split OCR rows spanning both columns at the gutter.
        for col in (0,1):
            w=[b for b in words if ((b[0]+b[2])/2>=.5)==bool(col)]
            if not w:continue
            w.sort()
            box=[min(b[0] for b in w),min(b[1] for b in w),max(b[2] for b in w),max(b[3] for b in w)]
            s=''.join(b[4] for b in w)
            if len(s)>=8:rows.append({'column':col,'box':box,'text':s})
    return sorted(rows,key=lambda l:(l['column'],(l['box'][1]+l['box'][3])/2)),[W,H]
def reference(corpus):
    books=collections.defaultdict(list)
    for v in json.loads(corpus.read_text())['verses']:
        if not any(t.get('language')=='grc' for t in v.get('source_tokens',[])):continue
        if '/swete-old-greek/' in v.get('id',''):continue
        m=re.fullmatch(r'(.+?) (\d+):(\d+)',v.get('native_reference',''))
        if not m:continue
        text=norm(v.get('source_text') or ''.join(t['surface'] for t in v['source_tokens']))
        if text:books[m[1]].append((int(m[2]),int(m[3]),text))
    out={}
    for book,vs in books.items():
        vs.sort()
        text='';refs=[]
        for c,v,s in vs:
            start=len(text);text+=s;refs.append((start,len(text),f'{book} {c}:{v}'))
        out[book]=(text,refs)
    return out
def seeds(books,k=7):
    index=collections.defaultdict(list)
    for book,(text,refs) in books.items():
        for i in range(len(text)-k+1):
            g=text[i:i+k]
            if len(index[g])<21:index[g].append((book,i))
    return index
def candidates(q,index,k=7):
    votes=collections.Counter()
    for i in range(len(q)-k+1):
        hits=index.get(q[i:i+k],())
        if len(hits)>20:continue
        for b,p in hits:votes[b,round((p-i)/160)]+=1
    return votes.most_common(10)
def align(q,books,index):
    if len(q)<35:return None
    scored=[]
    for (book,bucket),votes in candidates(q,index):
        if votes<2:continue
        text,refs=books[book]
        low=max(0,bucket*160-350);high=min(len(text),bucket*160+len(q)+350)
        if high<=low:continue
        a=edlib.align(q,text[low:high],mode='HW',task='locations',k=round(len(q)*.55))
        if a['editDistance']<0:continue
        if not a['locations']:continue
        start,end=a['locations'][0]
        if start is None:continue
        scored.append({'book':book,'start':low+start,'end':low+end+1,'identity':1-a['editDistance']/len(q),'seeds':votes})
    if not scored:return None
    scored.sort(key=lambda x:(x['identity'],x['seeds']),reverse=True)
    best=scored[0]
    distinct=[a for a in scored[1:] if a['book']!=best['book'] or abs(a['start']-best['start'])>len(q)*.7]
    best['margin']=best['identity']-(distinct[0]['identity'] if distinct else 0)
    best['references']=[r for a,b,r in books[best['book']][1] if b>best['start'] and a<best['end']]
    return best
def main():
    p=argparse.ArgumentParser();p.add_argument('corpus',type=Path);p.add_argument('out',type=Path);a=p.parse_args()
    a.out.mkdir(parents=True,exist_ok=True)
    xml=acquire(a.out)
    books=reference(a.corpus);index=seeds(books)
    print('REFERENCE',json.dumps({b:{'letters':len(t),'verses':len(r)} for b,(t,r) in books.items()}),flush=True)
    report=[];n=0
    for event,obj in ET.iterparse(xml,events=('end',)):
        if local(obj)!='OBJECT':continue
        leaf=n;n+=1
        if leaf not in SAMPLE:obj.clear();continue
        rows,size=page_lines(obj)
        blocks=[]
        # Independently match overlapping blocks of four OCR lines per column
        # across all available Greek books, not a predetermined passage range.
        for col in (0,1):
            lines=[l for l in rows if l['column']==col]
            for i in range(0,len(lines),3):
                group=lines[i:i+4];q=''.join(l['text'] for l in group)
                match=align(q,books,index)
                if match:
                    match.update({'column':col,'rows':len(group),'ocrLetters':len(q),
                        'box':[min(l['box'][0] for l in group),min(l['box'][1] for l in group),max(l['box'][2] for l in group),max(l['box'][3] for l in group)]})
                    match['candidate']=match['identity']>=.65 and match['seeds']>=4 and match['margin']>=.08
                    blocks.append(match)
        # Diagnostic only: never publish solely from these candidate thresholds.
        accepted=[b for b in blocks if b['candidate']]
        rec={'leaf':leaf,'imageSize':size,'ocrLines':len(rows),'ocrLetters':sum(len(l['text']) for l in rows),'matchedBlocks':len(blocks),'candidateBlocks':len(accepted),'candidateReferences':sorted({r for b in accepted for r in b['references']}),'blocks':blocks}
        report.append(rec)
        print('PAGE RESULT',json.dumps({k:v for k,v in rec.items() if k!='blocks'}),flush=True)
        if leaf==152:print('TARGET CANDIDATES',json.dumps(accepted),flush=True)
        obj.clear()
        if leaf>=max(SAMPLE):break
    (a.out/'report.json').write_text(json.dumps(report,indent=2))
    xml.unlink() # No redistribution of the raw OCR corpus.
    print('PILOT SUMMARY',json.dumps({'samplePages':len(report),'candidatePages':sum(r['candidateBlocks']>0 for r in report),'candidateBlocks':sum(r['candidateBlocks'] for r in report),'targetFound':any(r['leaf']==152 and any(re.search(r'12:8$',s) for s in r['candidateReferences']) for r in report)}),flush=True)
    if len(report)!=len(SAMPLE):raise SystemExit('Incomplete OCR page sample')
if __name__=='__main__':main()
