from pathlib import Path
import re,sys
n=int(sys.argv[1]);r=Path('psalms-119-greek-refs.txt').read_text().split()
# Native order is the XML's order, not numeric sort. Only the two later
# digit omissions are explicitly reconciled for selecting this MT prefix.
mt={31:131,33:133}
print(' '.join(x for x in r if mt.get(int(x.split(':' )[-1]),int(x.split(':')[-1]))<=n))
