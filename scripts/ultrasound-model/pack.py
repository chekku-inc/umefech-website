import numpy as np,struct,json,sys
from mesh import par
src,dst=sys.argv[1:3]; raw=open(src,'rb').read(); hl=struct.unpack('<I',raw[:4])[0]; meta=json.loads(raw[4:4+hl]); buf=raw[4+hl:]; out=b''; new={}
def add(b):
    global out
    out+=b'\0'*(-len(out)%4); o=len(out); out+=b; return o
for k,m in meta.items():
    if k in('baby','sdf'): continue
    new[k]={**m,'p':add(buf[m['p']:m['p']+m['c']*8]),'q':add(buf[m['q']:m['q']+m['c']*4]),'i':add(buf[m['i']:m['i']+m['n']*m['w']])}
d=np.load('baby.npz'); n=len(d['P']); assert n<65536; pos=np.zeros((n,4),'<i2'); pos[:,:3]=np.round(d['P']*50); nor=np.zeros((n,4),'i1'); nor[:,:3]=np.round(d['n']*127); nor[:,3]=np.round(d['ao']*127)
new['baby']={'n':d['T'].size,'c':n,'p':add(pos.tobytes()),'q':add(nor.tobytes()),'i':add(d['T'].astype('<u2').tobytes()),'w':2}
D=(80,36,44); lo=(-78,-36,-28); hi=(82,36,60); g=[np.linspace(a,b,s) for a,b,s in zip(lo,hi,D)]; Z,Y,X=np.meshgrid(g[2],g[1],g[0],indexing='ij')
f=par(np.stack([X,Y,Z],-1).reshape(-1,3)); new['sdf']={'p':add(np.clip(np.round(128+f*8),0,255).astype('u1').tobytes()),'d':list(D)}
h=json.dumps(new,separators=(',',':')).encode(); h+=b' '*(-len(h)%4); open(dst,'wb').write(struct.pack('<I',len(h))+h+out); print(len(out))
