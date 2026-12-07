# Candidate source lock — 2026-11-29
Exact Git refs resolved via GitHub API; not a completed import or legal clearance.
| Repository | Commit | Intended use |
|---|---|---|
| openscriptures/morphhb | db6c5c9b46b8f39346f10915ddb1a70dcd429901 | WLC primary text; immutable upstream word IDs; morphology |
| OpenScriptorium/lxx-morph | c91f6b1e8fb3ba37df701e6ae31f675ace71a2b2 | Rahlfs 1935 candidate text, morphology, verse correspondence |
| STEPBible/STEPBible-Data | 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c | TAHOT, TEHMC, TBESH, TVTMS supplementary only |

Reviewed pinned license statements: [OSHB](https://github.com/openscriptures/morphhb/blob/db6c5c9b46b8f39346f10915ddb1a70dcd429901/LICENSE.md), [LXX morphology](https://github.com/OpenScriptorium/lxx-morph/blob/c91f6b1e8fb3ba37df701e6ae31f675ace71a2b2/LICENSE-DATA), [STEP](https://github.com/STEPBible/STEPBible-Data/blob/5de0a47f35f0fc13dfe1430d104e5db8a4285f9c/README.md). OSHB declares WLC public domain, annotations CC BY 4.0; credit "Original work of the Open Scriptures Hebrew Bible available at https://github.com/openscriptures/morphhb". LXX provider declares Rahlfs public domain, derives transcription from Eliran Wong; morphology CC BY 4.0; credit Seth Kushniryk, CC BY 4.0, derived from Rahlfs Septuagint (Eliran Wong digital edition). STEPBible CC BY 4.0, credit STEP Bible (https://www.STEPBible.org), document changes. Exclude restricted CATSS/LXXM morphology. Verify upstream Wong provenance and jurisdictional rights before public redistribution; no unrestricted legal conclusion based on README alone.
[Pinned verse pairing README](https://github.com/OpenScriptorium/lxx-morph/blob/c91f6b1e8fb3ba37df701e6ae31f675ace71a2b2/db/seeds/mt_alignment/README.md) declares CC BY 4.0, credits TVTMS, uses English/KJV numbering on MT side, includes unmatched and divergent sections. It also documents statistical MT-LXX word links; these are NOT English translation alignments and must not be used as ground truth. Retain mapping provenance, validate against native references, distinguish excluded apocryphal material from canonical unmatched text. Review alternate Greek witnesses (Daniel, Judges, Joshua etc.) explicitly.
Remaining: download pinned archives, calculate SHA256 per archive and imported file, validate complete source inventory and language metadata, compare selected verses with independent source, verify upstream rights, owner approve component licenses. No raw corpus imported yet. Keep exact source files and immutable IDs; do not use TAHOT corrections to silently alter WLC. MACULA deferred; not needed for initial pilot.

## Pilot audit decision pending

The pinned [OpenScriptorium data license](https://github.com/OpenScriptorium/lxx-morph/blob/c91f6b1e8fb3ba37df701e6ae31f675ace71a2b2/LICENSE-DATA) grants CC BY 4.0 for its morphology and describes the printed Rahlfs edition as public domain. Its attribution identifies the digital edition as Eliran Wong's. Wong's [upstream README](https://github.com/eliranwong/LXX-Rahlfs-1935/blob/master/README.md) declares CC BY-NC-SA 4.0, identifies the main text as derived from CCAT, and requests a CCAT user declaration before downloading data. The [LXXM distribution notice](https://crosswire.org/sword/servlet/SwordMod.Verify?experimental=true&modName=LXXM&pkgType=raw) independently documents CCAT distribution conditions. Wong also documents CATSS adaptations toward Göttingen readings, so the exact relationship to the printed 1935 edition needs verification.

The morphology grant does not resolve the authorization or edition identity of the surface text bundled with it. Review printed-edition status by jurisdiction separately from the digital transcription and any later editorial changes. The Greek candidate is blocked for public redistribution pending documented clearance. Do not bundle it, the older experimental renderings, or a demo derived from it while that decision is pending.

Owner decision: retain the pin and pursue documented clearance for the exact transcription, or authorize investigation of a named alternative such as a pinned Swete transcription with a verified rights chain and compatible morphology. Approving investigation would not itself approve a replacement edition or release. No source archives were downloaded during this audit. Inventory, checksums and source comparison remain pending.

## Approved pilot inputs — 2026-11-29

The owner approved First1KGreek Swete for Genesis 1 and CC BY-SA 4.0 distribution of the adapted Greek pilot dataset. This supersedes Rahlfs for the experimental pilot only. See [the evaluation](SWETE-EVALUATION.md) and [the input lock](../sources/pilot-lock.json). The lock identifies the exact WLC Genesis and Daniel OSIS files and the exact Swete Genesis TEI file. SHA-256 values cover the complete upstream files. Raw files are retrieved into a local cache. Component licenses and attribution travel with the source metadata.

## Exodus source lock — 2026-12-03
The same upstream revisions and editions are retained. `wlc/Exod.xml` Git blob `9397e001f25d14353793a3924d4e9c605cecfc6c` (1,524,391 bytes), SHA-256 `04868367cdacb6ccdc61488e923e20f918172042e6437842a0621f63ac5b847f`; WLC public-domain text / OSHB CC BY 4.0 annotations. Swete Exodus `data/tlg0527/tlg002/tlg0527.tlg002.1st1K-grc1.xml` Git blob `7481f6808b6e9e3c66ea9685d1ac9fd99f7d15f2` (485,894 bytes), SHA-256 `11c5f357ec79815948c6a13b723c95a25328bb64f8f9861e168ee6cb74f8e2ec`; TEI header explicitly identifies Swete 1901, University of Leipzig and CC BY-SA 4.0. Both hashes computed from UTF-8 bytes verified against Git blob SHA-1. Native inventories: 1,213 Hebrew verse elements and 1,160 Greek verse elements (40 chapters; verify exact mapping during authoring). No printed scans used. Source anomalies remain diplomatic and documented.

## Daniel source decision — 2026-12-05

The owner approved **Swete’s Old Greek Daniel** as the primary Greek LXX witness alongside the existing WLC Hebrew and Aramaic pin. The [First1KGreek transcription](https://github.com/OpenGreekAndLatin/First1KGreek/blob/eb81494731fd632f582c4b94634127bdbd596b43/data/tlg0527/tlg056/tlg0527.tlg056.1st1K-grc1.xml) identifies Swete’s 1905 volume and CC BY-SA 4.0 in its TEI header. Git blob `b76058d168bee73b68d1eaea1272475e6b7143a1`, SHA-256 `fa8160a315688cd94c30f534de26b9ec6250d4c41ab2059eafff3e43a5a6a465`. Source wording and native references are diplomatic, with textual uncertainties in notes.

Daniel’s Old Greek records use the `lxx/swete-old-greek/Dan/` namespace. A future Theodotion edition would use a separate pin, edition namespace, translation, and correspondence set. The existing reader selects the primary Greek witness. The standard reading sequence follows the Protestant scope, and the project records excluded native passages explicitly. Differences within corresponding canonical passages are retained.

### Daniel reading scope

The source lock covers the complete Old Greek TEI. The Protestant reading sequence excludes the Prayer of Azariah and the Song of the Three in native Old Greek 3:24–90, and the separate Susanna and Bel and the Dragon works. The furnace narrative resumes at native Greek 3:91. Canonical correspondence uses the underlying passage rather than the same verse number, and covers any canonical narrative that shares a verse number with an addition in another witness. The Old Greek details inside corresponding narrative passages remain part of the translation. Chapters 4 and 5 require explicit correspondence because the pin has suffixed labels, reordering, and gaps in its native numbering.

Old Greek Daniel 4 retains the TEI order of native 4:7, 4:9, 4:8 and the lettered native references 4:14a, 4:30a–c, and 4:34a–c. The pinned 4:34c record includes the circular letter and a supplementary banquet account that crosses a marginal chapter marker. Its text remains in its pinned native record and is distinguished from the narrative in native chapter 5.

Native Old Greek Daniel 5:31 records the transfer of the kingdom and corresponds to WLC Daniel 6:1. It belongs with the next MT chapter’s translation batch.

## Numbers source lock — 2026-12-06

Numbers retains the existing editions, immutable upstream revisions, and approved pilot license terms (no new source provider). WLC `wlc/Num.xml`, Git blob `15339e5a99c7900cf37810f8d6d7f18c59ad0aa0`, SHA-256 `02e4febfcc027d10b3e35e4f091eae67a40d26f37b6254faac6b4af053fe4896`; public-domain WLC text, OSHB CC BY 4.0 annotations with upstream attribution. First1KGreek Swete `data/tlg0527/tlg004/tlg0527.tlg004.1st1K-grc1.xml`, Git blob `6975f90aa51609e5c6870c6af1ddfff86dd45a50`, SHA-256 `78aa544fa5bdc31723404848adc637a795d2826a8941a2350137d21e2ef099b7`; its TEI identifies Swete (1901) and University of Leipzig CC BY-SA 4.0. Preserve native references and source wording. Raw digital inventory: 36 chapters in each, 1,289 MT and 1,285 Greek verse elements, before any required paragraph subdivision. Verify exact correspondence against the pinned digital inventories at book completion.

## Deuteronomy source lock — 2026-12-07

Deuteronomy retains the same WLC and Swete editions and immutable repository revisions. WLC `wlc/Deut.xml`, Git blob `6966deedd88043fbef5a124d50e346711f652efa`, SHA-256 `04f8087442a1e67a631cd70f2ac4e42fe0a780ae132edb165a3a29f3f290358f`; WLC text public domain and OSHB annotations CC BY 4.0 (see the pinned OSHB license). First1KGreek Swete `data/tlg0527/tlg005/tlg0527.tlg005.1st1K-grc1.xml`, Git blob `cb07482202593712833e683ab6bee8c8a1a98b2a`, SHA-256 `dc146a0f8906279494134040ae3727360cefcfedeeb931aeaec91cec03eb72fa`; TEI identifies Swete (1901) and the University of Leipzig CC BY-SA 4.0. Raw XML has 34 chapters in each tradition, with 959 MT and 948 Greek verse elements before any native paragraph subdivisions. Preserve the editions' independent references. The documented OSHB editorial notes about BHQ accents, punctuation and variant decisions are not additional running Hebrew words; exact lexical readings stay unchanged.


## Joshua source lock — 2026-12-07

The same approved WLC and Swete edition families and immutable upstream revisions continue. WLC `wlc/Josh.xml`, Git blob `8530c301a0211e8c7cb19ee868ca07bdac3aa2ab`, SHA-256 `a066200ab2269c0a86a2e9ba119a3d0fce8c5f7ecc44bb53ec134b83dffc6006`: public-domain WLC text and OSHB annotations CC BY 4.0. First1KGreek Swete `data/tlg0527/tlg006/tlg0527.tlg006.1st1K-grc1.xml`, Git blob `fcbabb9ce8408203d518316866d41bd9069d5a67`, SHA-256 `2d74abf95ff9250dbdd00eba4b948c218bf68fd9a63e587a07747040025b9476`: Swete 1901, University of Leipzig, CC BY-SA 4.0. The TEI identifies “Josue (Cod. Vaticanus + Cod. Alexandrinus)” and has one running edition. We do not merge witnesses independently or import other readings; preserve the one pinned running edition and distinguish textual apparatus from it. Both pins have 24 chapters: 658 WLC verse elements and 661 Swete verse elements before any paragraph subdivisions. Preserve native lettered references and verify exact scope and mapping at book completion.

## Judges source lock — 2026-12-07

Judges uses the same approved WLC and Swete edition families and the same immutable upstream revisions. WLC `wlc/Judg.xml` at OSHB `db6c5c9b46b8f39346f10915ddb1a70dcd429901`, Git blob `51062fc90a87e1cc2abedc78d8ec299cd154bbdf`, SHA-256 `3b3a909f04041dbd52dc6b7293a96ce75d94db8a90fdeda878943db7b8fac57f`: public-domain text and CC BY 4.0 annotations. The [First1KGreek Judges TEI](https://github.com/OpenGreekAndLatin/First1KGreek/blob/eb81494731fd632f582c4b94634127bdbd596b43/data/tlg0527/tlg008/tlg0527.tlg008.1st1K-grc1.xml) identifies Swete (1901), specifically **Codex Alexandrinus**, and CC BY-SA 4.0. Git blob `763abe530e12c707dbe506c5b2968c94400ed5c6`; SHA-256 `3d9f8fb6efc66edda5014fa189271fab7fbde403b73f5aa6461958f77579ac24`. This is one published running Greek witness, not a blend with Vaticanus or an alternate Judges edition. Both files contain 21 chapters and 618 verse elements before any paragraph subdivisions. The lock carries the provider attribution.

At Judges 13:14, the pinned OSHB word `07Jv1` supplies Strong’s 6680 for the verb in צִוִּיתִ֖י/הָ, but no lemma number for the separately tagged `Pp3fs` object suffix. The importer recognizes only this exact book, reference, ID, base lemma and suffix tag as unnumbered, and retains two source components. The word, its order, the pin and its attribution are unchanged.

At Swete Judges 18:8 the exact apparatus tail following the footnote `Α`, before page 525, is excluded from running words by its SHA-256 fingerprint. The surrounding `Tt` and `ὑμεῖς κάθησθε` and native verse number are unchanged. At WLC Judges 18:30, word `07EnX` retains its marked suspended nun in Manasseh; its exact adjacent typography note is not repeated as text. Neither pinned file was edited.

## Ruth source lock — 2026-12-07

Ruth uses WLC `wlc/Ruth.xml` at the existing immutable OSHB revision `db6c5c9b46b8f39346f10915ddb1a70dcd429901` (Git blob `1f4a59a804900a13ace95054f60f854f15a53bb1`, SHA-256 `fb6a2660383c7176941cb87b2be182ef634b66d49d057635869f4d9cb1f0a11e`): public-domain text and CC BY 4.0 annotations. The [First1KGreek Ruth TEI](https://github.com/OpenGreekAndLatin/First1KGreek/blob/eb81494731fd632f582c4b94634127bdbd596b43/data/tlg0527/tlg010/tlg0527.tlg010.1st1K-grc1.xml) identifies Swete, volume I (Cambridge, 1901), and CC BY-SA 4.0 (blob `7c6130fec1b1c1c1009b0a0bc888e82c0d235670`, SHA-256 `c69973e18bf87ba98e7fdef8ea0456a0d478b99b0291033da726f8acb648a484`). Both editions number 22, 23, 18 and 22 verses by chapter; each Greek verse has one paragraph. The lock credits the providers. The importer excludes exact WLC editorial notes about BHQ, including the vowel note at Ruth 3:4, without changing any running words.

## 1 Samuel source lock — 2026-12-07

The WLC source is `wlc/1Sam.xml` from the existing immutable OSHB revision `db6c5c9b46b8f39346f10915ddb1a70dcd429901` (Git blob `a098d99be40bc22a77a2abe646410b6f717fc788`, SHA-256 `960432732c22286b82d80b6b25af8d10dc5f2e82a4e5e48b2e3a1b1eea17f3cb`); its text is public domain and its annotations CC BY 4.0. The [First1KGreek 1 Kingdoms TEI](https://github.com/OpenGreekAndLatin/First1KGreek/blob/eb81494731fd632f582c4b94634127bdbd596b43/data/tlg0527/tlg011/tlg0527.tlg011.1st1K-grc1.xml) is Swete volume I (Cambridge, 1901), CC BY-SA 4.0 (blob `9325eeb4f57f620a708b99a7b0e18cffdb7b5da7`, SHA-256 `445a1d88e416260803f1a6f8e52df1110aa991456238f283ac7cc6af6d769089`). Keep native Greek numbering and differences rather than reading another witness into Swete. The second paragraph of Greek 1:28 contains only II, preserved as a source marker without lexical or English layers. Greek 1:21 retains the fused surface Σηλὼμτὴν with independently linked source components.

The duplicated chapter numeral II at the start of Swete 1 Kingdoms 2:1 is retained as a source heading, never an English word. Its distinct counterpart in native 1:28 paragraph 2 remains preserved there.

Swete 1 Kingdoms 5:8 retains the printed B marker outside the lexical layers. The VI at the close of 5:12 and repeated at 6:1 is the chapter heading, not a counted or translated word. The pinned Greek stops after the article in 5:12 and begins 6:1 with “months”; neither missing expression is reconstructed from the apparatus.

Swete 1 Kingdoms 6:21 and 7:1 retain the repeated printed chapter heading VII as nonlexical. Greek 6:21 ends with the fragment ἀνα- before the marker; the missing end of the request is not taken from the other edition.

The corrupt printed book title and VIII at the page break inside Swete 8:2, the printed Β at 8:3, and the duplicated IX at 8:21/9:1 remain in the source layer only. Swete 8:21 includes the Keis genealogy opening; 9:1 begins inside it. The native record boundaries and all running words remain intact.

Swete 9:27 contains the start of the oil anointing after Samuel’s address; 10:1 continues it with the phrase “upon his head.” The printed X at the close of 9:27 and on 10:1 is not a lexical word. No running verse content is moved from its pinned native reference.

In Swete 1 Kingdoms 11:11, the apparatus spilled into the Greek paragraph between the printed XI and page 566 is excluded by one exact hash of the affected paragraph suffix and four matching milestone tails. The printed XI remains a nonlexical source marker. The preceding Greek dispersal phrase and the words after the marginal B, including the fragment σαν, retain their native verse and are not reconstructed from the apparatus.

Swete 13:1 is explicitly empty and remains a native record with no derived words. The Greek 13:21 record includes 13:22–23 material and a closing line repeated in 14:1. The split Greek components in native 13:10–11 preserve the exact fused original spellings and separate independently addressable meanings.

Swete 1 Kingdoms 16:5 retains the standalone printed B as a nonlexical source marker. The three pieces of the verb in 16:10 retain their pinned surfaces and point to the same English action. The incomplete readings in 16:1 and 16:19 and Τυρίου in 16:14–15 are noted without replacing the pinned Greek.

Swete 1 Kingdoms 17 has 33 native Greek verses: 1–11, 32–49, and 51–54. The absent 12–31, 50, and 55–58 remain unmatched, not filled from another witness. Swete 17:7 retains the fused καὶἡ with distinct linked/omitted components; its broken forehead expression at 17:49 is read from two pinned source pieces. Unfinished clauses and unidentified fragments remain documented in the verse notes.

Swete 1 Kingdoms 18:1 is an empty native verse element and remains a source record without running words. The pinned Greek omits 18:2–5, 10–11, 17–19, and 30. Swete 18:28 ends with the fear clause corresponding to the start of Hebrew 18:29. Greek 18:25 retains the fused εκδικῆτοῦ with distinct source components.

Swete 1 Kingdoms 19:24 paragraph 2 preserves the standalone XX as a printed chapter heading without lexical layers. Both native paragraphs remain separate records. Greek 19:10's missing noun after the article and Greek 19:17's incomplete clause are not filled from WLC.

Swete 1 Kingdoms 20:1 retains the attached printed chapter number XX as nonlexical before the name Ioanthan. Swete 20:25 retains the fused ἐπὶτὴν with distinct components. Native Swete 20:43 has no same-number MT record and is kept as a closing correspondence continuation to represent the native boundary; its wording corresponds to the opening narrative of MT 21:1, not an extra verse in chapter 21.

Swete 1 Kingdoms 22:23 retains the standalone XXIII as nonlexical at the end of its native verse. The opening of the Keilah report appears immediately before that heading and continues in Greek 23:1; the separate source references are not renumbered. The broken wording in Greek 22:8, 22:18 and 22:20 remains documented but is not filled from Hebrew.

Swete 1 Kingdoms 23:1 retains the attached XXIII as a nonlexical marker before ἐν. The missing reporting verb in 23:2, the incomplete syntax or damaged surfaces in 23:6, 23:15–16 and 23:24–25, and the two actions at the threshing floors remain visible or noted without substituting Hebrew. Native Greek 23:12 contains only the confinement answer; Greek 23:18 begins with the close of the speech corresponding to Hebrew 23:17.

Swete 1 Kingdoms 24:2 retains the printed B as a nonlexical marker. The source keeps mixed-script place-name spellings, the incomplete cave description at 24:4 and the missing addressee and noun at 24:5, and the two adjacent Greek killing infinitives at 24:11. Greek 24:14 introduces a saying but contains no proverb about wickedness.

Swete 1 Kingdoms 25:28 retains the standalone V as a nonlexical marker; the distinct Greek fragment ια remains in the running source without a guessed English noun. Incomplete forms at 25:29, 25:34 and 25:40 are noted. The one native Swete 25:43 includes the material of WLC 25:44. WLC 25:3 retains the three components of the written form; the direct layer uses the pinned Calebite reading, while the literal layer preserves what the written components say.

Swete 1 Kingdoms 26 retains the broken wording at 26:5, 26:10, 26:12 and 26:23 without borrowing from WLC. Both petitions and the doubled preposition in 26:24 remain separately addressable. The positive guarding phrase at 26:16 and the night raven at 26:20 are the readings of the pinned Greek.

Swete 1 Kingdoms 27:8 retains a fragment between repeated prepositions before Gelampsour, with no supplied third people group. The garment form in 27:9 is shortened and notes explain its contextual reading. Greek 27:11 retains the first-person verb, distinct from the Hebrew third-person description.

WLC 1 Samuel 28:8 retains written קסומי and its linked Qere קָסֳמִי; an exact OSHB Yathir note is editorial and does not contribute verse words. Swete 28 preserves incomplete forms in 28:3–4, 28:8, 28:10–11, 28:15, 28:19–20 and 28:23. Both damaged pieces of the word for dreams at 28:6 link to that single English word, and the Hebrew Urim and Greek clear signs stay distinct.

Swete 1 Kingdoms 29:4 retains an incomplete possessive phrase and 29:8 an isolated ἑ before enemies. The Greek ending of 29:6 is positive, with no equivalent of the Hebrew negative. The descriptions in Greek 29:9–10 retain gaps and are not completed from WLC.

Swete 1 Kingdoms 30:1 names Keeila for the arrival and Sekelak for the burning. Greek 30:5 retains its incomplete capture form; the paired pieces in 30:6 and 30:10 link to stoning and four hundred respectively. Greek 30:21 reads Beana rather than Bosor and reverses who asks about peace. The longer and differently named closing list is allowed to stand without substitution.

In Swete 1 Kingdoms 31:8, the pinned surface ἐπαύριον,ἔρχονται has separately linked components. Greek 31:9 keeps the two printed pieces of the dispatch verb. The incomplete expressions in 31:3, 31:10–12 are not filled from Hebrew. Swete 31:13 includes the opening transition also present at 2 Kingdoms 1:1, retained here at its pinned native reference.

## 2 Samuel source lock — 2026-12-07

The [Open Scriptures Hebrew Bible WLC 2 Samuel](https://github.com/openscriptures/morphhb/blob/db6c5c9b46b8f39346f10915ddb1a70dcd429901/wlc/2Sam.xml) uses the same immutable revision and attribution as 1 Samuel (Git blob `ae33a1ca6871cbf2ce849b5bebb8056c26e3b495`, SHA-256 `e7793e141ed94eadbd2dfb23936abbb4062e81a7dcd41114a6e36644f50b8333`), with public-domain text and CC BY 4.0 annotations. The [First1KGreek 2 Kingdoms TEI](https://github.com/OpenGreekAndLatin/First1KGreek/blob/eb81494731fd632f582c4b94634127bdbd596b43/data/tlg0527/tlg012/tlg0527.tlg012.1st1K-grc1.xml) gives Swete volume I (Cambridge, 1901), CC BY-SA 4.0 (Git blob `2e4d121014e4b3a1a119c3930aabd0d04d5d0a6b`, SHA-256 `bfd1967042513a024858d5a15af9da9e783d8585f43cfda479c881ebd04662f1`). Both have 24 native chapters and 695 verse elements; Greek has two multi-paragraph verses, whose source boundaries are retained. The first Greek record repeats part of the transition at the end of native 1 Kingdoms 31:13; its own abbreviated ending and printed Β marker remain distinct. Preserve both native records.

The printed Β. inside Swete 2 Kingdoms 1:1 is nonlexical. The running place name there is truncated at Σεκ. The two fused Greek surfaces in 1:19 and 1:23 retain separate occurrence components; uncertain wording and the repetitions in 1:16, 1:21 and 1:24 are not replaced with the Hebrew.

Swete 2 Kingdoms 2:4 has two native paragraphs, both retained in the single correspondence span against Hebrew 2:4. The two fused surfaces in native 2:7 and 2:14 preserve separate components. Greek 2:22–23 divides the speech differently and contains gaps. Greek 2:32 includes the first part of the next sentence and retains the printed III as nonlexical, without moving any running words to 3:1.

Swete 2 Kingdoms 3:1 continues the sentence begun in native 2:32, with its attached III excluded from lexical layers. The standalone IV in 3:39 is likewise nonlexical. Joined source surfaces in 3:32–33 retain separate occurrence components. The named Greek speaker in 3:7 and the incomplete Greek constructions in 3:14 and 3:18 are not replaced with Hebrew readings.

Swete 2 Kingdoms 4:1 retains the printed IV as an attached nonlexical heading. The Greek gives Memphibosthe where the Hebrew calls him Saul’s son or Ish Bosheth, and retains the incomplete expressions at 4:4, 4:5, 4:7, 4:9 and 4:11. The doorkeeper’s account at 4:6 is distinct from the Hebrew, and the spring in 4:12 is not harmonized to the Hebrew pool.

WLC 2 Samuel 5:2, 5:8 and 5:24 preserve written forms and the linked OSHB Qere readings. Swete 2 Kingdoms 5 retains the isolated form after forty at 5:4, the separate fragments for craftsmen at 5:11, the incomplete clauses at 5:12–14, 5:17 and 5:23, and the extra names in 5:16. The Greek gives a dagger at 5:8, the grove of the weeping place at 5:24, and Gabaon and Gazera at 5:25; the Hebrew shaft, baca trees, Geba and Gezer remain distinct.

Swete 2 Kingdoms 6 retains the incomplete expressions in 6:2, 6:4–6, 6:10, 6:14–15, 6:17 and 6:19–20, including the article without an ark noun at 6:15. Swete 6:9 actually has Τυρίου, of Tyre. The Greek assembly count, dancing groups, garment, foods and wording of the exchange with Melchol remain distinct from WLC.

Swete 2 Kingdoms 7 retains the broken expressions in 7:10–12, 7:16 and 7:25, the distinct direction of the house-building claim at 7:11, and its shorter native 7:26. At 7:27 the two pieces of Almighty remain tied to one English term. The two joined surfaces at 7:28 retain identifiable occurrence components without changing the pinned source.

Swete 2 Kingdoms 8 has the second two-cord measure at 8:2, the explicit Euphrates at 8:3, the different chariot and horsemen totals, the added notices at 8:7–8, and Idoumaia and Gebelem rather than Aram and the Valley of Salt at 8:13. The printed parts of verbs in 8:2–3 and 8:5 are linked by occurrence, and ὀκτὼκαὶ at 8:13 has two components. Swete 8:18 distinguishes court chiefs from the Hebrew priests.

Swete 2 Kingdoms 9:1–2 retains separate lexical components within the joined surfaces μετ’αὐτοῦ and Σειβά;καὶ. The Greek names Amaer and Ameiel separately at 9:4–5, preserves the malformed repetition in 9:7, repeats the start of Seiba’s answer at 9:11, and ends its 9:12 with an article and no name. Greek 9:11 has the table of Daueid, distinct from WLC’s my table.

WLC 2 Samuel 10:9 preserves the written בישראל and the linked Qere ישראל. Swete 2 Kingdoms 10 retains the two joined forms at 10:3 and the other joined surfaces at 10:2, 10:4 and 10:13 with distinct occurrence components. Its repeated or incomplete clauses at 10:3, 10:6, 10:9 and 10:11 and its changes of person and number at 10:11, 10:14 and 10:17 are not harmonized to Hebrew. The Greek names Amalek where WLC names Maacah.

WLC 2 Samuel 11:1 preserves the marked spelling הַמַּלְאֿכִ֗ים. Direct English uses the annotated kings reading, while Literal keeps the written-form sense. The linked written and oral readings at WLC 11:24 are separately exported. Swete 2 Kingdoms 11 retains the different genealogy and long repeated speech at 11:21–22, the separate components of the joined words at 11:1, 11:22–23, and the first part of the following sentence before the standalone nonlexical XII at native 11:27.

Swete 2 Kingdoms 12:1 continues native 11:27 after the attached, nonlexical XII; its fourfold Hebrew versus sevenfold Greek contrast remains at 12:6. The Greek pardon verb at 12:13 uses two printed pieces; at 12:29 the extra μησεν is a fragment, not a second action. WLC 12:9, 12:20, 12:22, 12:24 and 12:31 export the distinct written and oral forms. Swete 12:30 names Melchol, and 12:31 has one group of iron instruments where WLC has two.

Swete 2 Kingdoms 13 retains the incomplete and repeated phrases at 13:1 and 13:15–16, the split sister at 13:2, wrist-length garment at 13:18–19, added material at 13:21, 13:27 and 13:34, and the joined conditional element at 13:28. WLC 13:8, 13:34 and 13:37 preserve written forms with separately exported Qere. Greek 13:39 explicitly says ceased; the difficult Hebrew verb is annotated independently.

WLC 2 Samuel 14:7, 14:11, 14:22 and 14:30 export the distinct written and oral forms. Swete 2 Kingdoms 14:14 has no negative in its final life and exile clauses, 14:17 reads sacrifices, and 14:27 preserves the incomplete wife clause and the name Abiathar. The native Greek has two days at 14:28 and adds the servants’ report at 14:30; the Hebrew written first person at 14:30 is not changed to the oral imperative.

WLC 2 Samuel 15:8, 15:20 and 15:28 separately export written and oral forms. Swete 2 Kingdoms 15 retains the joined surfaces at 15:8 and 15:30 and the two printed pieces of the verb in 15:5 and 15:8. Native 15:18 retains the longer procession and repeated troop descriptions, 15:20 retains its separate repetitions and explicit blessing, and 15:24 adds Baithar. The final conjunction at 15:37 stays at that reference before the nonlexical standalone XVI.

WLC 2 Samuel 16:2, 16:8, 16:10, 16:12 and 16:18 export the distinct written and oral forms. At 16:18 the Hebrew Direct renders the oral reading and the Literal retains the written negative. Swete 2 Kingdoms prints XVI attached at 16:1 and standalone XVII at 16:23; both are nonlexical. Swete has dates at 16:1–2, humiliation at 16:12, one acclamation at 16:16, and the first days at 16:23. The joined forms at 16:18 and 16:22 retain their separate components; the isolated lambda after house at 16:21 has no English equivalent.

WLC 2 Samuel 17:12 exports the written form and its linked oral reading separately. Swete 2 Kingdoms has an attached nonlexical XVII at 17:1 and initial nonlexical beta at 17:25. The broken proposal at 17:2, bride at 17:3, sow at 17:8, water expressions and the wording of 17:25 and 17:28–29 are preserved independently. The joined forms and the printed verb fragments do not transfer words across native boundaries.

WLC 2 Samuel 18:3, 18:8, 18:12, 18:13, 18:17, 18:18 and 18:20 export their written and oral readings. Swete 2 Kingdoms 18:6, 18:9, 18:14, 18:17–18 and 18:26 preserve the distinct locations, tree, actions, memorial wording and gate description. The printed verb fragments at 18:18 and 18:22 and the stray nu at 18:31 retain their individual occurrences. Swete 18:33 corresponds to WLC 19:1, not 18:32; the lament is paired at the next Hebrew chapter boundary under both native references.

WLC 2 Samuel 19:7, 19:19, 19:32 and 19:41 export their distinct written and oral readings; 19:20 retains the dotted departure verb. Swete 18:33 is paired with WLC 19:1. Its native 19:42 contains both WLC 19:43–44 exchanges and preserves attached ;43 and final XX as nonlexical marks. Swete's distinct notices, ferry language, grandson and nail-care readings, Barzillai narrative, and firstborn claim are not harmonized to the Hebrew.

WLC 2 Samuel 20:5, 20:8, 20:14, 20:23 and 20:25 export the distinct written and oral readings. Swete XX at 20:1 is nonlexical, and Ἰεσσαί.ἀνὴρ retains separate lexical components. The duplicated order at 20:4, joined sense of the two arrival fragments at 20:15, the longer proverb at 20:18, singular and repeated action at 20:22 and divergent official names at 20:23–26 remain distinct from WLC.

WLC 2 Samuel 21:4, 21:6, 21:9, 21:12, 21:16, 21:20 and 21:21 export their written and oral readings. At 21:12 one source note covers two adjacent written words and two oral words; all four upstream word IDs remain distinct in the export. Swete retains its distinct blame phrase at 21:1, Gabaon at 21:6, its additional report at 21:11, the different burial list and location at 21:14, and the independent names and locations at 21:18–21.

WLC 2 Samuel 22:8, 22:15, 22:23, 22:33, 22:34 and 22:51 separately export the written and oral readings. Swete retains its own death images, smoke in anger, the repeated Most High formula at 22:15, creator at 22:32, obedience at 22:36 and its distinct grammatical person and tense. Neither song is revised to match Psalm 18.
