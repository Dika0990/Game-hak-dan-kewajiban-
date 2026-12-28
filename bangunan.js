// Rumah pemain (putih, atap biru) & rumah-warung Bu Wati (atap hijau) sesuai gambar acuan
window.MODEL_RUMAH=[
[0xffe6b0,0xf7a81b,0xffc445,0xe8901a,0x2b8fc4,0x1f87b5,3.6,'cxu'],
[0xeeeae0,0x50545c,0x3c4047,0xb8ad98,0xd9b23a,0x45474d,3.8,'cw'],
[0xc4483f,0x4b7690,0x6b96ad,0xf3e6cf,0xc96f2e,0x8b8f96,4.2,'cdpr'],
[0xf4e4c4,0xc99355,0xe0b276,0xb57a3c,0xd98a2b,0xb57a3c,3.4,'cdtxku'],
[0xf7efdc,0xc4562c,0xe0793f,0x8a5433,0x2f7f96,0x9a5a3c,3.6,'cdxku'],
[0xf6ecd6,0xbc5a2e,0xd97a45,0x5d4037,0xd98a3b,0xc4683a,3.8,'ctkp'],
[0xdcc59a,0xb23f30,0xd0604a,0x8e3d2a,0x8a4a2a,0x5b5f57,3.4,'dprfxk'],
[0xb9e0a8,0x17805f,0x2ea57e,0xf6f6ee,0x17805f,0xf0f0e6,5.6,'cpgr'],
[0xfff0d0,0x2c6b52,0x418a6c,0xe89a3c,0xe89a3c,0x8a5433,3.4,'crfuw'],
[0xb5503a,0x55403a,0x6d544c,0xf1e2c8,0x5a3420,0xbfb6a8,5.6,'tbxpw'],
[0xfbe7e4,0x5fa596,0x85c2b3,0xd98a2b,0xb86a24,0x9a9ca3,3.6,'cdprxk'],
[0x5b87bd,0x6f86ad,0x8ea3c6,0xf7f7f7,0xc9d3e6,0x77808f,4,'csgu'],
[0x3f7fae,0x647682,0x8799a3,0xf0c237,0xf2f2ea,0x8a4a3a,3.8,'csdpxk'],
[0xd9a85f,0x30343b,0x4a4f58,0x22201e,0x9c6a2e,0x666c74,3.4,'csgxku'],
[0xf7efe0,0x6e3038,0xb8663f,0xd8a070,0x8a4a2e,0x45444c,3.8,'cdxk']];
function BANGUNAN(T,sc,jendela){
const mat={},m=c=>c.isMaterial?c:mat[c]||(mat[c]=new T.MeshLambertMaterial({color:c}));
let g;const grup=(x,z)=>{g=new T.Group();g.position.set(x,0,z);sc.add(g)};
const B=(w,h,d,c,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m(c));o.position.set(x,y,z);g.add(o);return o};
const bulat=(r,t,c,x,y,z)=>{const o=new T.Mesh(new T.CylinderGeometry(7,7,1,20),m(c));o.scale.set(r/7,t,r/7);o.rotation.x=Math.PI/2;o.position.set(x,y,z);g.add(o)};
// atap pelana menghadap depan (bubungan sejajar sumbu z)
const atap=(cx,cz,w,d,y,t,dinding,c,c2,trim,genteng)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,t);
const p=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m(dinding));p.position.set(cx,y,cz-d/2);g.add(p);
const hw=w/2+.6,th=t*hw/(w/2),a=Math.atan2(th,hw),L=Math.hypot(hw,th),D=d+.9;
for(const k of[-1,1]){const q=(u,up,h,len,wid,col,z=0)=>{const o=B(wid,h,len,col,cx+k*(hw*(1-u)+Math.sin(a)*up),y+t-th*(1-u)+Math.cos(a)*up,cz+z);o.rotation.z=-k*a;return o};
q(.5,.1,.2,D,L,c);
if(genteng){for(let i=0;i<8;i++)q((i+.5)/8,.24,.1,D,.16,c2);for(let z=-D/2+.25;z<D/2;z+=.5)q(.5,.22,.08,.2,L,c,z)}
else for(let z=-D/2+.9;z<D/2;z+=1.1)q(.5,.24,.1,.1,L,c2,z);
for(const z of[-D/2,D/2])q(.5,.1,.34,.18,L,trim,z)}
B(.34,.3,D+.2,c2,cx,y+t+.25,cz)};
// jendela: bingkai luar, kaca, palang; sisi=true untuk dinding samping
const jdl=(x,y,z,w,h,bingkai,palang,sisi,kaca=jendela)=>{const P=(a,b,t,c,dx,dy,o)=>sisi?B(t,b,a,c,x+sisi*o,y+dy,z+dx):B(a,b,t,c,x+dx,y+dy,z+o);
P(w+.3,h+.3,.12,bingkai,0,0,0);P(w,h,.06,kaca,0,0,.07);P(.1,h,.06,palang,0,0,.11);P(w,.1,.06,palang,0,0,.11);
for(const d of[-w/2,w/2])P(.1,h,.06,palang,d,0,.11);for(const d of[-h/2,h/2])P(w,.1,.06,palang,0,d,.11);P(w+.55,.16,.3,bingkai,0,-h/2-.2,.1)};
const PUTIH=0xf4f5fa,BIRU=0x4a86c8,BIRU2=0x3b70ad,KUNING=0xf5b82e;
// ---------- RUMAHKU ----------
grup(-42,-32.5);
B(10,.12,11.4,0xb9bdb4,0,.06,.2);
B(8,4.6,9,PUTIH,0,2.3,0);B(8.2,.8,9.2,0xc9c9cf,0,.5,0);
atap(0,0,8,9,4.6,3.4,PUTIH,BIRU,BIRU2,BIRU,false);
B(1.9,3.1,.14,BIRU,-.9,1.65,4.56);B(1.55,2.9,.12,KUNING,-.9,1.56,4.63);
for(const y of[.9,2.2])for(const d of[-.34,.34])B(.48,.9,.06,0xe0a21c,-.9+d,y,4.71);B(.14,.14,.12,0x9a6b12,-.35,1.55,4.75);
B(2.4,.24,1,0xfaf7ee,-.9,.12,5);
jdl(2.2,2.3,4.53,1.3,1.6,BIRU,KUNING);
bulat(.8,.14,PUTIH,0,5.9,4.55);bulat(.62,.16,BIRU,0,5.9,4.58);bulat(.5,.18,jendela,0,5.9,4.6);B(.09,1,.04,KUNING,0,5.9,4.71);B(1,.09,.04,KUNING,0,5.9,4.71);
for(const z of[-2,2])jdl(-4.03,2.3,z,1.3,1.6,BIRU,KUNING,-1),jdl(4.03,2.3,z,1.3,1.6,BIRU,KUNING,1);
B(.9,2.4,.9,PUTIH,-2,7.3,-.6);B(1.15,.25,1.15,0xdfe2ea,-2,8.55,-.6);B(.55,.05,.55,0x55565e,-2,8.69,-.6);
B(.6,.5,.6,0xc9b8c8,3.6,.37,5);B(.45,.55,.45,0x5da84e,3.6,.85,5);
// ---------- TOKO & RUMAH BU WATI ----------
const KREM=0xece6cc,HIJAU=0x4cc43f,HIJAU2=0x7ee05c,KAYU=0xd98a2b,KAYU2=0x9c5a1e,GELAP=0x3b3a2c;
grup(-44,0);
B(17,.1,11,0xb7b2a0,2.5,.05,11.2);
// kios kiri: depan terbuka
B(8.8,4,.3,KREM,0,2,8);B(.3,4,7,KREM,-4.3,2,11.4);B(.3,4,7,KREM,4.3,2,11.4);
B(2,2.6,.1,0xc0392b,-.6,1.5,8.22);for(const y of[1.3,2.3])for(let i=0;i<5;i++)B(.7,.55,.6,[0xd9c86a,0x9fd35a,0xe79ab0,0xc9a06a][(i+y|0)%4],1.2+i*.62,y,8.5);
B(2.8,.14,.8,KAYU2,2.5,1,8.5);B(2.8,.14,.8,KAYU2,2.5,2,8.5);
for(const x of[-4.3,4.3])B(.35,4,.35,KAYU,x,2,15);
B(8.9,.3,.35,KAYU,0,4,15);B(8.9,.18,.3,KAYU,0,3.45,15);for(let x=-4;x<=4;x+=.4)B(.14,.55,.14,KAYU2,x,3.73,15);
B(.12,1,.7,0xe0479e,-4.55,2.9,15.2);
atap(0,11.4,8.8,7.2,4.15,1.9,KREM,HIJAU,HIJAU2,KAYU,true);
// rumah dua lantai di kanan
B(6.4,7.2,6,KREM,7.7,3.6,11);
atap(7.7,11,6.4,6,7.2,2.1,KREM,HIJAU,HIJAU2,KAYU,true);
B(3.7,3,.14,KAYU2,6.9,1.55,14.05);for(const d of[-.88,.88])B(1.7,2.85,.1,KAYU,6.9+d,1.52,14.13);
for(let y=.35;y<1.2;y+=.2)B(1.4,.07,.05,KAYU2,6,y,14.2);B(1,.14,.06,0xf4f0e0,7.8,.8,14.2);B(.1,.3,.08,GELAP,7.15,1.7,14.21);
B(4,.16,1,0xd8d4c4,6.9,.13,14.6);
B(7,.22,1.3,KREM,7.7,3.9,14.5);B(6.9,.1,.1,GELAP,7.7,5,15.08);for(let x=4.4;x<=11.1;x+=.45)B(.09,1,.09,GELAP,x,4.5,15.08);
B(5,2.3,.12,KAYU,7.7,5.6,14.05);for(const x of[7.3,8.5,9.7])jdl(x,5.6,14.1,.95,1.9,KAYU,KAYU,0,0xf1e6bd);
for(let y=4.7;y<6.6;y+=.27)B(1.35,.1,.06,KAYU2,5.9,y,14.17);
B(1.1,1.4,.12,0xd5d0bd,10.3,2.6,14.05);B(.75,1,.06,0xd9382b,10.3,2.6,14.13);
jdl(4.47,5.4,11.4,1.8,1.4,0x3f9d3a,0x3f9d3a,-1);
B(.6,.9,1.3,0xe8e8e4,4.2,5.5,13.2);bulat(.3,.1,GELAP,4.2,5.5,13.9);
B(.14,1.4,.14,0xd9b43a,7.7,10,10);for(const y of[10.2,10.6])B(1.2,.1,.1,0xd9b43a,7.7,y,10);
// tulisan toko
const k=document.createElement('canvas');k.width=512;k.height=96;const q=k.getContext('2d');q.fillStyle='#f7f3e6';q.fillRect(0,0,512,96);q.fillStyle='#d02f25';q.font='900 46px monospace';q.textAlign='center';q.textBaseline='middle';q.fillText('WARUNG BU WATI',256,50,490);
const pl=new T.Mesh(new T.PlaneGeometry(4.6,.75),new T.MeshBasicMaterial({map:new T.CanvasTexture(k)}));pl.position.set(7.2,3.45,15.2);g.add(pl);
// pot, peti, semak, kucing
for(const[x,c]of[[-4.9,0xf2d024],[4.3,0x1fc7a5],[4.9,0xf2d024]]){B(.5,.55,.5,c,x,.33,15.6);B(.65,.6,.65,0x3fae3a,x,.9,15.6)}
B(1.2,.7,.7,0xf2c81d,10,.4,14.8);B(.8,.6,.8,0xc0398f,11.4,.35,14.6);for(const[a,b,z]of[[11.4,1.15,14.6],[11.15,1.5,14.5],[11.65,1.55,14.7]])B(.75,.7,.75,0x3fae3a,a,b,z);
B(.55,.4,.45,0xd9a23a,7.7,.4,14.8);B(.4,.35,.35,0xd9a23a,7.7,.7,15);for(const d of[-.12,.12])B(.1,.14,.08,0xd9a23a,7.7+d,.93,15);

