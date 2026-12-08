import json
import kingscompact as c
from kingscompact import make, forms, W
for slug,n in (('num',36),('deut',34),('josh',24),('judg',21),('ruth',4),('sam',31),('sam2-',24),('kgs1-',22),('kgs2-',4)):
 for i in range(1,n+1):
  p=W/f'greek-{slug}{i}.tsv'
  if p.exists():forms(p.read_text())
p=W/(W/'kings2-4-source-cache.txt').read_text().strip()
package=json.loads(p.read_text())
assert len(package['mt'])==44 and len(package['lxx'])==44 and not package['source_errors']
take_original=c.take
c.take=lambda ch,tv:package[tv] if ch==4 else take_original(ch,tv)
R={}
def h(n,*a,**k):
 R.setdefault(n,{})['mt']=make(4,'mt',n,*a,**k)
def g(n,*a,ref=None,**k):
 ref=ref or (4,n,None)
 label=f'{ref[0]}:{ref[1]}'+(f':p{ref[2]}' if ref[2] else '')
 row=make(4,'lxx',n,*a,source_ref=label,**k)
 row['source_ref']=ref
 r=R.setdefault(n,{})
 if 'lxx' in r:r.setdefault('lxx_continuations',[]).append(row)
 else:r['lxx']=row
h(1,'and|woman|one|from|wives of|sons of|the|prophets|cried out|to|Elisha|to|say|servant of|your|husband of|my|is dead|and|you|know|that|servant of|your|was|fearing|~object marker|Yahweh|and|the|creditor|came|to|take|~object marker|two|children of|my|for|himself|as the|servants','1:And|3:one|2:woman|4|+the|5|+the|6|7|8|9|10|11|,|12,13:saying|:|15:Your|14:servant|,|17|16:husband|,|18|,|19|20|21|22|24|23:servant|25|26|28|,|29|30|31|32|33|34|38|36|37:children|39|40|41:as|42|.')
h(2,'and|said|to|her|Elisha|what|shall I do|for|you|tell|to|me|what|there is|for|you|in the|house|and|she said|there is not|to|maidservant of|your|anything|in the|house|but|except|a flask of|oil','1:And|5|2|3|4|:|6:What|7|8|9|?|10:Tell|11|12|13|14:you have|17|18|.|19:And|20|:|24:Your|23:maidservant|21,22,25:has nothing|26|27|28,29:except|30|31|.',omit='15,16=second possessive encoded in “you have”',trans='15=lā|16=ḵî',notes='The written second-person feminine suffix and oral alternate are retained.')
h(3,'and|he said|go|ask|for|yourself|vessels|from|the|outside|from|with|all|neighbors of|your|vessels|empty|not|you shall make few','1:And|2|:|3:Go|,|4|5|6|7|8|+people|10:outside|11,12:from|13|15|14:neighbors|,|17|16|;|18:do not|19:get only a few|.',omit='9=article not used before adverbial exterior',trans='14=šəḵēnā|15=ḵî',notes='The WLC oral reading here retains its own form of “your neighbors.”')
h(4,'and|you shall go in|and|you shall shut|the|door|behind|you|and|behind|sons of|your|and|you shall pour|into|all|the|vessels|the|these|and|the|full one|you shall move aside','1:And|2|3|4|5|6|7|8|9|10|12|11:sons|,|13|14|15|16|20|18|,|21|24|22|23|.',omit='17,19=articles not repeated with demonstrative')
h(5,'and|she went|from|with|him|and|she shut|the|door|behind|her|and|behind|sons of|her|they|were bringing|to|her|and|she|was pouring','1:And|2|3,4:away from|5|6|7|8|9|10|11|12|13|15|14:sons|.|16:They|17|+the vessels|18|19|,|20|21|22|.',trans='22=mêṣeqeṯ',notes='The written and oral forms of the pouring verb remain distinguished.')
h(6,'and|it happened|when|filling of|the|vessels|and|she said|to|son of|her|bring|-ah|to|me|another|vessel|and|he said|to|her|there is not|still|a vessel|and|stopped|the|oil','1:And|2|3|5|6|4:were filled|,|7:then|8|9|11|10:son|:|12:Bring|14|15|16|17|.|18:And|19|20|21|:|22:There is no|23:other|24:vessel|.|25:And|27|28|26|.',omit='13=imperative ending not separately expressed')
h(7,'and|she came|and|she told|to|man of|the|God|and|he said|go|sell|~object marker|the|oil|and|pay|~object marker|debts of|your|and|you|sons of|your|you shall live|on the|remainder','1:And|2|3|4|5|+the|6|8|9|10|:|11:Go|,|12|14|15|16|17|20|19:debts|,|21|22|+and|24|23:sons|25:shall live|26|27|.',omit='7=article with divine title not repeated',trans='19=nišyê|20=ḵî|23=bānê|24=ḵî',notes='The two written and oral expressions for debts and sons are retained, with the oral conjunction rendered in Direct.')
for n in (2,3,5,7):R[n]['mt']['export_readings']=True
(W/'kings2-4-partial.json').write_text(json.dumps(dict(sorted(R.items())),ensure_ascii=False,indent=2)+chr(10))
