# Daniel authoring checkpoint

Daniel 1:1–21 has a reviewed Hebrew draft with transliteration, literal English, direct English and occurrence links. It uses the existing locked WLC Daniel source and retains the alternate reading at 1:4. The draft builds 21 native records through the standard MT builder. The combined local audit and highlighting checks passed with the prior published records and temporary Hebrew-only mappings. This file is staged outside the reader’s book loader until the Greek edition and correspondence are ready.

The existing `pilot/daniel-2-4.json` fixture covers the whole verse and its Hebrew-to-Aramaic transition. Reuse that verse when building Daniel 2. The repository has no additional Daniel 2 authoring records.

The next step is owner selection of a Greek witness. Both candidates are First1KGreek transcriptions of Swete volume 3 (1905), with CC BY-SA 4.0 in their TEI headers, at revision `eb81494731fd632f582c4b94634127bdbd596b43`.

| Witness | First1KGreek work | Git blob SHA-1 | SHA-256 |
| --- | --- | --- | --- |
| Old Greek | `tlg0527.tlg056` | `b76058d168bee73b68d1eaea1272475e6b7143a1` | `fa8160a315688cd94c30f534de26b9ec6250d4c41ab2059eafff3e43a5a6a465` |
| Theodotion | `tlg0527.tlg057` | `4341bb3d7b1ab572477cc39f43c1d6f7cada094a` | `7a2f052ef94ce28968f978a13c35f3199ce4a9e5adfbf32fce36d5a76002621c` |

Keep native references. In either witness Daniel 3 places the furnace prayer and song in the Greek sequence, outside the standard reading scope. The Old Greek uses suffixed verse labels in chapter 4 and omits some verse numbers in chapter 5. Do not infer missing text or correspondence from an equal verse number.
