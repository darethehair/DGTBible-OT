import assert from 'node:assert/strict';
import {parsePage} from './alexandrinus.mjs';
const data={page:'n22',_meta:{report:{manuscript:'alexandrinus',page:'n22',imageSize:[4096,6144]}},verses:{'Genesis|1|1':{c:.9,z:[[10,20,30,4]]}}};
const p=parsePage(data);assert.equal(p.id,'n22');assert.deepEqual(p.entries.get('genesis|1|1').regions,[{x:.1,y:.2,w:.3,h:.04}]);
assert.throws(()=>parsePage({...data,page:'wrong'}));
assert.throws(()=>parsePage({...data,verses:{'Genesis|1|1':{z:[[99,0,30,1]]}}}));
console.log('Alexandrinus coordinate import checks passed');
