"""Sculpts the baby of the ultrasound lesson as a signed-distance field (mm). x: head to feet, y: sides, z: up."""
import numpy as np
F=np.float32
def v(*a): return np.array(a,F)
def ln(a): return np.sqrt((a*a).sum(-1))
def ell(p,c,r,R=None):
    q=p-v(*c)
    if R is not None: q=q@R.T
    r=v(*r); k0=ln(q/r); k1=ln(q/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-6)
def cap(p,a,b,ra,rb=None):
    rb=ra if rb is None else rb; a=v(*a); b=v(*b); d=b-a; t=np.clip((p-a)@d/(d@d),0,1)
    return ln(p-a-t[:,None]*d)-(ra+(rb-ra)*t)
def smin(a,b,k):
    h=np.maximum(k-np.abs(a-b),0)/k; return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k): return -smin(-a,-b,k)
def chain(p,pts,rs,k=1.5):
    d=None
    for a,b,ra,rb in zip(pts[:-1],pts[1:],rs[:-1],rs[1:]):
        c=cap(p,a,b,ra,rb); d=c if d is None else smin(d,c,k)
    return d
def curve(ctrl,n):
    """Catmull-Rom through control points."""
    c=np.array(ctrl,float); c=np.r_[[2*c[0]-c[1]],c,[2*c[-1]-c[-2]]]; out=[]
    for i in range(1,len(c)-2):
        for t in np.linspace(0,1,n,endpoint=False):
            a,b,d,e=c[i-1:i+3]; out.append(.5*((2*b)+(-a+d)*t+(2*a-5*b+4*d-e)*t*t+(-a+3*b-3*d+e)*t**3))
    return np.array(out+[c[-2]])

HEAD=v(-43,0,9); PITCH=np.radians(33)
def head(p):
    s,c=np.sin(PITCH),np.cos(PITCH); q=p-HEAD
    f=q[:,0]*s+q[:,2]*c; u=-q[:,0]*c+q[:,2]*s; y=q[:,1]; a=np.abs(y)
    h=np.stack([f,a,u],1).astype(F)
    d=ell(h,(-3.5,0,6.5),(25.5,20.3,20.5))
    d=smin(d,ell(h,(7,0,-7),(14.5,15,15.5)),9)
    d=smin(d,ell(h,(11.4,8,-10),(9.2,8.8,8.4)),5)              # cheeks
    d=smin(d,ell(h,(16.2,0,-18),(4.6,5.2,4)),5)               # chin
    d=smin(d,ell(h,(16.8,7.2,4.4),(2.6,6.2,2.2)),6)           # brow
    d=smax(d,-ell(h,(22.6,7.6,-.8),(3.6,5.2,3.2)),4.5)              # socket
    d=smin(d,ell(h,(16.3,7.8,-1.5),(4.4,5.1,3.9)),2)        # closed lid
    lid=[(20.9-.075*(t-7.8)**2,t,-2.9-1.2*(1-((t-7.8)/4.6)**2)) for t in np.linspace(3.5,12.2,8)]
    d=smax(d,-chain(h,lid,[.12,.36,.42,.42,.42,.42,.34,.12],.2),.7)                     # lash line
    d=smin(d,cap(h,(19.4,0,1),(23.2,0,-5.6),1.5,2.1),3.4)     # nose
    d=smin(d,ell(h,(23.2,0,-6.1),(2.5,2.7,2.3)),1.6)
    d=smin(d,ell(h,(21.7,2.5,-7),(2,1.7,1.7)),1.1)
    d=smax(d,-ell(h,(23,1.35,-8.5),(.8,.65,.7)),.9)
    d=smax(d,-cap(h,(23,0,-9.2),(22.9,0,-11),.45),1.2)        # philtrum
    lip=lambda pts,rs: chain(h,pts,rs,.8)
    d=smin(d,lip([(20.9,0,-12),(20.7,1.5,-11.7),(18.9,4.6,-12.9)],[1.25,1.35,.6]),1)
    d=smin(d,lip([(20.4,0,-14.5),(19.9,2,-14.4),(18.6,4.2,-13.4)],[1.5,1.35,.6]),1)
    d=smax(d,-chain(h,[(22.2,0,-13.2),(21.6,2.2,-13),(19.2,4.6,-13.2)],[.34,.3,.1],.2),.6)
    d=smax(d,-ell(h,(21.4,0,-17),(1.3,3.6,.9)),2)             # fold under the lip
    t=np.radians(14); R=np.array([[np.cos(t),0,np.sin(t)],[.28,1,0],[-np.sin(t),0,np.cos(t)]],F)
    e=ell(h,(-3.2,19.2,-3.2),(4.6,2,6.6),R); e=smax(e,-ell(h,(-2.4,21.6,-2.8),(2.6,1.7,4.4),R),.9)
    e=smin(e,ell(h,(-1.2,19.6,-3.6),(1.3,1.3,1.5)),.8); e=smin(e,ell(h,(-1.8,18.4,-9),(1.9,1.5,2)),1.2)
    return smin(d,e,1.4)
def torso(p):
    q=p.copy(); q[:,1]=np.abs(q[:,1])
    d=ell(q,(-7,0,2.4),(19,16,15.6)); d=smin(d,ell(q,(12,0,5.6),(20,18.4,18)),10)
    d=smin(d,ell(q,(31,0,4),(13.5,14.5,13)),9)
    d=smin(d,ell(q,(34,6.6,-1),(10.5,8.4,9.4)),4)             # buttocks
    d=smin(d,ell(q,(-16,11,3),(8.5,8,8)),8)                   # shoulders
    d=smin(d,cap(p,(-20,0,3.5),(-34,0,5),9.4,10.5),7)         # neck
    return d
