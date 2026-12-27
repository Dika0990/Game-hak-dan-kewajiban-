// 52 avatar voxel mengikuti gambar acuan
(()=>{
const T3=window.THREE,gudang={};
const bulat=(w,h,d,k)=>{const id=[w,h,d,k].join();if(gudang[id])return gudang[id];const g=new T3.BoxGeometry(w,h,d,3,3,3).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal,e=Math.min(w,h,d)*k,v=new T3.Vector3(),c=new T3.Vector3();
for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.set(Math.max(e-w/2,Math.min(w/2-e,v.x)),Math.max(e-h/2,Math.min(h/2-e,v.y)),Math.max(e-d/2,Math.min(d/2-e,v.z)));v.sub(c).normalize();n.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(e).add(c);p.setXYZ(i,v.x,v.y,v.z)}return gudang[id]=g};
window.PEMAHAT=(k=.32)=>{const isi=new Map(),kotak=(w,h,d,col,x,y,z,par)=>{const o={w,h,d,col,x,y,z,rotation:{x:0,z:0}};if(!isi.has(par))isi.set(par,[]);isi.get(par).push(o);return o};
const selesai=()=>{for(const [par,list] of isi){const P=[],N=[],C=[],m=new T3.Matrix4(),eu=new T3.Euler(),cl=new T3.Color();for(const o of list){const g=bulat(o.w,o.h,o.d,k).clone();m.makeRotationFromEuler(eu.set(o.rotation.x,0,o.rotation.z)).setPosition(o.x,o.y,o.z);g.applyMatrix4(m);cl.set(o.col);for(const v of g.attributes.position.array)P.push(v);for(const v of g.attributes.normal.array)N.push(v);for(let i=0;i<g.attributes.position.count;i++)C.push(cl.r,cl.g,cl.b);g.dispose()}
const g=new T3.BufferGeometry();[['position',P],['normal',N],['color',C]].forEach(([n,a])=>g.setAttribute(n,new T3.Float32BufferAttribute(a,3)));g.userData.kotak=list;par.add(new T3.Mesh(g,new T3.MeshLambertMaterial({vertexColors:true})))}};return{kotak,selesai}};
const O=0xf28c28,W=0xf5f5f5,P=0xf06595,PU=0x8e5bd0,B=0x3b82d6,G=0x4fae4a,Y=0xffcf33,R=0xd92b2b,N=0x2f4a78,D=0x34343c,C=0x6b3f26,H=0x3a2620,BL=0xe8c172,T=0x52b9c4,S=0x9aa3ad,K=0x1b1b20,OR=0x2f6b3a;
// [rambut, warnaRambut, baju, bawahan, warnaBawah, sepatu, {tambahan}]
const c=(r,w,a,t,b,s,o={})=>[r,w,a,t,b,s,o];
const L=[
c('s',C,W,'c',O,B,{topi:'capb',tc:O,overall:O,kecil:1}),c('l',C,W,'h',P,P,{kaca:P}),c('l',H,B,'r',B,B,{topi:'pita',tc:B}),c('s',C,W,'c',G,W,{topi:'cap',tc:G}),c('s',C,W,'h',N,PU,{topi:'mahkota',tc:PU,kecil:1}),
c('s',H,W,'c',N,W,{topi:'head',tc:Y}),c('s',C,W,'c',D,C,{topi:'tinggi',tc:O,dasi:O}),c('l',C,W,'h',P,P,{gelap:P}),c('s',C,W,'c',N,K,{topi:'polisi',tc:N}),c('s',C,W,'h',N,G,{topi:'mahkota',tc:G,kecil:1}),
c('s',C,W,'c',N,PU,{topi:'head',tc:PU}),c('s',C,W,'c',D,K,{topi:'tinggi',tc:Y}),c('l',C,W,'h',B,O,{gelap:O}),c('l',C,W,'r',P,P,{topi:'bando',tc:P}),c('s',C,W,'c',N,W,{topi:'pesta',tc:B}),
c('a',G,W,'c',D,W,{kulit:0x8a5434}),c('s',C,W,'c',D,K,{topi:'tinggi',tc:PU}),c('s',H,W,'c',N,O,{gelap:Y,kulit:0x8a5434}),c('l',C,O,'r',O,O,{topi:'bando',tc:O}),c('l',H,W,'r',P,P,{topi:'pesta',tc:P}),
c('p',B,B,'h',B,B),c('s',C,W,'c',0x2e5d68,G,{kaca:G}),c('l',H,W,'r',PU,PU,{topi:'pita',tc:PU}),c('s',C,W,'c',N,W,{topi:'cap',tc:Y}),c('l',C,0xfff1cf,'r',O,O,{topi:'pesta',tc:O}),
c('b',0xf48fb1,W,'r',P,P,{kecil:1}),c('l',C,W,'r',D,B,{kaca:B,jaket:B}),c('l',C,W,'r',G,G,{topi:'pita',tc:G}),c('s',C,W,'c',N,PU,{topi:'cap',tc:PU}),c('s',C,W,'c',OR,C,{topi:'mahkota',tc:Y}),
c('l',H,W,'c',N,O,{topi:'head',tc:O}),c('s',C,W,'c',D,C,{topi:'tinggi',tc:P}),c('b',C,W,'r',P,P,{topi:'jepit',tc:P}),c('b',C,W,'c',N,C,{topi:'cap',tc:C,depan:W}),c('p',C,W,'r',PU,PU,{topi:'mahkota',tc:Y}),
c('n',C,O,'c',G,R,{badut:1}),c('n',K,K,'c',K,K,{topi:'ninja',pedang:1}),c('s',C,W,'c',D,K,{jas:1,stetos:1}),c('b',C,T,'c',T,W,{topi:'suster'}),c('s',C,W,'c',N,C,{overall:B,kunci:1}),
c('s',C,W,'c',D,K,{topi:'koki',dasi:R}),c('s',C,N,'c',N,K,{topi:'polisi',tc:0x22325c,lencana:1}),c('b',H,R,'c',R,K,{topi:'damkar',garis:1}),c('s',C,0xb5533c,'c',B,C,{topi:'jerami',overall:B,janggut:1}),c('n',C,W,'c',W,S,{topi:'astro'}),
c('l',BL,0xf58fb0,'g',0xf7a8c0,P,{topi:'mahkota',tc:Y}),c('s',C,N,'c',N,C,{topi:'diadem',emas:1}),c('s',C,R,'g',R,K,{topi:'mahkota',tc:Y,janggut:1,raja:1,besar:1}),c('p',C,PU,'g',PU,PU,{topi:'mahkota',tc:Y}),c('a',0xe9e9ee,0x7a5a3a,'c',D,C,{jas:1,kaca:K,kumis:1}),
c('n',S,S,'c',S,D,{topi:'ksatria'}),c('b',BL,0xbdefff,'r',0xf8c8ee,W,{sayap:1,tongkat:1}),
c('l',C,0xf2b43c,'c',D,W,{topi:'kupluk',tc:C}),c('s',H,R,'c',N,R,{topi:'capb',tc:N,jaket:R}),c('a',H,W,'c',0xbfa97a,R,{topi:'head',tc:S,jaket:B,kulit:0xa66b45}),c('s',H,D,'c',N,K,{jaket:K,jambul:1}),
c('l',C,0xfff4dc,'r',0xfff4dc,C,{topi:'jerami',motif:O}),c('b',C,T,'c',N,K,{jaket:0xb9a58c,kaca:K,tas:C}),c('p',H,0x8c2f2f,'r',0x8a5424,0x8c2f2f,{motif:Y}),c('s',K,0x8a5a2b,'c',K,K,{topi:'peci',motif:0xd9a45a,kulit:0xb9784f}),
c('s',H,W,'c',N,K,{jaket:N,dasi:B,koper:C}),c('b',C,W,'c',N,C,{overall:B,topi:'baret',motif:O}),c('p',0xd8d8de,0xd9b98a,'r',0x7c5a7c,C,{kaca:D,syal:0x9a4a3a}),c('s',0xd8d8de,0x7a5a3a,'c',0x5a4632,C,{kaca:D,janggut:1,topi:'cap',tc:0x7a5a3a,tongkat2:1}),
c('b',H,N,'r',N,K,{dasi:R,tas:PU}),c('s',H,N,'c',N,W,{dasi:R,tas:G,topi:'cap',tc:N}),c('s',C,W,'h',N,R,{jaket:N,ikat:R}),c('s',H,N,'c',N,0xc98a2e,{topi:'helm',tc:Y,rompi:O,kulit:0xb9784f}),
c('p',C,W,'c',D,C,{celemek:G,topi:'jerami'}),c('s',H,G,'c',D,G,{topi:'cap',tc:G,tas:G,kulit:0x8a5434}),c('s',C,0x6f9bd1,'c',N,K,{celemek:0x7a4a24,janggut:1}),c('p',C,W,'c',D,C,{jas:1,kaca:T})];
window.AVDATA=L;window.AVATAR3D=(kotak_,g,i,Grup)=>{const alat=PEMAHAT(),kotak=alat.kotak;const [r,w,a,t,b,s,o]=L[i],kl=o.kulit||0xf2c097;
const x=(W_,H_,D_,col,X,Y_,Z,p=g)=>kotak(W_,H_,D_,col,X,Y_,Z,p);
const grup=(X,Y_,p=g)=>{const q=new Grup();q.position.set(X,Y_,0);p.add(q);return q};
g.kaki=[-.19,.19].map(d=>{const q=grup(d,.8);x(.28,t=='c'?.64:.3,.32,b,0,t=='c'?-.32:-.15,0,q);if(t!='c')x(.24,.36,.26,kl,0,-.48,0,q);x(.3,.16,.42,s,0,-.72,.04,q);return q});
x(.7,.72,.42,a,0,1.16,0);
if(t=='r'){x(.8,.2,.52,b,0,.82,0);x(.9,.14,.6,b,0,.68,0)}
if(t=='g'){x(.8,.3,.56,b,0,.8,0);x(.96,.3,.68,b,0,.52,0);x(1.1,.28,.8,b,0,.24,0);x(.22,.8,.04,Y,0,.6,.42)}
g.tangan=[-.48,.48].map(d=>{const q=grup(d,1.48);x(.24,.3,.28,o.jas?W:o.jaket||a,0,-.1,0,q);x(.2,.46,.22,o.jas||o.jaket||t=='g'||o.topi=='astro'||o.topi=='ksatria'?(o.jas?W:o.jaket||a):kl,0,-.45,0,q);x(.21,.16,.23,kl,0,-.73,0,q);return q});
if(o.overall){x(.5,.42,.05,o.overall,0,1.08,.23);x(.72,.2,.44,o.overall,0,.88,0);for(const d of[-.22,.22])x(.1,.4,.05,o.overall,d,1.38,.23)}
if(o.jaket)for(const d of[-.25,.25])x(.22,.74,.05,o.jaket,d,1.16,.23);
if(o.jas){for(const d of[-.26,.26])x(.22,1,.06,W,d,1.02,.23);x(.72,1,.05,W,0,1.02,-.23)}
if(o.stetos){for(const d of[-.17,.17])x(.05,.45,.05,D,d,1.3,.28);x(.13,.13,.06,S,.17,1.05,.29)}
if(o.dasi){x(.14,.14,.06,o.dasi,0,1.45,.24);for(const d of[-.14,.14])x(.14,.1,.05,o.dasi,d,1.45,.23)}
if(o.lencana){x(.14,.16,.05,Y,.18,1.33,.23);x(.72,.1,.44,K,0,.84,0)}
if(o.garis)for(const y of[.95,1.25])x(.74,.09,.46,Y,0,y,0);
if(o.emas){for(const d of[-.42,.42])x(.28,.1,.34,Y,d,1.55,0);x(.12,.8,.04,0x74c0fc,0,1.15,.23)}
if(o.raja){for(const d of[-.34,.34])x(.2,1.1,.1,W,d,.95,.3);x(.9,1.2,.1,R,0,1,-.34)}
const k=grup(0,2.02);
x(.92,.86,.82,o.badut?W:o.topi=='ninja'?K:kl,0,0,0,k);
for(const d of[-.2,.2]){x(.11,.17,.04,o.badut?B:K,d,-.02,.42,k)}
x(.22,.07,.04,o.topi=='ninja'?K:0xb4544a,0,-.25,.42,k);
if(o.topi=='ninja'){x(.66,.24,.03,kl,0,0,.41,k);for(const d of[-.18,.18])x(.11,.13,.02,K,d,0,.44,k);x(.96,.1,.86,D,0,.26,0,k)}
if(r!='n'){x(1,.24,.92,w,0,.45,-.02,k);x(1,.68,.2,w,0,.08,-.42,k);for(const d of[-.49,.49])x(.1,.5,.7,w,d,.18,-.08,k);x(.66,.14,.1,w,-.12,.32,.43,k)}
if(r=='l'){x(1.04,1,.22,w,0,-.3,-.44,k);for(const d of[-.53,.53])x(.16,1,.5,w,d,-.25,-.14,k)}
if(r=='b')for(const d of[-.53,.53])x(.16,.66,.6,w,d,-.08,-.1,k);
if(r=='p'){x(.4,.36,.4,w,0,.72,-.28,k)}
if(r=='a')for(const [X,Y_,Z,u] of[[0,.6,0,.8],[-.5,.3,-.05,.45],[.5,.3,-.05,.45],[0,.3,-.4,.8]])x(u,.45,.8,w,X,Y_,Z,k);
if(o.kaca||o.gelap){const q=o.kaca||o.gelap;for(const d of[-.22,.22]){if(o.gelap)x(.3,.2,.04,K,d,-.01,.45,k);for(const y of[-.13,.11])x(.34,.05,.05,q,d,y,.47,k);for(const e of[-.15,.15])x(.05,.24,.05,q,d+e,-.01,.47,k)}x(.12,.05,.05,q,0,.03,.47,k)}
if(o.janggut){x(.7,.26,.1,w,0,-.36,.42,k);for(const d of[-.4,.4])x(.14,.4,.1,w,d,-.2,.4,k)}
if(o.kumis)x(.42,.09,.07,W,0,-.17,.45,k);
if(o.badut){x(.18,.18,.14,R,0,-.13,.46,k);x(.44,.09,.05,R,0,-.29,.43,k);[R,O,Y,G,B,PU].forEach((q,j)=>x(.22,.42,.92,q,-.55+j*.22,.5-Math.abs(j-2.5)*.08,-.05,k));x(.9,.14,.6,Y,0,1.52,0);for(const y of[1.3,1.05])x(.12,.12,.05,R,0,y,.23);x(.34,.72,.04,PU,-.18,1.16,.215)}
for(const d of[-.2,.2]){x(.04,.05,.02,W,d+.025,.025,.445,k);x(.19,.045,.04,w==W?S:w,d,.14,.42,k);x(.11,.07,.02,0xf2a08f,d*1.6,-.15,.415,k)}x(.08,.08,.06,0xe0a57c,0,-.11,.43,k);
x(.24,.16,.24,kl,0,1.53,0);x(.72,.08,.44,K,0,.83,0);for(const d of[-.19,.19])x(.32,.06,.45,W,0,-.8,.04,g.kaki[d<0?0:1]);
if(o.motif)for(const [X,Y_] of[[-.22,1.35],[.18,1.2],[-.08,1.02],[.24,.98],[-.25,.65],[.12,.55],[.3,.3],[-.1,.28]])if(t!='c'||Y_>.9)x(.1,.1,.04,o.motif,X,Y_,t!='c'&&Y_<.7?.42:.23);
if(o.rompi){for(const d of[-.23,.23])x(.27,.72,.06,o.rompi,d,1.18,.23);x(.76,.08,.48,0xd9dde2,0,1.02,0);x(.74,.7,.05,o.rompi,0,1.18,-.23)}
if(o.celemek){x(.54,.86,.06,o.celemek,0,.96,.26);x(.06,.3,.04,o.celemek,0,1.45,.25)}
if(o.tas){x(.6,.64,.3,o.tas,0,1.18,-.37);for(const d of[-.27,.27])x(.09,.72,.04,o.tas,d,1.18,.24)}
if(o.koper)x(.2,.38,.54,o.koper,0,-.99,.02,g.tangan[1]);
if(o.syal){x(.66,.17,.54,o.syal,0,1.51,0);x(.18,.45,.06,o.syal,.18,1.24,.26)}
if(o.tongkat2)x(.08,1.3,.08,C,0,-.78,.13,g.tangan[1]);
if(o.jambul)x(.5,.3,.6,w,0,.66,.08,k);if(o.ikat)x(1.06,.13,.98,o.ikat,0,.34,0,k);
const h=o.topi,q=o.tc;
if(h=='kupluk'){x(1.08,.44,1,q,0,.6,-.03,k);x(1.12,.16,1.04,q,0,.42,-.03,k)}
if(h=='peci'){x(.86,.4,.82,K,0,.68,0,k)}
if(h=='baret'){x(1.2,.22,1.1,N,.08,.6,0,k);x(.1,.12,.1,N,.08,.75,0,k)}
if(h=='helm'){x(1.08,.42,1,q,0,.66,0,k);x(1.22,.08,1.18,q,0,.47,0,k);x(.18,.1,.9,q,0,.9,0,k)}
if(h=='cap'||h=='capb'){x(1.04,.3,.98,q,0,.55,0,k);x(.8,.14,.8,q,0,.76,0,k);x(.8,.08,.36,q,0,.46,h=='cap'?.6:-.6,k);if(o.depan)x(.5,.22,.04,o.depan,0,.58,.5,k)}
if(h=='tinggi'){x(1.3,.1,1.2,q,0,.52,0,k);x(.8,.6,.74,q,0,.86,0,k);x(.82,.14,.76,K,0,.66,0,k)}
if(h=='mahkota'){x(.56,.14,.5,q,0,.65,0,k);for(const d of[-.22,0,.22])x(.12,.2,.5,q,d,.8,0,k);x(.1,.08,.04,P,0,.65,.26,k)}
if(h=='head'){x(1.14,.12,.3,q,0,.6,0,k);for(const d of[-.57,.57]){x(.1,.6,.14,q,d,.33,0,k);x(.2,.36,.36,q,d,-.02,0,k)}}
if(h=='bando'){x(1.04,.09,.3,q,0,.55,.1,k);x(.22,.22,.1,q,.38,.52,.4,k);x(.09,.09,.04,Y,.38,.52,.47,k)}
if(h=='pita'){for(const d of[-.28,.28])x(.4,.34,.18,q,d,.76,0,k);x(.18,.2,.22,q,0,.7,0,k)}
if(h=='jepit'){for(const d of[.24,.48])x(.2,.2,.1,q,d,.42,.46,k)}
if(h=='pesta'){[.5,.36,.24,.12].forEach((u,j)=>x(u,.2,u,j%2?W:q,.1,.66+j*.19,0,k));x(.16,.14,.16,Y,.1,1.45,0,k)}
if(h=='polisi'){x(1.04,.16,.96,q,0,.54,0,k);x(1.14,.2,1.04,q,0,.71,0,k);x(.8,.07,.3,K,0,.45,.58,k);x(.18,.2,.04,Y,0,.64,.53,k)}
if(h=='suster'){x(.7,.32,.4,W,0,.68,.15,k);x(.22,.07,.04,T,0,.68,.37,k);x(.07,.22,.04,T,0,.68,.37,k)}
if(h=='koki'){x(.88,.34,.8,W,0,.7,0,k);x(1.06,.36,.96,W,0,1.04,0,k)}
if(h=='damkar'){x(1.2,.1,1.16,q||R,0,.52,0,k);x(.96,.4,.9,R,0,.74,0,k);x(.26,.28,.05,Y,0,.74,.47,k)}
if(h=='jerami'){x(1.5,.09,1.4,0xe3c26b,0,.52,0,k);x(.86,.34,.8,0xe3c26b,0,.72,0,k);x(.88,.1,.82,R,0,.62,0,k)}
if(h=='diadem'){x(1.04,.1,.96,Y,0,.42,0,k);x(.14,.18,.05,B,0,.46,.5,k)}
if(h=='astro'){x(1.2,.14,1.1,W,0,.52,0,k);x(1.2,.12,1.1,W,0,-.5,0,k);x(1.2,1,.2,W,0,0,-.46,k);for(const d of[-.55,.55])x(.14,1,.9,W,d,0,0,k);x(.96,.74,.06,0x22304a,0,.02,.48,k);x(.14,.3,.03,0x8fd3ff,-.3,.14,.52,k);x(.6,.6,.24,S,0,1.2,-.36);for(const d of[-.14,.14])x(.12,.12,.05,d<0?R:B,d,1.28,.24)}
if(h=='ksatria'){const M_=0xc3ccd6,M2=0x7d8794,MR=0xc92a2a,EM=0xf2c230;
// helm tertutup: kubah, visor, celah mata, jambul
x(1.06,1,.96,M_,0,.02,0,k);x(.86,.18,.8,M_,0,.58,0,k);x(.9,.5,.1,M2,0,-.14,.5,k);x(.82,.09,.04,K,0,.04,.56,k);x(.08,.45,.06,M_,0,-.16,.57,k);for(const d of[-.26,-.14,.14,.26])x(.05,.2,.03,K,d,-.24,.56,k);x(1.1,.09,1,EM,0,.22,0,k);x(.14,.22,.8,MR,0,.77,-.05,k);x(.14,.3,.3,MR,0,.9,-.3,k);x(.14,.55,.2,MR,0,.66,-.5,k);
// zirah dada, lambang, gorget, ikat pinggang, fauld
x(.8,.66,.52,M_,0,1.19,0);x(.6,.14,.56,M2,0,1.54,0);x(.1,.34,.03,EM,0,1.22,.27);x(.28,.09,.03,EM,0,1.28,.27);x(.84,.13,.56,0x5c3317,0,.83,0);x(.18,.15,.04,EM,0,.83,.29);x(.82,.2,.54,M2,0,.68,0);x(.3,.42,.05,MR,0,.56,.29);
// jubah
x(.84,1.2,.08,MR,0,.9,-.36);
for(const d of[0,1]){const q=g.tangan[d],s_=d?1:-1;x(.44,.24,.46,M_,s_*.06,.03,0,q);x(.46,.07,.48,EM,s_*.06,-.09,0,q);x(.27,.22,.29,M2,0,-.34,0,q);x(.29,.28,.31,M_,0,-.7,0,q);
const kk=g.kaki[d];x(.33,.34,.37,M_,0,-.47,0,kk);x(.36,.14,.14,M2,0,-.27,.17,kk);x(.36,.2,.5,M2,0,-.72,.07,kk)}
// pedang di tangan kanan, perisai di tangan kiri
const T_=g.tangan[1],P_=g.tangan[0];x(.1,.1,.34,0x5c3317,.04,-.75,.12,T_);x(.42,.1,.1,EM,.04,-.75,.3,T_);x(.13,.05,.95,0xe9eef3,.04,-.75,.82,T_);x(.07,.05,.16,0xe9eef3,.04,-.75,1.36,T_);
x(.09,.74,.64,M2,-.24,-.55,.08,P_);x(.11,.62,.52,MR,-.25,-.55,.08,P_);x(.13,.44,.1,EM,-.26,-.55,.08,P_);x(.13,.1,.34,EM,-.26,-.48,.08,P_);x(.09,.2,.36,M2,-.24,-.98,.08,P_)}
if(o.pedang){const H=g.tangan[1];x(.1,.1,.34,Y,0,-.75,.14,H);x(.34,.1,.08,D,0,-.75,.33,H);x(.1,.05,.95,0xe9eef3,0,-.75,.84,H)}
if(o.kunci){x(.1,.6,.1,S,0,-.85,.16,g.tangan[0]);x(.3,.16,.1,S,0,-1.12,.16,g.tangan[0])}
if(o.sayap)for(const d of[-1,1]){x(.6,.7,.06,0xd6f4ff,d*.62,1.55,-.34);x(.44,.45,.06,0xd6f4ff,d*.54,.95,-.34)}
if(o.tongkat){x(.07,.8,.07,C,0,-.55,.13,g.tangan[1]);x(.26,.26,.08,P,0,-.11,.13,g.tangan[1])}
alat.selesai();return o.kecil?.85:1};
if(!window.document)return;
// gambar kartu avatar dirender dari model 3D yang sama
let R_,sc,cam,cache={};
const foto=(i,dada)=>{const id=i+'_'+(dada?1:0);if(cache[id])return cache[id];if(!R_){R_=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,30)}
R_.setSize(dada?240:200,dada?240:260);const [t0,t1,lb,cy]=dada?[1.05,-.8,.93,2.0]:[2.3,-1.35,1.4,1.3];cam.left=-lb;cam.right=lb;cam.top=t0;cam.bottom=t1;cam.position.set(dada?1:2,cy+(dada?.4:.7),6);cam.lookAt(0,cy,0);cam.updateProjectionMatrix();
sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a8a99,.95));const l=new THREE.DirectionalLight(0xffffff,.35);l.position.set(3,5,6);sc.add(l);
const g=new THREE.Group();sc.add(g);const u=AVATAR3D(null,g,i,THREE.Group);g.scale.setScalar(u);R_.render(sc,cam);
sc.traverse(m=>{m.geometry&&m.geometry.dispose();m.material&&m.material.dispose()});return cache[id]=R_.domElement.toDataURL()};
const lama=muka;muka=(a,dada)=>{const i=AV.indexOf(a);if(i<0)return lama(a);try{const t=dada?240:260,l=dada?240:200;return `<svg viewBox="0 0 ${l} ${t}"><image href="${foto(i,dada)}" width="${l}" height="${t}"/></svg>`}catch(e){return lama(a)}};
})();
