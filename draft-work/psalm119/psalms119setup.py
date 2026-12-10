from psalmshelper import chapter
p,R,h,G,save=chapter(119)
def g(n,*a,**k):
 assert n not in {19,51,*range(28,36)},n
 return G(n,*a,ref=(118,{131:31,133:33}.get(n,n),None),**k)
def native_spans():
 if 19 in R:
  R[18].update(mt_through=19,mapping_relation='span',mapping_provenance='Greek 118:18 contains four running lines, corresponding to Hebrew 119:18–19; there is no separate native Greek verse 118:19.')
 if 51 in R:
  R[50].update(mt_through=51,mapping_relation='span',mapping_provenance='Greek 118:50 has the comfort line from Hebrew 119:50 and wording about not turning aside corresponding in part to Hebrew 119:51. The Greek text has no separate native 118:51.')
 for n in range(28,36):
  if n in R:
   R[n].update(mapping_relation='unmatched',mapping_provenance='The pinned Swete running sequence goes from Hebrew-equivalent verse 27 to verse 36 without this passage. Native labels 31 and 33 occur later and correspond to Hebrew verses 131 and 133.')
def checkpoint():
 native_spans()
 save()
