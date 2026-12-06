import assert from 'node:assert/strict';
import {parsePage,loadBundledIndex,bundledCoverage,lookup} from './alexandrinus.mjs';
const data={page:'n22',_meta:{report:{manuscript:'alexandrinus',page:'n22',imageSize:[4096,6144]}},verses:{'Genesis|1|1':{c:.9,z:[[10,20,30,4]]}}};
const p=parsePage(data);assert.equal(p.id,'n22');assert.deepEqual(p.entries.get('genesis|1|1').regions,[{x:.1,y:.2,w:.3,h:.04}]);
assert.throws(()=>parsePage({...data,page:'wrong'}));
assert.throws(()=>parsePage({...data,verses:{'Genesis|1|1':{z:[[99,0,30,1]]}}}));
import bundledIndex from './alexandrinus-index.mjs';
const bundled=loadBundledIndex(bundledIndex);
assert.ok(bundledCoverage.pages>=1);
assert.ok(bundledCoverage.verses>=5);
const seed=bundled.get('n22');
assert.ok(seed);
assert.equal(seed.entries.get('genesis|1|1').url,'https://archive.org/download/codex-alexandrinus/page/n22.jpg');
assert.deepEqual(seed.entries.get('genesis|1|1').regions[0],{x:15.991/100,y:21.37/100,w:28.296/100,h:2.523/100});
assert.ok(seed.entries.get('genesis|1|2'));
assert.ok(seed.entries.get('genesis|1|7'));
assert.ok(seed.entries.get('genesis|1|9'));
assert.ok(seed.entries.get('genesis|1|13'));
assert.equal(seed.entries.has('genesis|1|3'),false);
assert.throws(()=>loadBundledIndex([bundledIndex[0],bundledIndex[0]]));
assert.equal(lookup({book:'Genesis',chapter:1,verse:1}).status,'ok');
assert.equal(lookup({book:'Genesis',chapter:1,verse:9999}).status,'unavailable');
assert.equal(lookup({book:'Daniel',chapter:1,verse:1,oldGreek:true}).status,'unavailable');
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const reader=readFileSync(new URL('../reader.mjs',import.meta.url),'utf8');
for(const id of ['alexandrinus-import','alexandrinus-files','alexandrinus-status']){
 assert.ok(!html.includes(id));
 assert.ok(!reader.includes(id));
}
assert.ok(!reader.includes('initAlexandrinusImport'));
assert.ok(html.includes('id="show-alexandrinus"'));
assert.ok(html.includes('id="show-leningrad"'));
console.log('Alexandrinus bundled-index, lookup and reader controls checks passed');

// Regression: a one-word fragment must not expand to full column width.
import {page,cropLayout} from './engine.mjs';
const fragmented=page('test','https://example.invalid/page.jpg',4000,6000,[{x:.7,y:.1,w:.06,h:.025},{x:.1,y:.2,w:.3,h:.025}]);
const layout=cropLayout(fragmented);
assert.equal(layout.length,2);
assert.ok(layout[0].ratio < .25);
assert.equal(layout[1].ratio,1);
assert.ok(Math.abs(layout[0].ratio/layout[0].box.w-layout[1].ratio/layout[1].box.w)<1e-10);
const single=cropLayout(page('test','https://example.invalid/page.jpg',4000,6000,[{x:.7,y:.1,w:.06,h:.025}]));
assert.ok(single[0].ratio < .35);
assert.equal(single[0].maxWidth,160);
const wide=cropLayout(page('test','https://example.invalid/page.jpg',4000,6000,[{x:.1,y:.1,w:.6,h:.025}]));
assert.equal(wide[0].ratio,1);
console.log('Manuscript proportional crop scaling checks passed');

// A narrow manuscript column (as in the Leningrad Leviticus example)
// should still use the entire reader width, with a common crop scale.
const narrowColumn=cropLayout(page('test','https://example.invalid/page.jpg',4000,6000,[{x:.7,y:.1,w:.04,h:.025},{x:.1,y:.2,w:.17,h:.10}]));
assert.equal(narrowColumn.length,2);
assert.equal(narrowColumn[1].ratio,1);
assert.equal(narrowColumn[1].maxWidth,null);
assert.ok(narrowColumn[0].ratio<.3);
assert.ok(Math.abs(narrowColumn[0].ratio/narrowColumn[0].box.w-narrowColumn[1].ratio/narrowColumn[1].box.w)<1e-10);
const substantial=cropLayout(page('test','https://example.invalid/page.jpg',4000,6000,[{x:.1,y:.2,w:.24,h:.08}]));
assert.equal(substantial[0].ratio,1);
assert.equal(substantial[0].maxWidth,null);
const viewer=readFileSync(new URL('./viewer.mjs',import.meta.url),'utf8');
assert.ok(!viewer.includes('420*ratio'));
assert.ok(!html.includes('width:min(100%,420px)'));
console.log('Full-column manuscript scaling checks passed');

// Real pinned Leningrad IIIF source from the Leviticus 3:2 screenshot.
import {iiifCropUrl} from './engine.mjs';
const ia='https://iiif.archive.org/image/iiif/3/Leningrad_Codex_Color_Images%2FLeningrad_Codex_Color_jp2.zip%2FLeningrad_Codex_Color_jp2%2FLeningrad_Codex_Color_0113.jp2';
const lev=page('surf-057B',ia+'/full/max/0/default.jpg',4383,5247,[{x:.1,y:.2,w:.2,h:.1}]);
assert.equal(iiifCropUrl(lev,{x:.1,y:.2,w:.2,h:.1},500),ia+'/438,1049,877,526/500,/0/default.jpg');
assert.equal(iiifCropUrl(lev,{x:.1,y:.2,w:.2,h:.1},1100),ia+'/438,1049,877,526/877,/0/default.jpg');
assert.equal(iiifCropUrl(seed.entries.get('genesis|1|1'),{x:.1,y:.2,w:.2,h:.1},500),null);
assert.equal(iiifCropUrl({...lev,url:'https://example.invalid/full/max/0/default.jpg'},{x:.1,y:.2,w:.2,h:.1},500),null);
console.log('Manuscript IIIF crop URL checks passed');
