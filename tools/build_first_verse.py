"""Build a versioned, occurrence-aligned Genesis 1:1 pilot from pinned XML."""

import argparse
import json
import unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path

from fetch_pilot_sources import LOCK, fetch

ROOT = Path(__file__).resolve().parents[1]
LAYERS = ("transliteration", "literal", "direct")


def import_mt(cache, number=1):
    root = ET.parse(cache / "wlc-genesis.xml")
    verse = root.find(f".//{{*}}verse[@osisID='Gen.1.{number}']")
    words = []
    for element in verse:
        if element.tag.endswith("}w"):
            parts = element.text.split("/")
            language, morphology = "hbo", element.attrib["morph"]
            lemmas = element.attrib["lemma"].split("/")
            components = [
                (part, "oshb:" + lemma, morph)
                for part, lemma, morph in zip(parts, lemmas, morphology[1:].split("/"), strict=True)
            ]
            words.append((element.attrib["id"], language, components, morphology))
        elif element.tag.endswith("}seg"):
            words.append((None, None, [(element.text, None, None)], None))
        else:
            raise ValueError(f"Unexpected source element {element.tag}")
    return words


def import_lxx(cache, morphology, number=1):
    root = ET.parse(cache / "swete-genesis.xml")
    chapter = root.find(".//{*}div[@subtype='chapter'][@n='1']")
    verse = chapter.find(f"./{{*}}div[@subtype='verse'][@n='{number}']/{{*}}p")
    if any(child.tag.rsplit("}", 1)[-1] not in {"lb", "note"} for child in verse):
        raise ValueError(f"Unexpected Genesis 1:{number} TEI markup")
    text = (verse.text or "") + "".join(child.tail or "" for child in verse)
    parses = iter(morphology)
    words = []
    index = 0
    for chunk in text.split():
        end = len(chunk)
        while end and unicodedata.category(chunk[end - 1]).startswith("P"):
            end -= 1
        if end:
            index += 1
            lemma, morph = next(parses)
            words.append((str(index), "grc", [(chunk[:end], "pilot-grc:" + lemma, morph)], morph))
        if end < len(chunk):
            words.append((None, None, [(chunk[end:], None, None)], None))
    if next(parses, None) is not None:
        raise ValueError(f"Unused morphology for Genesis 1:{number}")
    return words


def add_surface(text, surface, space):
    if space and text:
        text += " "
    start = len(text)
    return text + surface, start


