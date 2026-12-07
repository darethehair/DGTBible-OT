// All parts are ordered by the publisher, not by download completion or file name.
const fields = ["correspondence", "verses"];

export async function loadCorpusIndex(index, readPart) {
    if (index?.format !== 1 || !index.metadata || !index.parts ||
        fields.some(field => Object.hasOwn(index.metadata, field))) {
        throw new Error("Invalid Scripture data index");
    }
    const corpus = { ...index.metadata };
    const seen = new Set();
    for (const field of fields) {
        if (!Array.isArray(index.parts[field]) || !index.parts[field].length) {
            throw new Error(`Missing Scripture data: ${field}`);
        }
        const result = corpus[field] = [];
        for (const part of index.parts[field]) {
            if (!new RegExp(`^${field}-[a-f0-9]{64}\\.json\\.gz$`).test(part.file) ||
                !Number.isSafeInteger(part.count) || part.count < 1 || seen.has(part.file)) {
                throw new Error("Invalid Scripture data part");
            }
            seen.add(part.file);
            const data = await readPart(part.file);
            if (!Array.isArray(data) || data.length !== part.count) {
                throw new Error(`Incomplete Scripture data part: ${part.file}`);
            }
            for (const item of data) result.push(item);
        }
    }
    return corpus;
}

export async function loadScripture(base = import.meta.url, fetcher = fetch) {
    const indexUrl = new URL("./corpus/index.json", base);
    const response = await fetcher(indexUrl);
    if (response.status === 404) { // Legacy single-verse local fixture only.
        const single = await fetcher(new URL("./verse.json", base));
        if (!single.ok) throw new Error(`HTTP ${single.status}`);
        return single.json();
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return loadCorpusIndex(await response.json(), async name => {
        const part = await fetcher(new URL(name, indexUrl));
        if (!part.ok || !part.body) throw new Error(`Scripture data unavailable (HTTP ${part.status})`);
        const decoded = part.body.pipeThrough(new DecompressionStream("gzip"));
        return new Response(decoded).json();
    });
}
