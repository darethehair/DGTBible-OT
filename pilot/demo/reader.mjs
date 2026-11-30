import { highlight } from "./highlight.mjs";

const main = document.querySelector("main");
const titles = ["Hebrew MT", "Greek LXX"];
const traditions = [
    { name: "Hebrew", sourceLabel: "Hebrew · MT", language: "hbo", direction: "rtl" },
    { name: "Greek", sourceLabel: "Greek · LXX", language: "grc", direction: "ltr" },
];

function renderVerse(verse, index, mixed = false) {
    const tradition = traditions[index];
    const section = document.createElement("section");
    const title = document.createElement("h2");
    section.dataset.tradition = index ? "lxx" : "mt";
    title.textContent = mixed ? "Hebrew and Biblical Aramaic" : titles[index];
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
        caption.dataset.layer = key;
        caption.textContent = label;
        const line = document.createElement("div");
        line.className = `layer-${key}`;
        line.dataset.layer = key;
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

    const components = verse.source_tokens.flatMap(word =>
        word.components.length ? word.components : [word]);
    if (mixed) {
        const start = components.find(item => item.language === "arc").start;
        const codepoints = Array.from(verse.source_text);
        row(codepoints.slice(0, start).join(""), components.filter(item => item.start < start),
            "original", "Hebrew", "hbo", "rtl");
        row(codepoints.slice(start).join(""), components.filter(item => item.start >= start)
            .map(item => ({ ...item, start: item.start - start, end: item.end - start })),
            "original", "Biblical Aramaic", "arc", "rtl");
    } else {
        row(verse.source_text, components, "original", tradition.sourceLabel,
            tradition.language, tradition.direction);
    }

    const languageName = mixed ? "Hebrew–Aramaic" : tradition.name;
    const layers = [
        ["transliteration", "Transliteration"],
        ["literal", `Literal ${languageName}-Order English`],
        ["direct", `Direct ${languageName} Translation`],
    ];
    for (const [key, label] of layers) {
        const { text, tokens } = verse.layers[key];
        row(text, tokens, key, label, key === "transliteration" ? "und-Latn" : "en", "ltr");
    }
    if (verse.notes.length || verse.readings?.length) {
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
        for (const reading of verse.readings ?? []) {
            const alternate = document.createElement("p");
            alternate.textContent = "Written (ketiv): ";
            const written = document.createElement("bdi");
            written.lang = reading.ketiv.language;
            written.dir = "rtl";
            written.textContent = reading.ketiv.surface;
            const read = written.cloneNode();
            read.lang = reading.qere.language;
            read.textContent = reading.qere.surface;
            alternate.append(written, " · Read (qere): ", read);
            details.append(alternate);
        }
        section.append(details);
    }
    return section;
}

function renderPassages(verses, correspondence, fixture) {
    const byId = new Map(verses.map(verse => [verse.id, verse]));
    const template = document.querySelector(".study-card");
    const emptyCard = template.cloneNode(true);
    const add = card => template.parentElement.append(card);
    for (const [index, mapping] of correspondence.entries()) {
        const card = index ? emptyCard.cloneNode(true) : template;
        const hebrew = mapping.mt.map(id => byId.get(id));
        const greek = byId.get(mapping.lxx[0]);
        const firstReference = hebrew[0].native_reference;
        const multiple = hebrew.length > 1;
        const heading = firstReference.replace(/^Gen /, "Genesis ");
        card.dataset.book = "Genesis";
        card.dataset.chapter = firstReference.match(/(\d+):/)[1];
        card.dataset.verses = hebrew.map(v => v.native_reference.match(/:(\d+)/)[1]).join(",");
        card.querySelector("h1").textContent = multiple
            ? `${heading}–${hebrew.at(-1).native_reference.split(":").at(-1)}` : heading;
        const greekSection = renderVerse(greek, 1);
        const hebrewSections = hebrew.map(verse => renderVerse(verse, 0));
        if (multiple) {
            const column = document.createElement("div");
            column.dataset.readingColumn = "mt";
            hebrewSections.forEach((section, i) => {
                section.querySelector("h2").textContent = `Hebrew MT · ${hebrew[i].native_reference.replace(/^Gen /, "Genesis ")}`;
            });
            column.append(...hebrewSections);
            card.querySelector("main").replaceChildren(column, greekSection);
        } else {
            card.querySelector("main").replaceChildren(hebrewSections[0], greekSection);
        }
        if (multiple || greek.native_reference !== firstReference) {
            const note = document.createElement("p");
            note.className = "hint";
            note.textContent = `Swete reference: ${greek.native_reference.replace(/^Gen /, "Genesis ")}`;
            greekSection.querySelector("h2").after(note);
        }
        if (index) {
            card.querySelector("footer")?.remove();
            add(card);
        }
    }
    if (fixture) {
        const card = emptyCard.cloneNode(true);
        card.id = "daniel-2-4";
        card.dataset.book = "Daniel"; card.dataset.chapter = "2"; card.dataset.verses = "4";
        card.querySelector("h1").textContent = "Daniel 2:4";
        card.querySelector("main").replaceChildren(renderVerse(fixture, 0, true));
        card.querySelector("footer")?.remove();
        add(card);
        document.querySelector("#fixture-link").hidden = false;
    }
}

