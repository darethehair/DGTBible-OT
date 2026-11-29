export function highlight(verse, selected) {
    const word = verse.source_tokens.find(token => token.id === selected);
    const incoming = verse.edges.filter(edge => edge.target_ids.includes(selected));
    const sourceIds = new Set(word
        ? word.components.map(component => component.id)
        : incoming.length ? incoming.flatMap(edge => edge.source_ids) : [selected]);
    return new Set([selected, ...sourceIds, ...verse.edges
        .filter(edge => edge.source_ids.some(id => sourceIds.has(id)))
        .flatMap(edge => edge.target_ids)]);
}