def build_verse(corpus, draft, words, number=1):
    verse_id = f"{corpus}/{draft['edition']}/Gen/1/{number}"
    source_text, source_tokens, component_ids = "", [], {}
    punctuation = 0
    for upstream, language, parts, morphology in words:
        kind = "word" if language else "punctuation"
        surface = "".join(part[0] for part in parts)
        source_text, start = add_surface(
            source_text, surface, bool(language) and not source_text.endswith("־"))
        if upstream is None:
            punctuation += 1
        word_id = f"{verse_id}/src/{upstream or f'p{punctuation}'}"
        components = []
        offset = start
        for index, (part, lemma, morph) in enumerate(parts, 1):
            if language:
                component_id = f"{word_id}/{index}"
                component_ids[f"{upstream}:{index}"] = component_id
                components.append(dict(id=component_id, parent_id=word_id, surface=part,
                                       start=offset, end=offset + len(part), language=language,
                                       lemma_id=lemma, morphology=morph))
            offset += len(part)
        source_tokens.append(dict(id=word_id, upstream_id=upstream if corpus == "mt" else None,
                                  kind=kind, language=language, morphology=morphology, surface=surface,
                                  start=start, end=len(source_text), components=components))
    layers, edges, accounting = {}, [], []
    for layer in LAYERS:
        text, tokens, linked = "", [], set()
        for fragment, reference, *reason in draft[layer]:
            kind = "punctuation" if all(unicodedata.category(c).startswith("P")
                                        for c in fragment) else "word"
            targets = []
            for surface in fragment.split():
                space = (kind == "word" and not text.endswith("“")) or surface == "“"
                text, start = add_surface(text, surface, space)
                target = f"{verse_id}/{layer}/{len(tokens) + 1}"
                targets.append(target)
                tokens.append(dict(id=target, kind=kind, surface=surface, start=start, end=len(text)))
            if reference:
                linked.add(reference)
                relation = "transliteration" if layer == "transliteration" else (
                    "grammatical" if fragment.lower() in {"the", "in", "and", "now"} else "lexical")
                sources = [component_ids[reference]]
            elif reason:
                relation, sources = "supplied", []
            elif kind == "punctuation":
                continue
            else:
                raise ValueError(f"Unaccounted target {target}")
            edges.append(dict(source_ids=sources, target_layer=layer, target_ids=targets,
                              relation=relation, reason=reason[0] if reason else None))
        omissions = draft["omissions"].get(layer, {})
        if linked & omissions.keys() or linked | omissions.keys() != component_ids.keys():
            raise ValueError(f"Incomplete or conflicting source accounting in {corpus}/{layer}")
        for reference, component_id in component_ids.items():
            accounting.append(dict(id=component_id, layer=layer,
                                   status="omitted" if reference in omissions else "linked",
                                   reason=omissions.get(reference)))
        layers[layer] = dict(text=text, tokens=tokens)
    return dict(id=verse_id, native_reference=f"Gen 1:{number}", source_text=source_text,
                source_tokens=source_tokens, layers=layers, edges=edges, accounting=accounting,
                revision=1, review="draft", notes=draft["notes"])


def build(cache, chapter_batch=False):
    fetch(cache, verify_only=True)
    draft = json.loads((ROOT / "pilot/genesis-1-1.json").read_text(encoding="utf-8"))
    mt = build_verse("mt", draft["mt"], import_mt(cache))
    lxx = build_verse("lxx", draft["lxx"], import_lxx(cache, draft["lxx"]["morphology"]))
    manifest = json.loads(LOCK.read_text(encoding="utf-8"))["artifacts"]
    mt["source_artifact"] = manifest["wlc-genesis.xml"]
    lxx["source_artifact"] = manifest["swete-genesis.xml"]
    lxx["data_license"] = "https://creativecommons.org/licenses/by-sa/4.0/"
    verses = [mt, lxx]
    correspondence = [dict(mapping_id="gen-1-1", mt=[mt["id"]], lxx=[lxx["id"]],
                           relation="equivalent", scope="canonical",
                           provenance="pilot editorial mapping", review="draft")]
    if chapter_batch:
        drafts = json.loads((ROOT / "pilot/genesis-1-2-3.json").read_text(encoding="utf-8"))
        for key, entry in drafts.items():
            number = int(key)
            mt = build_verse("mt", entry["mt"], import_mt(cache, number), number)
            lxx = build_verse("lxx", entry["lxx"],
                              import_lxx(cache, entry["lxx"]["morphology"], number), number)
            mt["source_artifact"] = manifest["wlc-genesis.xml"]
            lxx["source_artifact"] = manifest["swete-genesis.xml"]
            lxx["data_license"] = "https://creativecommons.org/licenses/by-sa/4.0/"
            verses.extend([mt, lxx])
            correspondence.append(dict(mapping_id=f"gen-1-{number}", mt=[mt["id"]], lxx=[lxx["id"]],
                                       relation="equivalent", scope="canonical",
                                       provenance="pilot editorial mapping", review="draft"))
    return dict(schema_version=1, text_version=1, canonicalization_version=1,
                verses=verses, correspondence=correspondence)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cache", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--chapter-batch", action="store_true")
    arguments = parser.parse_args()
    data = json.dumps(build(arguments.cache, arguments.chapter_batch), ensure_ascii=False, sort_keys=True, indent=2)
    arguments.output.write_text(data + "\n", encoding="utf-8")
