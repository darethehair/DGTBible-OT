"""Build a versioned, occurrence-aligned Genesis 1:1 pilot from pinned XML."""

import argparse
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

from fetch_pilot_sources import LOCK, fetch

ROOT = Path(__file__).resolve().parents[1]
LAYERS = ("transliteration", "literal", "direct")


def import_mt(cache):
    root = ET.parse(cache / "wlc-genesis.xml")
    verse = root.find(".//{*}verse[@osisID='Gen.1.1']")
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


def import_lxx(cache, morphology):
    root = ET.parse(cache / "swete-genesis.xml")
    chapter = root.find(".//{*}div[@subtype='chapter'][@n='1']")
    verse = chapter.find("./{*}div[@subtype='verse'][@n='1']/{*}p")
    if any(not child.tag.endswith("}lb") for child in verse):
        raise ValueError("Unexpected Genesis 1:1 TEI markup")
    text = (verse.text or "") + "".join(child.tail or "" for child in verse)
    surfaces = re.findall(r"[^\W\d_]+|[^\w\s]", text)
    punctuation = surfaces.pop()
    if punctuation != ".":
        raise ValueError("Unexpected verse ending")
    words = [(str(index), "grc", [(surface, "pilot-grc:" + lemma, morph)], morph)
             for index, (surface, (lemma, morph)) in enumerate(zip(surfaces, morphology, strict=True), 1)]
    return words + [(None, None, [(punctuation, None, None)], None)]


def add_surface(text, surface, space):
    if space and text:
        text += " "
    start = len(text)
    return text + surface, start


def build_verse(corpus, draft, words):
    verse_id = f"{corpus}/{draft['edition']}/Gen/1/1"
    source_text, source_tokens, component_ids = "", [], {}
    for upstream, language, parts, morphology in words:
        kind = "word" if language else "punctuation"
        surface = "".join(part[0] for part in parts)
        source_text, start = add_surface(source_text, surface, bool(language))
        word_id = f"{verse_id}/src/{upstream or 'p1'}"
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
        for index, (surface, reference, *reason) in enumerate(draft[layer], 1):
            kind = "punctuation" if surface == "." else "word"
            text, start = add_surface(text, surface, kind == "word")
            target = f"{verse_id}/{layer}/{index}"
            tokens.append(dict(id=target, kind=kind, surface=surface, start=start, end=len(text)))
            if reference:
                linked.add(reference)
                relation = "transliteration" if layer == "transliteration" else (
                    "grammatical" if surface.lower() in {"the", "in", "and"} else "lexical")
                sources = [component_ids[reference]]
            elif reason:
                relation, sources = "supplied", []
            elif kind == "punctuation":
                continue
            else:
                raise ValueError(f"Unaccounted target {target}")
            edges.append(dict(source_ids=sources, target_layer=layer, target_ids=[target],
                              relation=relation, reason=reason[0] if reason else None))
        omissions = draft["omissions"].get(layer, {})
        if linked & omissions.keys() or linked | omissions.keys() != component_ids.keys():
            raise ValueError(f"Incomplete or conflicting source accounting in {corpus}/{layer}")
        for reference, component_id in component_ids.items():
            accounting.append(dict(id=component_id, layer=layer,
                                   status="omitted" if reference in omissions else "linked",
                                   reason=omissions.get(reference)))
        layers[layer] = dict(text=text, tokens=tokens)
    return dict(id=verse_id, native_reference="Gen 1:1", source_text=source_text,
                source_tokens=source_tokens, layers=layers, edges=edges, accounting=accounting,
                revision=1, review="draft", notes=draft["notes"])


def build(cache):
    fetch(cache, verify_only=True)
    draft = json.loads((ROOT / "pilot/genesis-1-1.json").read_text(encoding="utf-8"))
    mt = build_verse("mt", draft["mt"], import_mt(cache))
    lxx = build_verse("lxx", draft["lxx"], import_lxx(cache, draft["lxx"]["morphology"]))
    manifest = json.loads(LOCK.read_text(encoding="utf-8"))["artifacts"]
    mt["source_artifact"] = manifest["wlc-genesis.xml"]
    lxx["source_artifact"] = manifest["swete-genesis.xml"]
    lxx["data_license"] = "https://creativecommons.org/licenses/by-sa/4.0/"
    return dict(schema_version=1, text_version=1, canonicalization_version=1, verses=[mt, lxx],
                correspondence=[dict(mapping_id="gen-1-1", mt=[mt["id"]], lxx=[lxx["id"]],
                                     relation="equivalent", scope="canonical",
                                     provenance="pilot editorial mapping", review="draft")])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cache", type=Path)
    parser.add_argument("output", type=Path)
    arguments = parser.parse_args()
    data = json.dumps(build(arguments.cache), ensure_ascii=False, sort_keys=True, indent=2)
    arguments.output.write_text(data + "\n", encoding="utf-8")