def hand(p,wrist,dirn,palm,thumb,curl):
    """Fingers bend from `dirn` towards `palm`; the thumb side is `thumb`."""
    n=lambda a: np.array(a,float)/np.linalg.norm(a)
    d=n(dirn); w=np.array(palm,float); w=n(w-d*(w@d)); s=np.cross(d,w); s*=np.sign(s@np.array(thumb,float)); W=np.array(wrist,float)
    P=lambda a,b,c: tuple(W+d*a+s*b+w*c)
    R=np.stack([d,s,w]).astype(F)
    o=ell(p,P(5,0,0),(5.4,4.7,2.7),R); o=smin(o,cap(p,P(-1,0,0),P(2,0,0),3.5,3.5),2.5)
    for i,(b,L) in enumerate([(3.4,1),(1.2,1.1),(-1.1,1.03),(-3.2,.84)]):
        a=0; pt=np.array([8.4-abs(b)*.18,b,-.3]); pts=[P(*pt)]
        for l,c in zip((4.1,2.9,2.3),(.35,.8,.75)):
            a+=c*curl; pt=pt+np.array([np.cos(a)*l*L,b*.03,np.sin(a)*l*L]); pts.append(P(*pt))
        o=smin(o,chain(p,pts,[1.6,1.5,1.4,1.22],.5),.7)
    return smin(o,chain(p,[P(2.5,3.2,.6),P(6,5.6,2.4),P(9,4.8,4.2),P(11,3.4,5)],[2,1.7,1.5,1.3],.6),1.2)
def foot(p,ankle,toe,sole,inner,size=1.22):
    n=lambda a: np.array(a,float)/np.linalg.norm(a)
    d=n(toe); w=np.array(sole,float); w=n(w-d*(w@d)); s=np.cross(d,w); s*=np.sign(s@np.array(inner,float)); A=np.array(ankle,float)
    q=((p-A.astype(F))/size)@np.stack([d,s,w]).astype(F).T
    o=smin(ell(q,(-2.6,0,2.4),(4.4,3.7,4.2)),cap(q,(-1,0,.2),(8.5,.3,2.6),3.7,2.9),4)
    o=smin(o,cap(q,(9.6,2.1,3),(10,-2.3,3.3),2.6,2.1),3)
    o=smax(o,-ell(q,(3.6,2.6,7.4),(4.4,2.6,1.9)),2.5)         # arch
    for b,l,r in [(3.1,14.6,1.75),(.95,14.3,1.3),(-.95,13.7,1.2),(-2.6,12.9,1.1),(-4,11.9,1.02)]:
        o=smin(o,cap(q,(10,b*.92,3),(l,b,2.7),r,r),.5)
    return o*size
def limb(base,d,at,near,far,p,span=16):
    """Blends a limb softly at its joint and only touches the body elsewhere."""
    t=np.clip((ln(p-v(*at))-span*.6)/span,0,1); return smin(base,d,(near+(far-near)*t).astype(F))
def cord():
    c=curve([(15,1,20),(13,6,27),(20,15,25.5),(20,24,16),(8,28,4),(16,23,-8),(24,12,-13)],22); n=len(c)
    T=np.gradient(c,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; A=np.cross(T,[.3,.1,1]); A/=np.linalg.norm(A,axis=1)[:,None]; B=np.cross(T,A)
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))]
    return [c+np.cos(s*.62+o)[:,None]*A*1.05+np.sin(s*.62+o)[:,None]*B*1.05 for o in (0,np.pi)]
CORD=cord()
def body(p,with_cord=False):
    p=p.astype(F); d=smin(torso(p),head(p),3.2)
    for y,knee,ankle,toe in [(1,(19,15.5,37),(44,1.5,32),(1,-.35,.42)),(-1,(20,-15.5,34),(44,-1.5,21),(1,.3,.3))]:
        L=chain(p,[(31,y*8.5,6),knee,ankle],[10.2,7,4],3)
        L=smin(L,ell(p,((knee[0]+ankle[0])/2-3,(knee[1]+ankle[1])/2,(knee[2]+ankle[2])/2-1.5),(9,5.6,5.6)),5)
        L=smin(L,foot(p,ankle,toe,(.35,0,-1),(0,-y if y>0 else 1,0)),2.4)
        d=limb(d,L,(31,y*8.5,6),7,.7,p,14)
    for y,elbow,wrist,h in [(1,(2.5,20.5,13),(-9.5,10.5,28),((-.75,-.42,.32),(-.3,-.55,-.75),(-.5,.1,.6),1.05)),(-1,(4,-20.5,11),(.5,-10,24.5),((-.62,.72,.12),(-.2,-.1,-1),(-1,-.3,0),.62))]:
        a=chain(p,[(-15.5,y*14,5),elbow],[6.7,5.4],2); a=smin(a,cap(p,elbow,wrist,5.1,3.3),3)
        a=smin(a,hand(p,wrist,*h),1.6)
        d=limb(d,a,(-15.5,y*14,5),7,.7,p,12)
    if with_cord:
        for c in CORD: d=smin(d,chain(p,c,[1.35]*len(c),.3),.6)
    return d
def field(p,n=60000):
    return np.concatenate([body(p[i:i+n]) for i in range(0,len(p),n)])