function updateControls() {
    const mode = document.querySelector("#reading-mode").value;
    const checked = new Set(Array.from(document.querySelectorAll("[data-toggle]:checked"),
        input => input.dataset.toggle));
    for (const card of document.querySelectorAll(".study-card")) {
        const single = mode !== "parallel" || card.id === "daniel-2-4";
        card.querySelector("main").classList.toggle("single", single);
        card.hidden = !matchesNavigation(card);
        for (const column of card.querySelectorAll("[data-reading-column]")) {
            column.hidden = mode !== "parallel" && column.dataset.readingColumn !== mode;
        }
        for (const section of card.querySelectorAll("[data-tradition]")) {
            const tradition = section.dataset.tradition;
            section.hidden = mode !== "parallel" && tradition !== mode;
            for (const layer of section.querySelectorAll("[data-layer]")) {
                layer.hidden = view === "compact" ? layer.dataset.layer !== "direct" : !checked.has(tradition + "." + layer.dataset.layer);
            }
        }
    }
    document.querySelector("#fixture-link").hidden =
        !document.querySelector("#daniel-2-4");
    updateNavigationButtons();

}

let view = "study";
const bookSelect = document.querySelector("#book-select");
const chapterSelect = document.querySelector("#chapter-select");
const verseSelect = document.querySelector("#verse-select");
const allCards = () => Array.from(document.querySelectorAll(".study-card"));
const unique = values => [...new Set(values)];
function options(select, values, preferred) {
    select.replaceChildren(...values.map(value => new Option(value, value)));
    if (values.includes(preferred)) select.value = preferred;
}
function chapters(book) {
    return unique(allCards().filter(c => c.dataset.book === book).map(c => c.dataset.chapter));
}
function chapterCards() {
    return allCards().filter(c => c.dataset.book === bookSelect.value && c.dataset.chapter === chapterSelect.value);
}
function fillVerses(preferred) {
    options(verseSelect, unique(chapterCards().flatMap(c => c.dataset.verses.split(","))), preferred);
}
function fillChapters(preferredChapter, preferredVerse) {
    options(chapterSelect, chapters(bookSelect.value), preferredChapter);
    fillVerses(preferredVerse);
}
function matchesNavigation(card) {
    return card.dataset.book === bookSelect.value && card.dataset.chapter === chapterSelect.value &&
        (view !== "study" || card.dataset.verses.split(",").includes(verseSelect.value));
}
function positions() {
    return view === "study" ? allCards() : allCards().filter((c,i,a) => i === 0 ||
        c.dataset.book !== a[i-1].dataset.book || c.dataset.chapter !== a[i-1].dataset.chapter);
}
function currentIndex() {
    return positions().findIndex(c => c.dataset.book === bookSelect.value &&
        c.dataset.chapter === chapterSelect.value && (view !== "study" || c.dataset.verses.split(",").includes(verseSelect.value)));
}
function updateNavigationButtons() {
    const i = currentIndex(), length = positions().length;
    for (const nav of document.querySelectorAll(".passage-nav")) {
        nav.hidden = false;
        nav.querySelector("[data-step='-1']").disabled = i <= 0;
        nav.querySelector("[data-step='1']").disabled = i < 0 || i >= length-1;
        nav.querySelector("[data-position]").textContent = bookSelect.value + " " + chapterSelect.value + (view === "study" ? ":" + verseSelect.value : "");
    }
    verseSelect.disabled = view !== "study";
    for (const button of document.querySelectorAll("[data-view]")) button.setAttribute("aria-pressed", String(button.dataset.view === view));
    document.body.classList.toggle("compact", view === "compact");
    const fixture = bookSelect.value === "Daniel";
    const reading = document.querySelector("#reading-mode");
    if (fixture && reading.value === "lxx") reading.value = "mt";
}
function refresh() {
    if (bookSelect.value === "Daniel" && document.querySelector("#reading-mode").value === "lxx") document.querySelector("#reading-mode").value = "mt";
    updateControls();
    try { localStorage.setItem("dgt-ot-location", JSON.stringify([bookSelect.value,chapterSelect.value,verseSelect.value,view])); } catch {}
}
function navigate(card) {
    if (!card) return;
    bookSelect.value = card.dataset.book;
    fillChapters(card.dataset.chapter,card.dataset.verses.split(",")[0]);
    refresh();
    window.scrollTo(0,0);
}
function initNavigation() {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem("dgt-ot-location") || "[]"); } catch {}
    options(bookSelect, unique(allCards().map(c => c.dataset.book)), saved[0]);
    fillChapters(saved[1],saved[2]);
    if (["study","chapter","compact"].includes(saved[3])) view = saved[3];
    bookSelect.addEventListener("change",()=>{fillChapters();refresh()});
    chapterSelect.addEventListener("change",()=>{fillVerses();refresh()});
    verseSelect.addEventListener("change",refresh);
    document.querySelector("#reading-mode").addEventListener("change",refresh);
    for (const button of document.querySelectorAll("[data-view]")) button.addEventListener("click",()=>{view=button.dataset.view;refresh()});
    for (const button of document.querySelectorAll("[data-step]")) button.addEventListener("click",()=>navigate(positions()[currentIndex()+Number(button.dataset.step)]));
    document.querySelector("#fixture-link").addEventListener("click",event=>{event.preventDefault();navigate(document.querySelector("#daniel-2-4"))});
    const theme = document.querySelector("#theme-select");
    try { theme.value = localStorage.getItem("dgt-ot-theme") || "system"; } catch {}
    function applyTheme() {
        if (theme.value === "system") delete document.documentElement.dataset.theme;
        else document.documentElement.dataset.theme = theme.value;
        try { localStorage.setItem("dgt-ot-theme",theme.value); } catch {}
    }
    theme.addEventListener("change",applyTheme);
    applyTheme();
    refresh();
}

try {
    const response = await fetch("./verse.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { verses, correspondence, language_fixture } = await response.json();
    renderPassages(verses, correspondence, language_fixture);
    initNavigation();
    document.querySelector("#reader-controls").hidden = false;
    document.querySelector("#reader-controls").addEventListener("change", updateControls);
    updateControls();
} catch (error) {
    main.textContent = `Unable to load the verse data. ${error.message}`;
}
