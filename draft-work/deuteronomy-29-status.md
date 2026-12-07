# Deuteronomy 29 recovery checkpoint

Base: 1c0642a2140bfe340d08fbbd8a56bd242167c9a3, main through fully verified Deuteronomy 28. Draft-only branch; do not deploy.

MT 29:1–20 and native Swete 29:2–21 are authored and occurrence-aligned. Targeted partial preflight and independent extract audit pass with 40 records, 20 mappings, zero structural errors or wide-review candidates. This is not complete linguistic review of the whole chapter. Resume authoring at MT 29:21 / native Swete 29:22, then carry out a focused review of the completed chapter, whole-chapter targeted checks, regressions and full verification. Do not retranslate the first 20 verses.

All of this Hebrew chapter has a +1 native Greek offset because Swete 29:1 was integrated against its actual counterpart, MT 28:69. The selected source package was built with explicit Greek refs 29:2–29. The compact script uses x(n,...) with native ref 29:n+1. Keep the offset, add a cross-chapter regression, and never reimport Greek 29:1 in this chapter. Hebrew 29:28 has Masoretic extraordinary dots on the “for us and for our children” sequence; record any import details in notes, preserve the source typography, do not translate the dots as lexical words. Chapter 29 start already announced.

Full gate when complete: `bash verify-chapter.sh Deut 29 ../full-Deut-28.json $(seq -f '29:%g' 2 29)`. Prior accepted 11,998 records and 5,809 mappings must be unchanged.
