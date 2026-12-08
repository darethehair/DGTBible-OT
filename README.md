# DGTBible-OT

Open-source direct translations of the Hebrew, Aramaic and Greek Old Testament, with linguistic alignment and study data.

**Status: ongoing experimental OT translation and reader development. No certified complete OT translation or production integration yet.**

**[Open the OT reader on GitHub Pages](https://darethehair.github.io/DGTBible-OT/)**

All 50 chapters of Genesis are complete as reviewed pilot drafts: 3,058 native verse records and 1,523 correspondence mappings. [Protected baseline](baseline/genesis.json). All 40 chapters of Exodus are complete as reviewed pilot drafts, covering 1,213 Hebrew MT and 1,160 Greek LXX native verse records. All 12 chapters of Daniel are complete as reviewed pilot drafts, covering 357 Hebrew/Aramaic MT and 349 native Swete Old Greek verse records within the Protestant canon scope. All 27 chapters of Leviticus are complete as reviewed pilot drafts: 859 Hebrew MT and 858 native Swete Greek LXX verse records, represented exactly once across 850 correspondence mappings. All 36 chapters of Numbers are complete as reviewed pilot drafts: 1,289 Hebrew MT and 1,289 native Swete Greek records, including four additional source paragraphs, represented exactly once across 1,265 correspondence mappings. All 34 chapters of Deuteronomy are complete as reviewed pilot drafts: 959 Hebrew MT and 949 native Swete Greek records, represented exactly once across the book’s correspondence mappings. All 24 chapters of Joshua are complete as reviewed pilot drafts, covering 658 Hebrew MT and 662 native Swete Greek records, including lettered continuations and a native paragraph split. All 21 chapters of Judges are complete as reviewed pilot drafts, covering 618 WLC MT and 618 native Swete Codex Alexandrinus records. All four chapters of Ruth are complete as reviewed pilot drafts, with 85 WLC MT and 85 native Swete Greek verse records. All 31 chapters of 1 Samuel are complete as reviewed pilot drafts, covering 811 WLC MT and 771 native Swete Greek 1 Kingdoms records. All 24 chapters of 2 Samuel are complete as reviewed pilot drafts, covering 695 Hebrew WLC MT and 697 native Swete Greek 2 Kingdoms records. All 22 chapters of 1 Kings are complete as reviewed pilot drafts, covering 817 Hebrew WLC and 827 native Swete Greek 3 Kingdoms records. All 25 chapters of 2 Kings are complete as reviewed pilot drafts, covering 719 Hebrew WLC and 721 native Swete Greek 4 Kingdoms records, including four lettered continuations in chapter 1. The [pilot reader](pilot/README.md) exercises the pinned inputs and highlight logic locally. All 29 chapters of 1 Chronicles are complete as reviewed pilot drafts, covering 943 Hebrew WLC and 922 native Swete Greek records. Distinct genealogies, verse spans and the Greek closing notice of Solomon’s reign are preserved. 2 Chronicles 1–28 are available as reviewed pilot drafts, retaining the building announcement at Hebrew 1:18 and native Swete 2:1.

The owner approved [Swete](docs/SWETE-EVALUATION.md) for the Greek pilot. The pinned pilot inputs can now be fetched and verified with `python3 tools/fetch_pilot_sources.py /path/to/source-cache`. Chapter authoring uses the pinned digital editions and records apparent transcription issues in the pilot notes.

## Scope

- DGT-MT: independent translation of the Masoretic Hebrew and Biblical Aramaic text.
- DGT-LXX: independent translation of the ancient Greek Septuagint.
- 39 Protestant Old Testament books; exclude Apocrypha and additional Greek Esther/Daniel passages from the standard reading sequence.
- Four layers per corpus: original text, transliteration, source-order literal English, readable direct English.
- Precise word/subword alignment, language-aware concordance, visible Aramaic transitions, native RTL display and native-reference passage correspondence.
- The active MT and LXX source editions are pinned; Hebrew annotations retain CC BY 4.0 attribution and adapted Greek data is CC BY-SA 4.0. See [source pins](docs/SOURCE-PINS.md) for edition-specific terms. Independently downloadable datasets remain a future goal.

## Reader features

- Study, Chapter, Compact, and custom Passage views over the available draft, with independent MT/LXX layer controls and parallel native-reference correspondence.
- Word and exact phrase search across the original text, transliteration, direct and literal English; native lexical identity and grammar overlays; occurrence-specific highlights.
- Continuous Compact English reading, optional inline verse numbers under Appearance for clean copying, and remembered display preference. Native chapter boundaries are retained; editorial paragraph metadata is not yet available for the OT.
- Scripture reference lookup (e.g. Genesis 1:1–5), using MT numbering in parallel/MT mode and native Swete numbering in LXX-only mode. Parallel mode includes mapped counterparts, not guessed equivalent verse numbers.
- Independent Hebrew/Aramaic, Greek and English typography, reader width, and light/dark themes.
- Optional Leningrad and Alexandrinus manuscript crops in Study mode. Alexandrinus combines the authorized Masoretica HTR index with 14,154 independently aligned DGTBible candidate verse references, with source labels and experimental contextual crops. Across 34 mapped books, the indexes contain 15,711 distinct nominal reference keys in combination; this is coverage, not independently verified verse accuracy. See [manuscript sources, comparison and attribution](docs/OT-MANUSCRIPTS.md).
- Shareable passage links preserve reading view and tradition, including native-reference ranges.
- Installable offline reader caches the available translated Scripture and linguistic study assets after initial loading. External manuscript photographs require a connection; updates use the version checker.
- OT chronological sequence, reading plans and recorded/offline audio remain future work. Completion of the MT/LXX translations and incremental audio generation are the main priorities. NT–OT quotation and computational parallel discovery is a proposed later research feature; see the [roadmap](ROADMAP.md).

## Specifications

| Document | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Development instructions and approval gates |
| [Architecture](docs/OT-ARCHITECTURE.md) | Data model and integration |
| [Sources](docs/OT-SOURCES.md) | Edition and licensing audit |
| [Translation](docs/OT-TRANSLATION-STANDARD.md) | Translation conventions |
| [Alignment](docs/OT-ALIGNMENT-STANDARD.md) | Simultaneous alignment and hover precision |
| [Certification](docs/OT-CERTIFICATION.md) | Pilot and quality gates |
| [Interface](docs/OT-INTERFACE.md) | Future display requirements |
| [Candidate source pins](docs/SOURCE-PINS.md) | Exact upstream revisions and preliminary rights audit |
| [Data schema](docs/OT-DATA-SCHEMA.md) | Proposed versioned token and alignment format |
| [Transliteration](docs/OT-TRANSLITERATION.md) | Provisional language-specific conventions |
| [Regression fixtures](docs/OT-REGRESSION-FIXTURES.md) | Positive and negative hover tests |
| [Checkpoint](CHECKPOINT.md) | Current state and resumption |
| [Roadmap](ROADMAP.md) | Future work |

## Related projects

- [DGTBible](https://github.com/darethehair/DGTBible): existing application and protected NT corpus.
- [DGTBible-Audio](https://github.com/darethehair/DGTBible-Audio): narration and personal narrator packages.

The eventual goal is one unified PWA. No changes to the existing application or audio repositories are required during initial research. Bulk translation requires successful pilot evaluation and explicit owner approval.

Created by Darethehair with assistance from ChatGPT.
