import {page,result} from './engine.mjs';
import {mountViewer} from './viewer.mjs';
import bundledIndex from './alexandrinus-index.mjs';

const sources=new Map(), active=new Map();
const credits={name:'Codex Alexandrinus',credits:[
 ['British Library · Codex Alexandrinus','https://searcharchives.bl.uk/catalog/040-001614686'],
 ['Public-domain British Museum facsimile · Internet Archive','https://archive.org/details/codex-alexandrinus'],
 ['Masoretica HTR · Idan Dershowitz','https://www.masoretica.org/']
]};
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
export function parsePage(data, coordinateMethod='Experimental HTR zones (local file)'){
 const report=data?._meta?.report;
 const id=data?.page;
 if(report?.manuscript!=='alexandrinus'||report.page!==id||!/^n\d+$/.test(id)||!Array.isArray(report.imageSize)||report.imageSize.length!==2||!data.verses)throw Error('Not an Alexandrinus HTR page');
 const [w,h]=report.imageSize;
 const url='https://archive.org/download/codex-alexandrinus/page/'+id+'.jpg';
 const entries=new Map();
 for(const [key,entry] of Object.entries(data.verses)){
  const m=key.match(/^(.+)\|(\d+)\|(\d+)$/);
  if(!m||!Array.isArray(entry?.z)||!entry.z.length)continue;
  const regions=entry.z.map(z=>{
   if(!Array.isArray(z)||z.length!==4||!z.every(Number.isFinite))throw Error('Invalid verse rectangle');
   const [x,y,w,h]=z.map(n=>n/100);return {x,y,w,h};
  });
  entries.set(norm(m[1])+'|'+Number(m[2])+'|'+Number(m[3]),page(id,url,w,h,regions,{coordinateMethod,confidence:entry.c}));
 }
 return {id,entries};
}
export function loadBundledIndex(index){
 const pages=new Map();
 for(const item of index){
  const p=parsePage({page:item.page,_meta:{report:{manuscript:'alexandrinus',page:item.page,imageSize:item.imageSize}},verses:item.verses},'Masoretica HTR zones (bundled index)');
  if(pages.has(p.id))throw Error('Duplicate Alexandrinus page '+p.id);
  pages.set(p.id,p);
 }
 return pages;
}
const bundled=loadBundledIndex(bundledIndex);
for(const [id,p] of bundled)sources.set(id,p);
export const bundledCoverage={pages:bundled.size,verses:new Set([...bundled.values()].flatMap(p=>[...p.entries.keys()])).size};
function makeLink(label,url){const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function lookup(ref){
 if(ref.oldGreek)return result([]);
 const key=norm(ref.book)+'|'+ref.chapter+'|'+ref.verse;
 return result([...sources.values()].map(s=>s.entries.get(key)).filter(Boolean).sort((a,b)=>Number(a.id.slice(1))-Number(b.id.slice(1))));
}
function draw(state){
 const {root,ref,viewer}=state;
 viewer.clear();
 const head=document.createElement('div');head.className='ms-note';
 if(ref.oldGreek){
  head.textContent='Alexandrinus preserves a different Greek Daniel tradition (Theodotion); it is not a direct manuscript witness to our Old Greek text. ';
  head.append(makeLink('Browse Codex Alexandrinus','https://www.masoretica.org/?manuscript=alexandrinus'));
  root.append(head);return;
 }
 const r=lookup(ref);
 if(r.status==='ok')viewer.show(r);
 else {head.textContent='No indexed verse coordinates available for this passage. ';root.append(head);}
 const link=document.createElement('small');link.className='ms-note';
 const q=new URLSearchParams({book:ref.book,chapter:String(ref.chapter),verse:String(ref.verse),manuscript:'alexandrinus'});
 link.append(makeLink('Look up '+ref.book+' '+ref.chapter+':'+ref.verse+' in Masoretica','https://www.masoretica.org/?'+q),' (external reference numbering may differ).');
 root.append(link);
}
export function syncAlexandrinus(sections,enabled,refFor){
 const desired=new Set(enabled?sections:[]);
 for(const [section,state] of active)if(!desired.has(section)){state.viewer.clear();state.root.remove();active.delete(section)}
 for(const section of desired){
  if(active.has(section))continue;
  const ref=refFor(section);if(!ref)continue;
  const root=document.createElement('div');root.className='ms-panel';root.dir='ltr';root.setAttribute('aria-label','Codex Alexandrinus manuscript');
  section.append(root);
  const state={root,ref,viewer:mountViewer(root,credits)};active.set(section,state);draw(state);
 }
}
export function initAlexandrinusImport(input,status){
 const coverage='Bundled HTR index: '+bundledCoverage.verses+' verse(s) across '+bundledCoverage.pages+' page(s). Coverage is incomplete.';
 status.textContent=coverage;
 input.addEventListener('change',async()=>{
  let count=0,failed=0;
  for(const file of input.files){
   try{const p=parsePage(JSON.parse(await file.text()));sources.set(p.id,p);count++}catch{failed++}
  }
  status.textContent=coverage+' '+count+' additional page file(s) loaded for this session.'+(failed?' '+failed+' invalid file(s).':'');
  input.value='';
  for(const state of active.values())draw(state);
 });
}
