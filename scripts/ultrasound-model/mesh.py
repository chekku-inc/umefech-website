import numpy as np, sys
from multiprocessing import Pool
from baby import field
def par(p):
    with Pool() as P: return np.concatenate(P.map(field,np.array_split(p.astype('f4'),16)))
def nets(lo,hi,h):
    ax=[np.arange(l,u+h,h,dtype='f4') for l,u in zip(lo,hi)]; S=[len(a) for a in ax]
    # evaluate only near the surface, found on a coarse grid
    G=np.stack(np.meshgrid(*ax,indexing='ij'),-1)
    c=4; cg=G[::c,::c,::c]; fc=par(cg.reshape(-1,3)).reshape(cg.shape[:3])
    near=np.repeat(np.repeat(np.repeat(np.abs(fc)<h*c*1.9,c,0),c,1),c,2)[:S[0],:S[1],:S[2]]
    sh=np.zeros_like(near); 
    for dx in (0,c//2):
        sh|=np.roll(near,(-dx,-dx,-dx),(0,1,2))
    f=np.repeat(np.repeat(np.repeat(fc,c,0),c,1),c,2)[:S[0],:S[1],:S[2]].astype('f4').copy(); f[sh]=par(G[sh])
    V=f<0; e=[]; cnt=np.zeros([s-1 for s in S],'f4'); acc=np.zeros([s-1 for s in S]+[3],'f4')
    corners=[(i,j,k) for i in(0,1) for j in(0,1) for k in(0,1)]
    sl=lambda o:tuple(slice(x,s-1+x) for x,s in zip(o,S))
    for a in corners:
        for d in range(3):
            if a[d]: continue
            b=list(a); b[d]=1; fa,fb=f[sl(a)],f[sl(b)]; m=(fa<0)!=(fb<0); t=np.where(m,fa/np.where(m,fa-fb,1),0)
            for q in range(3): acc[...,q]+=m*(a[q]+(t if q==d else 0))
            cnt+=m
    act=cnt>0; idx=-np.ones(act.shape,int); idx[act]=np.arange(act.sum()); ijk=np.argwhere(act)
    P=(ijk+acc[act]/cnt[act][:,None])*h+np.array(lo); T=[]
    for d in range(3):
        o=[slice(1,s-1) for s in S]; o[d]=slice(0,S[d]-1); o2=list(o); o2[d]=slice(1,S[d]); A,B=V[tuple(o)],V[tuple(o2)]
        w=np.argwhere(A!=B)+np.array([0 if q==d else 1 for q in range(3)]); u,v_=[(1,2),(2,0),(0,1)][d]
        def at(du,dv): z=w.copy(); z[:,u]-=du; z[:,v_]-=dv; return idx[z[:,0],z[:,1],z[:,2]]
        q=np.stack([at(1,1),at(0,1),at(0,0),at(1,0)],1); s=V[w[:,0],w[:,1],w[:,2]]; q[~s]=q[~s][:,::-1]
        T+= [q[:,[0,1,2]],q[:,[0,2,3]]]
    return P,np.concatenate(T)
def finish(P):
    E=np.eye(3)*.18; g=np.stack([par(P+e)-par(P-e) for e in E],1); n=g/np.linalg.norm(g,axis=1)[:,None]
    for _ in range(2): P=P-n*par(P)[:,None]*.9
    # ambient occlusion: how open the space is around each point
    r=np.random.default_rng(1); D=r.normal(size=(18,3)); D/=np.linalg.norm(D,axis=1)[:,None]; ao=np.zeros(len(P)); W=0
    for d in D:
        s=np.sign(n@d); k=n*.9+d*s[:,None]; k/=np.linalg.norm(k,axis=1)[:,None]
        for t in (2.,5.,10.): ao+=np.clip(par(P+k*t)/(t*.75),0,1); W+=1
    return P,n,ao/W
if __name__=='__main__':
    P,T=nets((-74,-34,-26),(68,34,52),float(sys.argv[1])); print(len(P),len(T)); P,n,ao=finish(P); print(ao.min(),ao.mean()); np.savez('baby.npz',P=P,T=T,n=n,ao=ao)
