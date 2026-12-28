// perbaikan.js: kereta, stasiun, tower sinyal, pagar rantai rel, peleburan mesh rel
(()=>{const M={},G1=()=>window.THREE,
L=(c,basic)=>M[c+'|'+!!basic]||(M[c+'|'+!!basic]=new (G1()[basic?'MeshBasicMaterial':'MeshLambertMaterial'])({color:c})),
B=(p,w,h,d,c,x,y,z,basic)=>{const m=new (G1().Mesh)(new (G1().BoxGeometry)(w,h,d),L(c,basic));m.position.set(x,y,z);p.add(m);return m},
S=(p,r1,r2,h,c,x,y,z,n=10)=>{const m=new (G1().Mesh)(new (G1().CylinderGeometry)(r1,r2,h,n),L(c));m.position.set(x,y,z);p.add(m);return m};
const lebur=(p,dari=0)=>{const T=G1(),K=new Map();p.updateMatrixWorld(true);for(const o of p.children.slice(dari)){if(!o.isMesh)continue;o.updateMatrix();const g=o.geometry.toNonIndexed();g.applyMatrix4(o.matrix);let a=K.get(o.material);if(!a)K.set(o.material,a=[[],[]]);for(const v of g.attributes.position.array)a[0].push(v);for(const v of g.attributes.normal.array)a[1].push(v);p.remove(o)}
for(const[m,[P,N]]of K){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));p.add(new T.Mesh(g,m))}};
const kereta=(m,i)=>{const P=0xf5f7fa,BR=0x1457c4,OR=0xff8a1f,K=0x10202e,A=0x3b4048,KC=0x8fd8ff;
B(m,8.4,.35,2.7,A,0,.95,0);B(m,8.4,2.3,2.8,P,0,2.25,0);B(m,8.42,.5,2.82,BR,0,1.45,0);B(m,8.44,.16,2.84,OR,0,1.8,0);B(m,8,.3,2.4,0x8b929c,0,3.55,0);
for(const s of[-1,1]){for(const x of[-2,0,2]){B(m,1.5,1,.08,K,x,2.55,s*1.4);B(m,1.3,.8,.1,KC,x,2.55,s*1.4,1)}for(const x of[-3.4,3.4]){B(m,.9,2,.09,BR,x,2.1,s*1.41);B(m,.6,.7,.11,KC,x,2.55,s*1.41,1)}}
for(const x of[-2.9,-1.9,1.9,2.9])for(const s of[-1.05,1.05])S(m,.45,.45,.2,0x17181c,x,.65,s).rotation.x=Math.PI/2;
if(!i){B(m,1,1.7,2.7,BR,4.6,1.95,0);B(m,.12,.9,2.3,KC,5.12,2.3,0,1);B(m,.5,.5,2.6,P,4.4,3.05,0);for(const s of[-.8,.8])B(m,.14,.25,.45,0xfff3a0,5.14,1.45,s,1);B(m,.3,.4,2.6,OR,5.05,.9,0)}
lebur(m)};
const stasiun=(T,root,halang,papan)=>{const g=new T.Group();root.add(g);const BATA=0xb4553a,KREM=0xf6e7c4,ATAP=0x1f6f68,KAYU=0x6b4028,KC=0x9fe0ff,P=0xffffff;
B(g,25,.3,14,0xd8d2c4,130,.15,134);B(g,20,6,8,KREM,130,3,135);B(g,20.2,1.2,8.2,BATA,130,.9,135);B(g,6,9,9,BATA,130,4.5,134.8);
for(const[w,x,y,z,d]of[[7.4,123,6.3,135,10],[7.4,137,6.3,135,10],[7.2,130,9.2,134.8,10]])for(let i=0;i<4;i++)B(g,w-i*.5,.45,d-i*2.4,i%2?0x2a857c:ATAP,x,y+i*.42,z);
for(const x of[122,125,135,138]){B(g,1.9,2.6,.15,P,x,3,130.95);B(g,1.6,2.3,.2,KC,x,3,130.9,1);B(g,.1,2.3,.24,P,x,3,130.88);B(g,2.2,.25,.5,BATA,x,1.6,130.8)}
B(g,3.4,3.6,.2,P,130,2.1,130.25);B(g,2.8,3.2,.25,KAYU,130,1.9,130.2);B(g,.08,3.2,.3,0xf2c037,130,1.9,130.18);
S(g,1.25,1.25,.2,KAYU,130,7,130.25,24).rotation.x=Math.PI/2;S(g,1.05,1.05,.24,P,130,7,130.22,24).rotation.x=Math.PI/2;B(g,.1,.8,.06,0x1d2126,130,7.35,130.08);B(g,.6,.1,.06,0x1d2126,130.25,7,130.08);
for(let i=0;i<20;i++)B(g,1,.22,2.6,i%2?P:0xd9483b,120.5+i,4.6,129.9);
for(const x of[120.3,126.5,133.5,139.7]){S(g,.18,.22,4.4,P,x,2.5,128.9);B(g,.4,.4,.4,0xffe28a,x,4.2,128.6,1)}
for(const x of[123,137]){B(g,2.6,.15,.8,0xc98a4b,x,.85,129.8);B(g,2.6,.6,.12,0xc98a4b,x,1.25,130.2);B(g,2.2,.5,.6,0x33363d,x,.55,129.8)}
for(const x of[118.7,141.3]){B(g,1,.9,1,BATA,x,.75,129.5);S(g,.2,.8,1.4,0x4e8c3a,x,1.9,129.5,7)}
papan('STASIUN TRANSIT',130,5.5,130,9);lebur(g);
halang.push(new T.Box3(new T.Vector3(120,0,130.3),new T.Vector3(140,6,139.2)));
tower(T,root,halang,147,135)};
const tower=(T,root,halang,x,z)=>{const g=new T.Group();root.add(g);const H=26,M_=0xd93a2b;
B(g,4,.6,4,0x9aa0a6,x,.3,z);
for(let i=0;i<8;i++){const y=.6+i*H/8,h=H/8,a=1.5-i*.13,b=a-.13,c=i%2?0xf4f4f2:M_;
for(const[sx,sz]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=B(g,.2,h+.05,.2,c,x+sx*(a+b)/2,y+h/2,z+sz*(a+b)/2);q.rotation.set(-sz*Math.atan(.13/h),0,sx*Math.atan(.13/h))}
for(const s of[-1,1]){B(g,a*2,.12,.12,c,x,y,z+s*a);B(g,.12,.12,a*2,c,x+s*a,y,z);const d=Math.atan2(h,a*2);B(g,Math.hypot(h,a*2),.08,.08,c,x,y+h/2,z+s*(a+b)/2).rotation.z=d*(i%2?1:-1)}}
B(g,2,.2,2,0x5b6068,x,H+.7,z);S(g,.08,.08,3,0x5b6068,x,H+2.2,z);
for(const s of[-1,1])S(g,.7,.7,.2,0xf4f4f2,x+s*.9,H-3,z,14).rotation.z=Math.PI/2;
lebur(g);
const lampu=new T.MeshBasicMaterial({color:0xff1a1a,fog:false});
for(const[y,r]of[[H+3.9,.45],[H*.55,.28]])for(const dz of y>H?[0]:[-1,1]){const q=new T.Mesh(new T.SphereGeometry(r,10,8),lampu);q.position.set(x,y,z+dz*1.1);g.add(q)}
let on=true;setInterval(()=>{on=!on;lampu.color.set(on?0xff1a1a:0x4a0d0d)},1200);
halang.push(new T.Box3(new T.Vector3(x-2,0,z-2),new T.Vector3(x+2,6,z+2)))};
const pagar=(T,induk)=>{const g=new T.Group();induk.add(g);const H=window.HAL,Z=window.REL_Z,Y=window.REL_Y,A=-108,Zx=261;
for(const s of[-1,1])for(let x=A;x<Zx;x+=2){const x2=Math.min(x+2,Zx),z=Z(x)+s*2.9,z2=Z(x2)+s*2.9,y=Y(x),y2=Y(x2),dx=x2-x,ry=-Math.atan2(z2-z,dx),p=Math.hypot(dx,z2-z);
B(g,.22,1.15,.22,0x2b2f36,x,y+.575,z);B(g,.3,.14,.3,0xf2c037,x,y+1.2,z);
for(let i=0;i<6;i++){const f=(i+.5)/6,q=B(g,p/6+.08,i%2?.11:.05,i%2?.05:.11,0xc9ced4,x+dx*f,y+(y2-y)*f+1-Math.sin(f*Math.PI)*.22,z+(z2-z)*f);q.rotation.y=ry;q.rotation.z=Math.atan2(y2-y,dx)-Math.cos(f*Math.PI)*.33}
H&&H.push(new T.Box3(new T.Vector3(x,y,Math.min(z,z2)-.15),new T.Vector3(x2,y+2.4,Math.max(z,z2)+.15)))}
lebur(g)};
window.PB={kereta,stasiun,tower,pagar,lebur};})();
