# DGTBible-OT

Open-source direct translations of the Hebrew, Aramaic and Greek Old Testament, with linguistic alignment and study data.

**Status: foundational planning and experimental research. No certified OT translation or production integration yet.**

## Scope

- DGT-MT: independent translation of the Masoretic Hebrew and Biblical Aramaic text.
- DGT-LXX: independent translation of the ancient Greek Septuagint.
- 39 Protestant Old Testament books; exclude Apocrypha and additional Greek Esther/Daniel passages from the standard reading sequence.
- Four layers per corpus: original text, transliteration, source-order literal English, readable direct English.
- Precise word/subword alignment, language-aware concordance, visible Aramaic transitions, native RTL display and native-reference passage correspondence.
- Freely redistributable source components and independently downloadable datasets are goals; exact licenses and versions are not yet approved.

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
| [Checkpoint](CHECKPOINT.md) | Current state and resumption |
| [Roadmap](ROADMAP.md) | Future work |

## Related projects

- [DGTBible](https://github.com/darethehair/DGTBible): existing application and protected NT corpus.
- [DGTBible-Audio](https://github.com/darethehair/DGTBible-Audio): narration and personal narrator packages.

The eventual goal is one unified PWA. No changes to the existing application or audio repositories are required during initial research. Bulk translation requires successful pilot evaluation and explicit owner approval.

Created by Darethehair with assistance from ChatGPT.
