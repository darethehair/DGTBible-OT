import { highlight } from "./highlight.mjs";

const main = document.querySelector("main");
const titles = ["Hebrew MT", "Greek LXX"];
const traditions = [
    { name: "Hebrew", sourceLabel: "Hebrew · MT", language: "hbo", direction: "rtl" },
    { name: "Greek", sourceLabel: "Greek · LXX", language: "grc", direction: "ltr" },
];

function renderVerse(verse, index) {
    const tradition = traditions[index];
    const section = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = titles[index];
    section.append(title);
    const controls = new Map();
    let pinned = null;

    function paint(id) {
        const targets = id ? highlight(verse, id) : new Set();
        for (const [key, control] of controls) {
            control.classList.toggle("active", targets.has(key));
        }
    }

    const suppliedReasons = new Map(verse.edges
        .filter(edge => edge.relation === "supplied" && !edge.source_ids.length)
        .flatMap(edge => edge.target_ids.map(id => [id, edge.reason])));

    function token(item) {
        if (item.kind === "punctuation") return document.createTextNode(item.surface);
        if (suppliedReasons.has(item.id)) {
            const span = document.createElement("span");
            span.textContent = item.surface;
            span.title = suppliedReasons.get(item.id);
            return span;
        }
        const button = document.createElement("button");
        button.textContent = item.surface;
        controls.set(item.id, button);
        button.addEventListener("pointerenter", event => {
            if (event.pointerType === "mouse") paint(item.id);
        });
        button.addEventListener("pointerleave", () => paint(pinned));
        button.addEventListener("focus", () => paint(item.id));
        button.addEventListener("blur", () => paint(pinned));
        button.addEventListener("click", () => {
            pinned = pinned === item.id ? null : item.id;
            paint(pinned);
        });
        return button;
    }

    function row(text, items, key, label, language, direction) {
        const caption = document.createElement("small");
        caption.className = "layer-label";
        caption.textContent = label;
        const line = document.createElement("div");
        line.className = `layer-${key}`;
        line.lang = language;
        line.dir = direction;
        const codepoints = Array.from(text);
        let cursor = 0;
        for (const item of items) {
            line.append(codepoints.slice(cursor, item.start).join(""), token(item));
            cursor = item.end;
        }
        line.append(codepoints.slice(cursor).join(""));
        section.append(caption, line);
    }

    row(verse.source_text, verse.source_tokens.flatMap(word =>
        word.components.length ? word.components : [word]
    ), "original", tradition.sourceLabel, tradition.language, tradition.direction);

    const layers = [
        ["transliteration", "Transliteration"],
        ["literal", `Literal ${tradition.name}-Order English`],
        ["direct", `Direct ${tradition.name} Translation`],
    ];
    for (const [key, label] of layers) {
        const { text, tokens } = verse.layers[key];
        row(text, tokens, key, label, key === "transliteration" ? "und-Latn" : "en", "ltr");
    }
    if (verse.notes.length) {
        const details = document.createElement("details");
        details.className = "verse-notes";
        const summary = document.createElement("summary");
        summary.textContent = "Translation notes";
        details.append(summary);
        for (const note of verse.notes) {
            const paragraph = document.createElement("p");
            paragraph.textContent = note;
            details.append(paragraph);
        }
        section.append(details);
    }
    return section;
}

function renderPassages(verses, correspondence) {
    const byId = new Map(verses.map(verse => [verse.id, verse]));
    const template = document.querySelector(".study-card");
    for (const [index, mapping] of correspondence.entries()) {
        const card = index ? template.cloneNode(true) : template;
        const pair = [byId.get(mapping.mt[0]), byId.get(mapping.lxx[0])];
        const reference = pair[0].native_reference.replace(/^Gen /, "Genesis ");
        card.querySelector("h1").textContent = reference;
        card.querySelector("main").replaceChildren(...pair.map(renderVerse));
        if (pair[1].native_reference !== pair[0].native_reference) {
            const note = document.createElement("p");
            note.className = "hint";
            note.textContent = `Swete reference: ${pair[1].native_reference.replace(/^Gen /, "Genesis ")}`;
            card.querySelector("main section:last-child h2").after(note);
        }
        if (index) {
            card.querySelector("footer")?.remove();
            template.parentElement.append(card);
        }
    }
}

try {
    const response = await fetch("./verse.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { verses, correspondence } = await response.json();
    renderPassages(verses, correspondence);
} catch (error) {
    main.textContent = `Unable to load the verse data. ${error.message}`;
}
