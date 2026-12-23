/*
 * Shaders for the ultrasound lesson. FS draws the transducer and the baby. FF simulates the slice: it
 * samples the baby's signed-distance volume and turns each surface into an echo, seen from the beam.
 * Distances are in millimetres.
 */
export const BEAMS = 48, ARC = .541, R0 = 60, R1 = 180, TOP = 148; // fan: beams, half angle, radii and arc center height

export const VS = `#version 300 es
layout(location=0) in vec4 p; layout(location=1) in vec4 n; uniform mat4 V; uniform mat4 M; uniform float S; out vec3 w; out vec3 k; out vec3 l; out float open_;
void main(){ open_=n.w; l=p.xyz*S; vec4 q=M*vec4(l,1.); w=q.xyz; k=mat3(M)*n.xyz; gl_Position=V*q; }`;
const FIELD = `uniform highp sampler3D F; const vec3 A=vec3(-78.,-36.,-28.), B=vec3(82.,36.,60.), D=vec3(80.,36.,44.);
float sd(vec3 p){ vec3 u=(p-A)/(B-A); vec3 c=clamp(u,0.,1.); return (texture(F,(c*(D-1.)+.5)/D).r*255.-128.)/8.+length((u-c)*(B-A)); }`;
export const FS = `#version 300 es
precision highp float; precision highp sampler3D; in vec3 w; in vec3 k; in vec3 l; in float open_; out vec4 o; uniform vec3 C, eye; uniform float a, glow, skin, gloss, ghost; uniform vec4 P; ${FIELD}
void main(){ if(P.w<900. && (dot(w,P.xyz)-P.w)*(ghost>.5&&skin>.5?-1.:1.)<0.) discard;
 vec3 n=normalize(k), e=normalize(eye-w); if(dot(n,e)<0.) n=-n; vec3 L=normalize(vec3(-.45,-.6,.75)), H=normalize(L+e);
 float f=pow(1.-max(dot(n,e),0.),2.5);
 if(ghost>.5){ o=vec4(mix(C,vec3(.72,.86,.95),.6)*(.35+f), a*(.1+.75*f)); o.rgb*=o.a; return; }
 float d=max(dot(n,L),0.), b=.5+.5*n.z; vec3 c=C*(d*.85+.22+.28*b)+gloss*pow(max(dot(n,H),0.),42.)*vec3(.8,.9,1.);
 if(skin>.5){ // soft skin: wide wrap light, baked occlusion that turns warm, and a little light through thin parts
  float ao=clamp(open_,0.,1.), wr=clamp(dot(n,L)*.55+.45,0.,1.), sky=.5+.5*n.z;
  c=mix(vec3(.42,.16,.11),vec3(1.,.77,.62),clamp(wr*.85+sky*.15,0.,1.)*mix(.5,1.,ao)); c*=mix(vec3(.78,.6,.55),vec3(1.),ao);
  c+=vec3(.34,.17,.11)*f*(.35+.65*ao)+.07*pow(max(dot(n,H),0.),18.)*ao; }
 o=vec4(c+f*.12*vec3(.5,.7,.9)*(1.-skin)+glow*vec3(.95,.55,.15),1.)*a; }`;
export const FV = `#version 300 es
layout(location=0) in vec2 g; uniform mat4 V; uniform vec4 T; uniform vec4 box; uniform float flat_; out vec3 w; out vec2 h;
void main(){ float t=(g.x*2.-1.)*${ARC}, r=mix(${R0}.,${R1}.,g.y); vec2 c=vec2(sin(t)*r,${TOP}.-cos(t)*r); h=vec2(t,r);
 w=vec3(T.x*c.x-T.y*T.z, T.y*c.x+T.x*T.z, c.y);
 gl_Position=flat_>.5?vec4(box.x+c.x/93.*box.z, box.y+(c.y-30.)/64.*box.w,0.,1.):V*vec4(w,1.); }`;
