import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import vm from "node:vm";
import { loadScripture } from "./corpus.mjs";

const base = "https://fixture.example/reader/";
const part = (kind, n) => `${kind}-${n.repeat(64)}.json.gz`;
const a = part("verses","a"), b = part("verses","b"), c = part("correspondence","c");
const index = { format: 1, metadata: { language_fixture: { id:"fixture" } },
    parts: { verses:[{file:a,count:1},{file:b,count:1}], correspondence:[{file:c,count:1}] } };
const payloads = new Map([[a,[{id:"first",text:"עִבְרִית"}]],[b,[{id:"second",text:"Ἑλληνική"}]],[c,[{mapping_id:"one"}]]]);
const paths = ["corpus/index.json", ...[c,a,b].map(file => "corpus/" + file)];
const responses = new Map([[base + paths[0], JSON.stringify(index)]]);
for (const [key, value] of payloads) responses.set(base + "corpus/" + key, gzipSync(JSON.stringify(value)));
const from = (entries, url) => entries.has(String(url)) ? new Response(entries.get(String(url))) : new Response(null,{status:404});
const good = await loadScripture(base, url => from(responses,url));
assert.deepEqual(good.verses, [...payloads.get(a),...payloads.get(b)]);
assert.deepEqual(good.correspondence, payloads.get(c));
assert.equal(good.language_fixture.id,"fixture");
const broken = new Map(responses);
broken.delete(base + "corpus/" + b);
await assert.rejects(loadScripture(base, url => from(broken,url)), /Scripture data unavailable/);
const badIndex=structuredClone(index);
badIndex.parts.verses[1].file=a;
broken.set(base + paths[0],JSON.stringify(badIndex));
await assert.rejects(loadScripture(base, url => from(broken,url)), /Invalid Scripture data part/);

const events = new Map(), cached = new Map(), names = new Set(["dgt-ot-core-previous"]);
let unavailable = false;
const caches = {
    async open(key){names.add(key);return {
        async addAll(requests){
            assert.ok(requests.every(req=>req.cache==="reload"));
            if(unavailable) throw Error("network unavailable");
            for (const req of requests) cached.set(req.url, responses.get(req.url) ?? "static shell");
        },
        async match(url){return cached.has(url) ? new Response(cached.get(url)) : undefined}
    }},
    async keys(){return [...names]},
    async delete(key){names.delete(key)}
};
const worker = readFileSync(new URL("./sw.js", import.meta.url),"utf8")
    .replace("__DGT_DEPLOYMENT__","fixture")
    .replace("/* DGT_CORPUS_FILES */[]",JSON.stringify(paths));
let claimed = false;
vm.runInNewContext(worker,{
    URL, Request, caches,
    fetch(){throw Error("offline test must not use the network")},
    self:{registration:{scope:base},location:{origin:"https://fixture.example"},clients:{async claim(){claimed=true}},
        addEventListener(name,fn){events.set(name,fn)}}
});
const run = name => new Promise((resolve,reject) => events.get(name)({waitUntil(p){p.then(resolve,reject)}}));
unavailable = true;
await assert.rejects(run("install"),/network unavailable/);
assert.deepEqual([...names],["dgt-ot-core-previous"]);
unavailable = false;
await run("install");
await run("activate");
assert.ok(claimed);
assert.deepEqual([...names],["dgt-ot-core-fixture"]);
const offline = async url => {
    let response;
    events.get("fetch")({request:new Request(url),respondWith(p){response=p}});
    assert.ok(response,"worker must cover every corpus URL offline");
    return response;
};
assert.deepEqual(await loadScripture(base,offline),good);
console.log("Corpus decompression, record order, failure handling and offline cache passed.");
