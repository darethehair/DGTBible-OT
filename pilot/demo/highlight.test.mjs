import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { highlight } from "./highlight.mjs";

const { verses: [mt, lxx] } = JSON.parse(readFileSync(process.argv[2], "utf8"));
function check(verse, selected, expected) {
    const qualify = suffix => `${verse.id}/${suffix}`;
    assert.deepEqual(highlight(verse, qualify(selected)), new Set(expected.map(qualify)));
}
check(mt, "src/01TSc/1", ["src/01TSc/1", "transliteration/6", "literal/5", "direct/6"]);
check(mt, "direct/6", ["src/01TSc/1", "transliteration/6", "literal/5", "direct/6"]);
check(mt, "direct/7", ["src/01TSc/2", "transliteration/7", "literal/6", "direct/7"]);
check(mt, "src/01k5P/1", ["src/01k5P/1", "transliteration/8", "literal/7", "direct/8"]);
check(mt, "src/01k5P/2", ["src/01k5P/2", "transliteration/9"]);
check(mt, "direct/2", ["direct/2"]);
check(lxx, "literal/4", ["src/4/1", "transliteration/4", "literal/4"]);
check(lxx, "direct/6", ["src/6/1", "transliteration/6", "literal/6", "direct/6"]);

for (const verse of [mt, lxx]) {
    for (const [text, tokens] of [
        [verse.source_text, verse.source_tokens.flatMap(word =>
            [word, ...word.components])],
        ...Object.values(verse.layers).map(layer => [layer.text, layer.tokens]),
    ]) {
        for (const { start, end, surface } of tokens) {
            assert.equal(Array.from(text).slice(start, end).join(""), surface);
        }
    }
}
console.log("Eight exact highlight sets and all verse spans passed.");
