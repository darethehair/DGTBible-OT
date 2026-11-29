import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { highlight } from "./highlight.mjs";

const { verses } = JSON.parse(readFileSync(process.argv[2], "utf8"));
const [mt, lxx] = verses;
function check(verse, selected, expected) {
    const qualify = suffix => `${verse.id}/${suffix}`;
    assert.deepEqual(highlight(verse, qualify(selected)), new Set(expected.map(qualify)));
}
check(mt, "src/01TSc/1", ["src/01TSc/1", "transliteration/6", "literal/5", "direct/6"]);
check(mt, "direct/6", ["src/01TSc/1", "transliteration/6", "literal/5", "direct/6"]);
check(mt, "direct/7", ["src/01TSc/2", "transliteration/7", "literal/6", "direct/7"]);
check(mt, "src/01k5P/1", ["src/01k5P/1", "transliteration/8", "literal/7", "direct/8"]);
check(mt, "src/01k5P/2", ["src/01k5P/2", "transliteration/9"]);
check(mt, "direct/2", []);
check(lxx, "literal/4", ["src/4/1", "transliteration/4", "literal/4"]);
check(lxx, "direct/6", ["src/6/1", "transliteration/6", "literal/6", "direct/6"]);

if (verses.length > 2) {
    const [, , mt2, , mt3, lxx3] = verses;
    const lay = mt2.layers.direct.tokens.find(token => token.surface === "lay");
    assert.deepEqual(highlight(mt2, lay.id), new Set());
    check(mt2, "src/01qNN/1", ["src/01qNN/1", "transliteration/10", "literal/10", "direct/11"]);
    check(mt3, "src/01W26/1", ["src/01W26/1", "transliteration/5", "literal/7", "direct/9"]);
    check(lxx3, "src/6/1", ["src/6/1", "transliteration/6", "literal/9", "direct/7"]);
    check(lxx3, "direct/6", [
        "src/5/1", "transliteration/5", "literal/5", "literal/6", "literal/7", "literal/8",
        "direct/6", "direct/8", "direct/9", "direct/10",
    ]);
    assert.ok(mt2.source_text.includes("עַל־פְּנֵ֣י"));
}
if (verses.length >= 20) {
    const [, , , , , , mt4, , , , , , , , mt8, lxx8, , lxx9] = verses;
    const direct = (verse, word) => verse.layers.direct.tokens.filter(token => token.surface === word);
    const [firstLight, secondLight] = direct(mt4, "light");
    assert.ok(!highlight(mt4, firstLight.id).has(secondLight.id));
    assert.ok(!highlight(mt4, secondLight.id).has(firstLight.id));
    assert.equal(direct(mt8, "good").length, 0);
    assert.equal(direct(lxx8, "good").length, 1);
    const [firstWater, secondWater] = direct(lxx9, "water");
    assert.ok(!highlight(lxx9, firstWater.id).has(secondWater.id));
    assert.ok(!highlight(lxx9, secondWater.id).has(firstWater.id));
}
if (verses.length >= 54) {
    for (const verse of verses.slice(52, 54)) {
        const direct = verse.layers.direct.tokens;
        const him = direct.find(token => token.surface === "him");
        const them = direct.find(token => token.surface === "them");
        assert.ok(!highlight(verse, him.id).has(them.id));
        assert.ok(!highlight(verse, them.id).has(him.id));
        const verbs = direct.filter(token => ["created", "made"].includes(token.surface));
        assert.equal(verbs.length, 3);
        for (const verb of verbs) {
            assert.equal(verbs.filter(other => highlight(verse, verb.id).has(other.id)).length, 1);
        }
    }
}
for (const verse of verses) {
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
console.log(`Exact highlight sets and Unicode spans passed for ${verses.length} verse records.`);
