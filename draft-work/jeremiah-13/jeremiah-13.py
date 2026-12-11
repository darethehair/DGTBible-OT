from jeremiahhelper import chapter
p,R,hm,g,save=chapter(13)
tr={}
def H(n,*a,**k):
 hm(n,*a,trans=tr.get(n,''),**k)
 if n in (16,20):R[n]['mt']['export_readings']=True
def G(n,*a,**k):g(n,*a,ref=(13,n,None),**k)
H(1,'thus|said|Yahweh|to|me|go|and|you shall buy|for|yourself|a belt of|linen|and|you shall put|it|on|waist of|your|and|into the|water|not|you shall bring|it','1:Thus|3|2|4|5|,|“|6:Go|7|8:buy|9|10|12:a linen|11:belt|13|14:put|15|16|18:your|17:waist|,|19:but|22:do not|23:put|24|20:into|21|.”')
G(1,'these things|says|the Lord|go|and|get|for yourself|a belt|linen|and|put around|around|the|waist|of you|and|in|water|not|it will pass','1:Thus|2|3|:|“|4:Go|5|6|7|9:a linen|8:belt|10|11:put it|12|15:your|14|,|16:but|20:it shall|19|20:pass|17:through|18|.”',ov='4=βαδίζω V-AAM-2S|6=κτάομαι V-AMM-2S|8=περίζωμα N-ASN|9=λινοῦς A-ASN|11=περιτίθημι V-2AMM-2S|14=ὀσφύς N-ASF|20=διέρχομαι V-FMI-3S',omit='13=English possessive replaces article')
H(2,'and|I bought|[marks the object]|the|belt|according to|word of|Yahweh|and|I put|on|waist of|my','1:And|2|4|5|6|7:the word of|8|9|10|+it~English supplies the object|11|13:my|12:waist|.')
G(2,'and|I acquired|the|belt|according to|the|word|of the Lord|and|I put around|around|the|waist|of me','1:And|2|3|4|5|6|7|8|9|10:put|+it~English supplies the object|11|14:my|13|.',ov='2=κτάομαι V-AMI-1S|4=περίζωμα N-ASN|10=περιτίθημι V-AAI-1S|13=ὀσφύς N-ASF',omit='12=English possessive replaces article')
save()