export const FF = `#version 300 es
precision highp float; precision highp sampler3D; in vec3 w; in vec2 h; out vec4 o; uniform float a, pulse, now, flat_; uniform float hit[${BEAMS}]; uniform vec4 T; ${FIELD}
float r1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(r1(i),r1(i+vec2(1,0)),f.x),mix(r1(i+vec2(0,1)),r1(i+vec2(1,1)),f.x),f.y); }
void main(){ float r=h.y; vec2 q=vec2(h.x*150.,r*1.15); float sp=vn(q)*.6+vn(q*2.1+7.)*.4; sp=pow(sp,1.6)*1.7;
 vec3 beam=normalize(vec3(T.x*sin(h.x),T.y*sin(h.x),-cos(h.x))); float d=sd(w), e=1.2;
 vec3 g=normalize(vec3(sd(w+vec3(e,0,0))-d,sd(w+vec3(0,e,0))-d,sd(w+vec3(0,0,e))-d)+1e-5); float face=abs(dot(g,beam));
 float u=(length((w-vec3(3.,0.,17.))/vec3(97.,51.,57.))-1.)*52.;
 float c=.015+.03*sp;                                                    // fluid
 c=mix(c,(.22+.09*sin(w.z*.3+vn(w.xy*.05)*6.))*sp+.07,smoothstep(-1.,1.,u)); c+=exp(-u*u/2.6)*.5*(.4+.6*sp);
 float in_=smoothstep(.5,-.8,d); c=mix(c,(.3+.12*vn(q*.16))*sp+.05,in_);
 c+=exp(-d*d/1.5)*(.25+.95*pow(face,1.4))*(.5+.6*sp);
 vec3 hd=w-vec3(-50.4,0.,9.6); vec3 hp=vec3(hd.x*.545+hd.z*.839,hd.y,hd.z*.545-hd.x*.839)/vec3(25.5,20.3,20.5); float hr=length(hp), sk=(hr-.9)*22.;
 if(w.x<-26.){ float m=smoothstep(-26.,-31.,w.x); c=mix(c,.08*sp+.03,in_*smoothstep(1.,-2.,sk)*m); c+=exp(-sk*sk/1.6)*(.35+.9*face)*.8*in_*m;
  c+=exp(-w.y*w.y/.7)*.42*smoothstep(-2.,-5.,sk)*m*sp; vec2 v=vec2(abs(w.y)-7.,(w.z-9.6)*.5); c+=exp(-dot(v,v)/7.)*.32*sp*smoothstep(-1.,-4.,sk)*m; }
 float yc=2.6-.0063*(w.x+2.)*(w.x+2.); vec2 sv=vec2(w.y*.55,w.z+yc+6.); c+=exp(-dot(sv,sv)/2.4)*(.55+.45*sin(w.x*1.5))*step(-24.,w.x)*step(w.x,38.)*.95;
 float bt=1.+.12*sin(now*14.6)*exp(-2.*fract(now*2.32)); float hh=length((w-vec3(-6.,2.,3.))*vec3(1.,1.1,1.))/(6.*bt); c=mix(c,.03,smoothstep(1.,.75,hh)*.9); c+=exp(-pow((hh-1.05)*5.,2.))*.3*sp;
 c*=mix(1.12,.74,(r-${R0}.)/${R1 - R0}.); c=clamp(c,0.,1.); c=pow(c,.85);
 vec3 col=c*vec3(.93,.98,1.04); float al=1.;
 if(pulse>=0.){ float x=(h.x/${ARC}+1.)*.5*${BEAMS - 1}.; int i=int(clamp(x,0.,${BEAMS - 2}.)); float H=mix(hit[i],hit[i+1],fract(x));
  float shown=smoothstep(2.*H-pulse+3.,2.*H-pulse-3.,2.*H-r)*step(r,pulse); shown=smoothstep(r+(r-${R0}.)-2.,r+(r-${R0}.)+4.,pulse); col*=mix(.16,1.,shown);
  float W=0.; for(int j=0;j<3;j++){ float dd=r-pulse+float(j)*5.; W+=exp(-dd*dd/1.7)*(1.-float(j)*.27);} col+=W*vec3(.45,.95,.88);
  float back=2.*H-pulse; if(H<175.&&pulse>H){ float E=0.; for(int j=0;j<2;j++){ float dd=r-back-float(j)*5.; E+=exp(-dd*dd/1.7)*(1.-float(j)*.35);} col+=E*vec3(1.,.62,.2); }
 }
 float ed=smoothstep(${ARC},${ARC - .012},abs(h.x))*smoothstep(${R1}.,${R1 - 1}.,r)*smoothstep(${R0}.,${R0 + 1}.,r);
 col=mix(vec3(.52,.78,.74)*(1.-flat_*.6),col,ed); o=vec4(col,1.)*a*al; }`;