// ---------- rumah warga: 15 model dari gambar acuan ----------
// [dinding, atap, garis atap, lis, pintu, alas, tinggi, ciri]
// c cerobong, d jendela atap, p teras, g teras pelana, t rangka kayu, s papan, b bata, r jendela bulat, f pagar, x bubungan menyamping, k genteng, w sayap, s bunga
const G=MODEL_RUMAH;
function rumah(x,z,ry,i,lebar=6){ry=Math.round(ry/(Math.PI/2))*(Math.PI/2);const[W,R,R2,L,P_,A,h,c]=G[i%G.length],ada=k=>c.includes(k),induk=new T.Group();induk.position.set(x,0,z);induk.rotation.y=ry;induk.scale.setScalar(lebar/6);sc.add(induk);g=induk;
const w=ada('w')?4.6:5.4,d=4.4,ox=ada('w')?-.7:0,F=d/2;
B(6.6,.1,6,0xbcb7a8,0,.05,.3);B(w,h,d,W,ox,h/2,0);B(w+.2,.6,d+.2,A,ox,.35,0);
if(ada('s'))for(let y=.9;y<h;y+=.4)B(w+.04,.05,d+.04,L,ox,y,0);
if(ada('b'))for(let y=.9;y<2.8;y+=.35)B(w+.04,.05,d+.04,0xe0a090,ox,y,0);
for(const u of[-w/2,w/2])for(const v of[-F,F])B(.18,h,.18,L,ox+u,h/2,v);
const t=h>5?2:ada('x')?1.8:2.2;
if(ada('x')){const q=new T.Group();q.position.set(ox,0,0);q.rotation.y=Math.PI/2;induk.add(q);g=q;atap(0,0,d,w,h,t,W,R,R2,L,ada('k'));g=induk}else atap(ox,0,w,d,h,t,W,R,R2,L,ada('k'));
if(ada('c')){B(.6,1.8,.6,ada('u')?0xb5563c:W,ox-1.4,h+t-.3,-.8);B(.8,.18,.8,L,ox-1.4,h+t+.65,-.8)}
B(1.25,2.2,.1,L,ox,1.15,F+.05);B(1,2.05,.12,P_,ox,1.08,F+.09);B(.1,.1,.1,0xffd43b,ox+.32,1.1,F+.18);B(1.6,.18,.7,A,ox,.14,F+.45);
for(const u of[-1,1]){jdl(ox+u*(w/2-.9),1.55,F+.02,.9,1,L,L);if(h>5)jdl(ox+u*1.2,4,F+.02,.9,1.1,L,L);if(ada('u')||c.includes('f'))B(1.2,.25,.3,0xe8739f,ox+u*(w/2-.9),.82,F+.25)}
for(const u of[-1,1])jdl(ox+u*(w/2+.02),1.6,0,1,1.1,L,L,u);
if(ada('r')){bulat(.5,.12,L,ox,h+.65,F+.05);bulat(.34,.14,jendela,ox,h+.65,F+.08)}else if(!ada('x'))jdl(ox,h+.55,F+.02,.8,.8,L,L);
if(ada('t')){const y0=h>5?3:2.5;for(const y of[y0,h-.05])B(w+.1,.16,.1,L,ox,y,F+.04);for(let u=-w/2+.6;u<w/2;u+=1.05)B(.13,h-y0,.1,L,ox+u,(h+y0)/2,F+.04)}
if(ada('p')){for(const u of[-w/2+.15,-.85,.85,w/2-.15]){B(.18,2.4,.18,L,ox+u,1.3,F+1.25);}for(const u of[-1,1]){B(w/2-1,.1,.1,L,ox+u*(w/4+.35),.85,F+1.25);for(let v=1.1;v<w/2;v+=.35)B(.08,.6,.08,L,ox+u*v,.55,F+1.25)}B(w,.16,1.35,A,ox,.16,F+.7);const o=B(w+.3,.18,1.65,R,ox,2.66,F+.72);o.rotation.x=.18}
if(ada('g')){for(const u of[-.95,.95])B(.18,2.5,.18,L,ox+u,1.3,F+1.1);atap(ox,F+.55,2.3,1.3,2.55,.9,W,R,R2,L,false)}
if(ada('d')&&ada('x')){B(1.5,1.3,1.2,W,ox+.7,h+1,F-.55);jdl(ox+.7,h+1.05,F+.08,.7,.7,L,L);atap(ox+.7,F-.55,1.5,1.2,h+1.65,.65,W,R,R2,L,false)}
else if(ada('d')){B(1.2,1.1,1.3,W,ox+w/2-.5,h+.8,0);jdl(ox+w/2+.12,h+.85,0,.6,.6,L,L,1);B(1.6,.16,1.6,R,ox+w/2-.4,h+1.45,0)}
if(ada('w')){B(1.6,2.6,3.6,W,2.2,1.3,-.2);B(2,.25,4,R,2.25,2.75,-.2);jdl(2.2,1.5,1.62,.9,.9,L,L)}
if(ada('f'))for(let u=-3;u<=3.01;u+=.4)if(Math.abs(u-ox)>.8){B(.12,.75,.1,i%G.length==6?0xffffff:0x7a4a24,u,.45,3.15);B(.4,.08,.06,i%G.length==6?0xffffff:0x7a4a24,u,.55,3.15)}
for(const u of[-2.4,2.4]){B(.6,.45,.6,0x4f9a45,u,.3,2.75);B(.4,.3,.4,0x62b356,u,.65,2.75)}
return induk}
// satukan per warna agar tetap ringan di HP
function padat(o){o.updateMatrixWorld(true);const balik=o.matrixWorld.clone().invert(),isi=new Map();o.traverse(a=>{if(!a.isMesh)return;const q=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();q.applyMatrix4(balik.clone().multiply(a.matrixWorld));if(!isi.has(a.material))isi.set(a.material,[]);isi.get(a.material).push(q)});o.clear();
for(const[material,list]of isi){const q=new T.BufferGeometry();for(const n of['position','normal','uv'])if(list.every(a=>a.attributes[n]))q.setAttribute(n,new T.Float32BufferAttribute(list.flatMap(a=>Array.from(a.attributes[n].array)),n=='uv'?2:3));o.add(new T.Mesh(q,material))}return o}
// ---------- sekolah, pohon, bunga, gunung ----------
window.RUAS=[[-56,56,68,76],[-56,56,136,144],[48,56,76,136],[-56,-48,76,136],[-4,4,76,136],[26.4,32.8,1.3,68],[32.8,47.7,1.3,7.7],[56,76,68,76],[76,164,16,24],[76,164,116,124],[76,84,24,116],[156,164,24,116]];
window.DIJALAN=(x,z)=>window.RUAS.some(r=>x>r[0]-2&&x<r[1]+2&&z>r[2]-2&&z<r[3]+2);
const R=window.THREE,datar=new R.MeshLambertMaterial({color:0xffffff,vertexColors:false});
const P3=(geo,c,x,y,z,p)=>{const o=new R.Mesh(geo.index?geo.toNonIndexed():geo,m(c));o.geometry.computeVertexNormals();o.position.set(x,y,z);p.add(o);return o};
function sekolah(x,z){grup(x,z);const K=0xf6ecd8,BR=0xb5573f,BL=0x3d6f9e,BL2=0x5c8fbc,W=0xfbfaf4;
B(18,.12,11,0xc9c6bb,0,.06,1);
B(16,6,6,K,0,3,-1);B(16.2,1.2,6.2,BR,0,.6,-1);
const q=new T.Group();q.position.set(0,0,-1);g.add(q);const u=g;g=q;const s=new T.Group();s.rotation.y=Math.PI/2;q.add(s);g=s;atap(0,0,6,16,6,2.6,K,BL,BL2,W,false);g=u;
for(const k of[-5.6,5.6]){B(4.6,6,1.6,K,k,3,2.4);B(4.8,1.2,1.7,BR,k,.6,2.4);atap(k,1,4.6,4.4,6,2.4,K,BL,BL2,W,false);bulat(.55,.12,0xc8553d,k,7,3.25);bulat(.42,.16,W,k,7,3.27);B(.07,.34,.04,0x222222,k,7.15,3.37);B(.26,.07,.04,0x222222,k+.1,7,3.37);
for(const a of[-1.3,0,1.3])for(const y of[2.2,4.6])jdl(k+a,y,3.22,.8,1.3,W,0x3d6f9e)}
B(4,9,3,K,0,4.5,.8);atap(0,.8,4,3,9,2,K,BL,BL2,W,false);bulat(.7,.12,0xc8553d,0,8.2,2.33);bulat(.55,.16,W,0,8.2,2.35);B(.08,.45,.04,0x222222,0,8.4,2.45);B(.34,.08,.04,0x222222,.14,8.2,2.45);
for(const a of[-1,0,1])jdl(a,6,2.32,.7,1.1,W,0x3d6f9e);
B(2,3,.14,0x8a4a1e,0,2.2,2.35);B(1.7,2.8,.16,0xe3a03a,0,2.15,2.4);
for(const a of[-1.5,1.5]){B(.3,3.2,.3,W,a,2.3,3.8)}atap(0,3.2,3.4,1.8,3.9,1.1,K,BL,BL2,W,false);
for(let i=0;i<4;i++)B(3.6,.2,.55,W,0,.7-i*.2+.05,3.8+i*.5);
for(const a of[-2,2]){const r=B(.16,.16,2.3,W,a,1.35,4.5);r.rotation.x=.38;B(.16,1,.16,W,a,.6,5.4)}
for(const a of[-7,-5.4,-3.8,3.8,5.4,7]){P3(new R.IcosahedronGeometry(.6,0),0x6fae3f,a,.6,4.2,g)}
return padat(g)}
const DAUN=[0x6cc04a,0x4fa83d,0x8bd04f];
function pohon(x,z,jenis=0,s=1,induk=sc){if(DIJALAN(x,z))return new T.Group();
if(induk===sc&&Math.abs(x)<100&&z<52){if(Math.abs(x+30)<4.2)x=x<-30?-34.2:-25.8;if(x>23.5&&x<35.8)x=x<29.6?23.5:35.8;const a=Math.abs(z);if(a<5)z=z<0?-5.5:5.5;else if(a>18&&a<28)z=Math.sign(z)*17.5}if(induk===sc&&window.REL_Z&&x>-150&&x<264&&Math.abs(z-REL_Z(x))<5)return;const o=new T.Group();o.position.set(x,0,z);o.scale.setScalar(s);induk.add(o);
const batang=(a,b,h,X,Y,Z,rz)=>{const q=P3(new R.CylinderGeometry(a,b,h,6),0x8a5a33,X,Y,Z,o);q.rotation.z=rz||0};
const K=(w,h,d,c,a,b,e)=>P3(new R.BoxGeometry(w,h,d),c,a,b,e,o);
if(jenis==1){batang(.25,.4,2.4,0,1.2,0);[0,1,2,3].forEach(i=>P3(new R.ConeGeometry(2-i*.4,1.6,6),i%2?0x4f8a52:0x3f7446,0,2.8+i*.85,0,o))}
else{batang(.3,.5,3,0,1.5,0);batang(.14,.22,1.6,-.55,2.8,0,.75);batang(.14,.22,1.6,.55,2.9,0,-.75);
const H_=[0x9bbf63,0x86ad55,0xaecb72];[[2.4,2,2.4,0,4.4,0],[1.5,1.5,1.5,-1.4,3.9,.3],[1.4,1.4,1.4,1.35,4.1,-.2],[1.4,1.2,1.4,.2,5.9,.1]].forEach(([w,h,d,a,b,e],i)=>K(w,h,d,H_[(i+jenis)%3],a,b,e))}
return o}
// tulip, aster, poppy, lonceng, lavender, hortensia
function bunga(x,z,j,o){if(x>26&&x<33.5)return;const q=new T.Group();q.position.set(x,0,z);o.add(q);j%=6;const W=[0xe8294f,0xffc928,0xf4542c,0x2f66c4,0xb592e8,0xf78fb3][j];
for(const[a,h,b]of[[-.22,.8,0],[.2,1,.08],[0,.65,-.16]]){P3(new R.CylinderGeometry(.03,.04,h,4),0x7fbf3a,a,h/2,b,q);const d=P3(new R.ConeGeometry(.09,.55,4),0x93cc45,a*1.7,.25,b,q);d.rotation.z=-a*2.5;
if(j==0)P3(new R.CylinderGeometry(.19,.09,.3,6),W,a,h+.12,b,q);
else if(j==1||j==2){for(let i=0;i<5;i++){const k=i*1.256;P3(new R.IcosahedronGeometry(.12,0),W,a+Math.cos(k)*.16,h,b+Math.sin(k)*.16,q)}P3(new R.IcosahedronGeometry(.09,0),j==1?0xf08c00:0x2b2b6a,a,h+.07,b,q)}
else if(j==3)for(let i=0;i<3;i++)P3(new R.ConeGeometry(.12,.22,6),W,a+.14,h-i*.22,b,q);
else if(j==4)for(let i=0;i<4;i++)P3(new R.IcosahedronGeometry(.14-i*.022,0),W,a,h+i*.14,b,q);
else P3(new R.IcosahedronGeometry(.24,1),W,a,h+.08,b,q)}}
function gunung(){return;const o=new T.Group();o.userData.bebas=1;sc.add(o);
for(let i=0;i<18;i++){if(i==9)continue;const a=i/18*6.283,x=58+Math.cos(a)*200,z=55+Math.sin(a)*185,h=30+(i*7)%4*7,r=27;
const geo=new R.ConeGeometry(r,h,9,4).toNonIndexed(),p=geo.attributes.position;for(let k=0;k<p.count;k++){const Y=p.getY(k);if(Y>-h/2+.1&&Y<h/2-.1){const n=Math.sin(p.getX(k)*7.1+Y*3.3+p.getZ(k)*5.7);p.setX(k,p.getX(k)*(1+n*.16));p.setZ(k,p.getZ(k)*(1+n*.16))}}
P3(geo,i%2?0x7f9c82:0x6f8f7c,x,h/2,z,o);P3(new R.ConeGeometry(r*.3,h*.3,9),0xf2f6f7,x,h*.86,z,o);P3(new R.ConeGeometry(r*.12,h*.13,9),0x45c3c9,x,h*.97,z,o);
for(let k=0;k<4;k++){const b=a+3.14+(k-1.5)*.55,X=x+Math.cos(b)*r,Z=z+Math.sin(b)*r;P3(new R.ConeGeometry(2.6,8,7),0x2a7a48,X,4,Z,o)}}
padat(o)}
return{rumah,padat,sekolah,pohon,bunga,gunung}}
