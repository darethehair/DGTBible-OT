# Deuteronomy 25 recovery checkpoint

Base: 966d112de77619fb3bd5fbe8339ed3d241732585, main through verified and deployed chapter 24 (47739245898). This is a draft-only branch and must not deploy.

All MT 25:1–19 and 17 native Swete records are authored, occurrence-aligned and separately linguistically reviewed. Chapter preflight, exact passage regressions and independent chapter audit passed (36 records, 17 mappings, zero errors or wide-review candidates). Do not repeat authoring or review. No full verification or integration of this chapter has started yet.

Swete native 25:15 contains the correct-weight instruction but lacks the fair-measure instruction and the condemnation in MT 25:16; there is no native 25:16 in the running text. All Greek wording corresponding to MT 25:18–19 is inside native 25:18; the numbered 25:19 XML div is empty (no paragraphs or non-whitespace text). The tiny chapter_sources.py fix excludes that exact empty container from source inventory rather than adding a non-source verse. Also preserved the Hebrew firstborn against Greek child, defective formulations, and Greek “name of Amalek” versus Hebrew “memory of Amalek.”

Copy the authoring JSON into pilot if absent; apply the zero-context patch with git apply --unidiff-zero if not already applied. Verify with `bash verify-chapter.sh Deut 25 ../full-Deut-24.json $(seq -f '25:%g' 1 15) 25:17 25:18` from private work root; expect prior 11,734 records and 5,678 mappings unchanged, new totals 11,770 and 5,695. After approval-free verification, update README and CHECKPOINT, integrate and then check the distinct deployment. Chapter 25 start has already been announced.
