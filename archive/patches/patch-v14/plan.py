import json,re,math,sys,itertools
s=open('/tmp/w/v14.js').read()
LAY=json.loads(re.search(r'const LAY=(\{.*?\});\n',s,re.S).group(1))
OL='ABCDEFGHIJKLMN';OTY=dict(A='stronghold',B='strongholdB',C='large',D='large',E='small',F='small',G='heavy',H='heavy',I='light',J='light',K='light',L='sterr',M='sterr',N='sterr')
g=LAY['g'];WALL=set();LOW=[]
for i in range(0,len(g),6):
    x0,y0,x1,y1,t,pc=g[i:i+6]
    if t in(1,2):
        for x in range(x0,x1):
            for y in range(y0,y1):WALL.add((x,y))
    if t==0 and OTY[OL[pc]] in('heavy','light','sterr'):LOW.append((x0/4,y0/4,x1/4,y1/4))
BR=0.79
def hitwall(x,y,r=BR*0.8):
    for gx in range(math.floor((x-r)*4),math.floor((x+r)*4)+1):
        for gy in range(math.floor((y-r)*4),math.floor((y+r)*4)+1):
            if (gx,gy) not in WALL:continue
            cx,cy=gx/4+.125,gy/4+.125;dx=max(abs(x-cx)-.125,0);dy=max(abs(y-cy)-.125,0)
            if math.hypot(dx,dy)<r-0.05:return True
    return False
def hitlow(x,y,r=BR):
    for x0,y0,x1,y1 in LOW:
        dx=max(x0-x,0,x-x1);dy=max(y0-y,0,y-y1)
        if math.hypot(dx,dy)<r-0.05:return True
    return False
def segok(a,b,foes,extra):
    n=max(1,math.ceil(math.dist(a,b)/0.1))
    for k in range(n+1):
        x=a[0]+(b[0]-a[0])*k/n;y=a[1]+(b[1]-a[1])*k/n
        if hitwall(x,y) or hitlow(x,y):return False
        if x<BR or y<BR or x>30-BR or y>22-BR:return False
        for f in foes:
            if math.hypot(f[0]-x,f[1]-y)-2*BR<=1.0:return False
        for e in extra:
            if not e(x,y):return False
    return True
C=lambda v:math.ceil(v-0.005)
def plan(start,goal,mx,foes=(),gr=0.6,step=0.1,extra=(),endok=None,n2=True):
    best=[]
    ends=[(goal[0]+i*step,goal[1]+j*step) for i in range(-int(gr/step),int(gr/step)+1) for j in range(-int(gr/step),int(gr/step)+1)]
    ends=[e for e in ends if math.dist(e,goal)<=gr and (endok is None or endok(*e))]
    ends.sort(key=lambda e:math.dist(e,goal))
    for e in ends:
        if C(math.dist(start,e))<=mx and segok(start,e,foes,extra):return ('1',e,C(math.dist(start,e)))
    if not n2:return None
    for e in ends[:60]:
        for wx in [x*0.25 for x in range(4,117)]:
            for wy in [y*0.25 for y in range(4,85)]:
                w=(wx,wy);c=C(math.dist(start,w))+C(math.dist(w,e))
                if c<=mx and math.dist(start,w)>0.3 and segok(start,w,foes,extra) and segok(w,e,foes,extra):return('2',w,e,c)
    return None
