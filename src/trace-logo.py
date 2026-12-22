"""Traces wwwroot/imagens/logo.jpg (337x97, grey box, reflection) into clean SVGs.
Needs Pillow + numpy. Output: redesign/assets/logo.svg, logo-white.svg, mark.svg, mark-white.svg"""
import numpy as np, os
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
im=np.asarray(Image.open(R+'/wwwroot/imagens/logo.jpg').convert('RGB')).astype(float)
BG=np.array([241,240,236.])
TOP=np.array([78,190,203.]); BOT=np.array([66,86,140.])
def alpha(x0,x1,y0,y1,g0,g1):
    r=im[y0:y1,x0:x1]; t=np.clip((np.arange(y0,y1)-g0)/(g1-g0),0,1)[:,None,None]
    fg=TOP*(1-t)+BOT*t; d=BG-fg
    return np.clip(((BG-r)*d).sum(2)/(d*d).sum(2),0,1)
K=8
def up(a):
    a=np.pad(a,2); h,w=a.shape
    b=np.asarray(Image.fromarray((a*255).astype('uint8')).resize((w*K,h*K),Image.BICUBIC)).astype(float)/255
    return b
def contours(f,l=.5):
    seg={}
    H,W=f.shape; g=f>l
    ys,xs=np.where((g[:-1,:-1]!=g[1:,:-1])|(g[:-1,:-1]!=g[:-1,1:])|(g[:-1,:-1]!=g[1:,1:]))
    def ip(y0,x0,y1,x1):
        a,b=f[y0,x0],f[y1,x1]; t=(l-a)/(b-a); return (x0+(x1-x0)*t,y0+(y1-y0)*t)
    for y,x in zip(ys,xs):
        c=g[y,x]*8+g[y,x+1]*4+g[y+1,x+1]*2+g[y+1,x]*1
        T=('h',y,x);B=('h',y+1,x);L=('v',y,x);Rr=('v',y,x+1)
        P={T:lambda:ip(y,x,y,x+1),B:lambda:ip(y+1,x,y+1,x+1),L:lambda:ip(y,x,y+1,x),Rr:lambda:ip(y,x+1,y+1,x+1)}
        m={1:[(B,L)],2:[(Rr,B)],3:[(Rr,L)],4:[(T,Rr)],5:[(T,L),(B,Rr)],6:[(T,B)],7:[(T,L)],8:[(L,T)],9:[(B,T)],10:[(L,B),(Rr,T)],11:[(Rr,T)],12:[(L,Rr)],13:[(B,Rr)],14:[(L,B)]}.get(int(c),[])
        for a,b in m: seg[a]=(P[a](),b)
    out=[]
    while seg:
        k=next(iter(seg)); pts=[]; 
        while k in seg: p,n=seg.pop(k); pts.append(p); k=n
        out.append(np.array(pts))
    return out
def dp(p,e):
    if len(p)<3: return p
    a,b=p[0],p[-1]; d=b-a; n=np.hypot(*d)
    q=np.abs(d[0]*(p[:,1]-a[1])-d[1]*(p[:,0]-a[0]))/n if n>1e-9 else np.hypot(*(p-a).T)
    i=int(q.argmax())
    return np.vstack([dp(p[:i+1],e)[:-1],dp(p[i:],e)]) if q[i]>e else np.array([a,b])
def smooth(p,n):
    for _ in range(n): p=(np.roll(p,1,0)+2*p+np.roll(p,-1,0))/4
    return p
def path(a,ox,oy,mina,sm,eps,l=.5,keep=None):
    d=''
    for c in contours(up(a),l):
        x,y=c[:,0],c[:,1]; A=abs((x*np.roll(y,-1)-y*np.roll(x,-1)).sum()/2)/K/K
        if A<mina: continue
        c=smooth(c,sm)/K-2+[ox,oy]+.5/K
        if keep and not keep(c): continue
        i=int(np.hypot(*(c-c.mean(0)).T).argmax()); c=np.roll(c,-i,0); c=np.vstack([c,c[:1]])
        c=dp(c,eps)[:-1]
        d+='M'+'L'.join(f'{px:.2f} {py:.2f}' for px,py in c)+'Z'
    return d
CX,CY,CR=62.7,50.1,30.3   # globe centre and radius, measured on the JPEG
land=path(alpha(18,97,6,95,10,90),18,6,3,5,.05,.66,lambda c:np.hypot(*(c-[CX,CY]).T).max()<29.4)
GRID=['M56.6 20.5Q63 48 70 79','M48.6 23.6Q45 49 54.4 78.6','M73.6 22.6Q84.5 47 77 76.6','M36.5 36.2Q60 44.5 78.6 25.8','M33.2 57.8Q62 53.6 92 43.2','M48.2 76.5Q62 58.5 87.6 66']
ARC='M57 14.5A36.4 36.4 0 1 0 76 84.4'
def globe(f):
    return f'<g fill="none" stroke="{f}"><circle cx="{CX}" cy="{CY}" r="{CR}" stroke-width="1.2"/><path stroke-width=".7" d="{"".join(GRID)}"/><path stroke-width="5.6" d="{ARC}"/><path stroke-width="8.6" d="M53.6 14.6l5.4-1.2M73.6 85.6l4.6-1.9"/></g><path fill="{f}" d="{land}"/>'
word=path(alpha(97,290,33,68,36,67),97,33,1.2,8,.045)
def svg(vb,parts,defs=''): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="Global Words">{defs}'+''.join(globe(f) if d is None else f'<path fill-rule="evenodd" fill="{f}" d="{d}"/>' for d,f in parts)+'</svg>'
gr=lambda i,a,b:f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="{a}" y2="{b}"><stop stop-color="#46bccb"/><stop offset="1" stop-color="#3f528b"/></linearGradient>'
D='<defs>'+gr('gwa',10,90)+gr('gwb',36,68)+'</defs>'
V='21 9 268 83'; M='21 8 74 84'
for n,vb,p,d in [('logo',V,[(None,'url(#gwa)'),(word,'url(#gwb)')],D),('logo-white',V,[(None,'#fff'),(word,'#fff')],''),('mark',M,[(None,'url(#gwa)')],D),('mark-white',M,[(None,'#fff')],'')]:
    s=svg(vb,p,d); open(f'{R}/redesign/assets/{n}.svg','w').write(s); print(n,len(s))
