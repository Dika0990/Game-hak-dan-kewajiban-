// NEWDIKA tahap 2: kota, jalan raya, kendaraan, bus, klinik, sekolah, penyakit
function KOTA(c){const{T,sc,q,el,pos,halang,orang,pesan,koin}=c;
const G=new T.Group();G.userData.bebas=1;sc.add(G);const mat={},geo=new T.BoxGeometry(1,1,1);
const B=(w,h,d,w_,x,y,z,p=G)=>{const m=new T.Mesh(geo,mat[w_]||(mat[w_]=new T.MeshLambertMaterial({color:w_})));m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);return m};
const P_=(w,h,d,w_,x,y,z)=>{B(w,h,d,w_,x,y,z);halang.push(new T.Box3(new T.Vector3(x-w/2,y-h/2,z-d/2),new T.Vector3(x+w/2,y+h/2,z+d/2)))};
const nama=(t,x,y,z)=>{const k=document.createElement('canvas');k.width=512;k.height=128;const W=/KLINIK/.test(t)?'#d6336c':/MARKET|WARUNG|PASAR/.test(t)?'#e8590c':/SEKOLAH|GURU|KELAS/.test(t)?'#2b8a3e':'#1864ab';PAPAN_GAYA(k,t,W,'#fff',W);const tx=new T.CanvasTexture(k);tx.anisotropy=4;const m=new T.Mesh(new T.PlaneGeometry(6,1.5),new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.05}));m.position.set(x,y,z);G.add(m)};
const warga=(i,x,z,s=1)=>{const g=orang([i%3,0,i%3,i%3,0,i%4,0,''],s);g.position.set(x,0,z);g.userData.bebas=1;return g};
// tanah dan jalan
B(132,.1,108,0x8fce6a,0,-.04,110);
for(const [w,d,x,z] of [[112,8,0,72],[112,8,0,140],[8,68,52,106],[8,68,-52,106]]){const hr=w>d;if(0)for(let i=-(hr?w:d)/2+4;i<(hr?w:d)/2-3;i+=6)B(hr?3:.25,.02,hr?.25:3,0xffffff,x+(hr?i:0),.07,z+(hr?0:i))}

for(const [x,z] of [[-4.15,77],[4.15,135]]){B(.2,2.4,.2,0x343a40,x,1.2,z);B(1.2,1.2,.15,0x1c7ed6,x,2.8,z);B(.7,.2,.2,0xffffff,x,2.8,z)}

const R3=window.THREE,bulat3=(r,h,w,x,y,z,p=G,rb=r)=>{const m=new R3.Mesh(new R3.CylinderGeometry(r,rb,h,12),new R3.MeshLambertMaterial({color:w}));m.position.set(x,y,z);p.add(m);return m};
bulat3(.34,2.2,0x3f87ad,-5.5,1.1,64.7);for(const y of[.35,1.9])bulat3(.36,.08,0xffffff,-5.5,y,64.7);bulat3(.09,3.6,0xc9ced4,-5.5,4,64.7);bulat3(.18,.2,0x3f87ad,-5.5,5.9,64.7);
B(2.4,.1,.1,0x868e96,-6.3,5.4,64.7);B(.1,.4,.1,0x868e96,-7.1,5.2,64.7);B(.6,1.6,.4,0x55565c,-7.1,4.2,64.7);
const sinyal=[0xe03131,0xffd43b,0x2f9e44].map((w,i)=>{const m=bulat3(.19,.1,w,-7.1,4.7-i*.5,64.92);m.rotation.x=Math.PI/2;m.material=new T.MeshBasicMaterial({color:w});return[m,w]});
const lampu={color:{setHex:h=>sinyal.forEach(([m,w])=>m.material.color.setHex(w==h?w:0x3a3a3a))}};
// trotoar [x0,x1,z0,z1]
const TR=[[-56,26.4,65,68],[32.8,56,65,68],[-56,56,144,147],[56,59,65,147],[-59,-56,65,147],[-48,-4,76,79],[4,48,76,79],[-48,-4,133,136],[4,48,133,136],[-7,-4,79,133],[4,7,79,133],[-48,-45,79,133],[45,48,79,133],[23.4,26.4,1.3,65],[32.8,35.8,7.7,65],[32.8,47.7,7.7,9.5]];
const JL=[[-56,56,68,76],[-56,56,136,144],[48,56,76,136],[-56,-48,76,136],[-4,4,76,136],[26.4,32.8,1.3,68],[32.8,47.7,1.3,7.7],[56,76,68,76],[76,164,16,24],[76,164,116,124],[76,84,24,116],[156,164,24,116]];
for(const[x0,x1,z0,z1]of JL.concat([[-56,-45,68,79],[-56,-45,133,144],[45,56,133,144],[76,87,16,27],[153,164,16,27],[76,87,113,124],[153,164,113,124],[26.4,35.6,1.3,10.5]]))for(let i=TR.length;i--;){const[a,b,d,e]=TR[i],u=Math.max(a,x0),v=Math.min(b,x1),s=Math.max(d,z0),t=Math.min(e,z1);if(v-u<.01||t-s<.01)continue;
TR.splice(i,1,...[[a,u,d,e],[v,b,d,e],[u,v,d,s],[u,v,t,e]].filter(r=>r[1]-r[0]>.01&&r[3]-r[2]>.01));}
for(const[a,b,d,e]of TR){B(b-a,.18,e-d,0xced4da,(a+b)/2,.09,(d+e)/2);const h=b-a>e-d;for(let i=(h?a:d)+2;i<(h?b:e);i+=2)B(h?.08:b-a,.01,h?e-d:.08,0xadb5bd,h?i:(a+b)/2,.19,h?(d+e)/2:i)}
// indeks petak 8 m: hasil sama dengan menelusuri seluruh TR, jauh lebih cepat
const PT=new Map();for(const r of TR)for(let i=Math.floor(r[0]/8);i<=Math.floor(r[1]/8);i++)for(let j=Math.floor(r[2]/8);j<=Math.floor(r[3]/8);j++){const k=i*1000+j;(PT.get(k)||PT.set(k,[]).get(k)).push(r)}
const trotoar=(x,z)=>{const c=PT.get(Math.floor(x/8)*1000+Math.floor(z/8));if(c)for(const r of c)if(x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3])return .18;return 0};window.TROTOAR=trotoar;window.TR=TR;
// jalan ke sekolah
for(const [w,d,x,z] of [[6.4,66.6,29.6,34.7],[21.4,6.4,37,4.5]])0;

// rumah warga, pertokoan, pasar, terminal, pohon
let noRumah=0;const rumah=(x,z)=>{const depan=z>100?-1:1,r=c.RMH.padat(c.RMH.rumah(x,z,depan<0?Math.PI:0,[7,2,9,0,12,5,10][noRumah++%7],9));r.userData.bebas=1;G.add(r);halang.push(new T.Box3(new T.Vector3(x-4.6,0,z-3.8),new T.Vector3(x+4.6,4,z+3.8)))};
rumah(-42,60,0xffe8cc);
[-40,-24,-8,8,24,40].forEach((x,i)=>rumah(x,154,[0xffe8cc,0xd0ebff,0xd3f9d8][i%3]));
[12,23,34].forEach((x,i)=>{P_(9,3.6,5,[0xffd43b,0x74c0fc,0xf783ac][i],x,1.8,90);B(9.8,.35,5.8,0x8d4a3a,x,3.75,90);B(8.6,.35,4.6,0xa65a46,x,4.1,90);B(9.2,.4,5.2,0x6d6a66,x,.2,90);for(const u of[-4.45,0,4.45])B(.3,3.6,.2,0xfff4dc,x+u,1.8,87.45);
for(const u of[-2.6,2.6]){B(3,1.9,.12,0xfff4dc,x+u,1.55,87.44);B(2.7,1.6,.14,0x5fa8d3,x+u,1.55,87.41);B(.1,1.6,.18,0xfff4dc,x+u,1.55,87.4);B(2.7,.1,.18,0xfff4dc,x+u,1.7,87.4);for(const k of[-.9,0,.9])B(.55,.45,.2,[0xe8590c,0x2f9e44,0xd6336c][k<0?0:k?2:1],x+u+k,1,87.38)}
B(1.3,2.4,.16,0x7a4a2a,x,1.2,87.42);B(.14,.14,.1,0xffd43b,x+.4,1.2,87.3);for(let k=0;k<12;k++)B(.78,.14,1.5,k%2?0xffffff:[0xd9480f,0x1864ab,0xa61e4d][i],x-4.3+k*.78,2.9,86.8);
B(4.6,.7,.2,0x23345c,x,3.45,87.4);nama(['TOKO ROTI','TOKO MAINAN','TOKO BUNGA'][i],x,4.9,87.2)});
for(let i=0;i<8;i++){const x=10+(i%4)*8,z=106+(i>>2)*9;P_(4,1,2,0xa9713f,x,.5,z);B(5,.25,3,i%2?0xf03e3e:0x1c7ed6,x,3,z);B(.15,3,.15,0x495057,x-2,1.5,z);B(.15,3,.15,0x495057,x+2,1.5,z);for(let j=0;j<4;j++)B(.5,.5,.5,[0xff922b,0x37b24d,0xf03e3e,0xfcc419][j],x-1.2+j*.8,1.25,z);if(i%3==0)warga(i,x,z+2.2)}
for(let i=0;i<22;i++){const x=i<11?-62:62,z=62+(i%11)*9;const p=c.RMH.padat(c.RMH.pohon(x,z,i%3==0?1:i%2*2,1,G));halang.push(new T.Box3(new T.Vector3(x-.35,0,z-.35),new T.Vector3(x+.35,2.4,z+.35)))}
// klinik besar (atap terbuka agar isinya terlihat)
const ATAS=new T.Group();ATAS.userData.bebas=1;sc.add(ATAS);
const SISI={f:new T.Group(),b:new T.Group(),l:new T.Group(),r:new T.Group()};for(const g of Object.values(SISI)){g.userData.bebas=1;sc.add(g)}
const H=(w,d,x,z)=>halang.push(new T.Box3(new T.Vector3(x-w/2,0,z-d/2),new T.Vector3(x+w/2,2.4,z+d/2)));
for(const [w,d,x,z,k] of [[24.5,.5,-24,122,'b'],[.5,21.5,-36,111,'l'],[.5,21.5,-12,111,'r'],[10.25,.5,-31.125,100,'f'],[10.25,.5,-16.875,100,'f']]){H(w,d,x,z);B(w,1.3,d,0x74c0fc,x,.65,z);B(w,2.7,d,0xf8f9fa,x,2.65,z,SISI[k])}
for(const x of [-33.5,-30,-18,-14.5])B(2,1.5,.7,0xa5d8ff,x,2.6,100,SISI.f);for(const z of [105,111,117]){B(.7,1.5,2.4,0xa5d8ff,-36,2.6,z,SISI.l);B(.7,1.5,2.4,0xa5d8ff,-12,2.6,z,SISI.r)}
B(4,.8,.5,0xf8f9fa,-24,3.6,100,SISI.f);for(const x of [-26.1,-21.9]){B(.25,3.2,.7,0x1c7ed6,x,1.6,100,SISI.f)}
B(25,.4,23,0xe9ecef,-24,4.2,111,ATAS);B(25.4,.5,.6,0xe03131,-24,4.3,99.6,ATAS);B(25.4,.5,.6,0xe03131,-24,4.3,122.4,ATAS);for(const x of [-36.4,-11.6])B(.6,.5,23.4,0xe03131,x,4.3,111,ATAS);

B(7,.3,1,0xe03131,-24,3.4,99.3,ATAS);nama('KLINIK',-24,5.4,99.1);const papanKlinik=G.children[G.children.length-1];papanKlinik.rotation.y=Math.PI;ATAS.add(papanKlinik);B(2.4,.7,.3,0xe03131,-31.7,5.4,99.3,ATAS);B(.7,2.4,.3,0xe03131,-31.7,5.4,99.3,ATAS);
for(const [w,x] of [[4.25,-33.625],[9,-24],[4.25,-14.375]])P_(w,4,.3,0xa5d8ff,x,2,111);P_(.3,4,10.6,0xa5d8ff,-24,2,116.45);
sc.onBeforeRender=(r,s_,k)=>{const v=G.visible,p=k.position;SISI.f.visible=v&&!(dalam&&p.z<100);SISI.b.visible=v&&!(dalam&&p.z>122);SISI.l.visible=v&&!(dalam&&p.x<-36);SISI.r.visible=v&&!(dalam&&p.x>-12)};
B(24,.06,22,0xe7f5ff,-24,.06,111);for(let x=-34;x<-13;x+=4)for(let z=102;z<121;z+=4)B(2,.02,2,0xd0ebff,x,.1,z);
// resepsionis & ruang tunggu
P_(4,1.1,1.2,0x1c7ed6,-31,.55,106);B(4.3,.12,1.5,0xf8f9fa,-31,1.16,106);B(.9,.6,.12,0x343a40,-31.8,1.55,106.1);
for(const z of[103,106.4])for(let i=0;i<4;i++){const x=-19+i*1.5;P_(1,.6,.9,0x37b24d,x,.3,z);B(1,.8,.18,0x2b8a3e,x,1,z-.45)}
for(const x of[-34.8,-13.2]){P_(.8,.6,.8,0x8a5a2b,x,.3,101.2);B(.9,.9,.9,0x2b8a3e,x,1.05,101.2)}
P_(.7,1.3,.7,0xf8f9fa,-35.2,.65,108.5);B(.5,.6,.5,0x74c0fc,-35.2,1.6,108.5);
// kusen pintu dan sekat ruang
for(const x of[-30,-18]){for(const s of[-1.5,1.5])B(.2,2.6,.45,0x1971c2,x+s,1.3,111);B(3.2,.3,.45,0x1971c2,x,2.75,111);B(3,1.1,.3,0xa5d8ff,x,3.45,111)}
// lampu plafon, poster, jam dinding
for(const x of[-30,-18])for(const z of[105.5,116]){const l=B(3,.08,.8,0xffffff,x,3.95,z);l.material=new T.MeshBasicMaterial({color:0xfffbe6})}
for(const[x,z,w]of[[-35.7,104,0x69db7c],[-35.7,117,0xffa8a8],[-12.3,104,0xffd43b],[-12.3,117,0x91a7ff]]){B(.06,1.3,1.8,0x23345c,x,2.2,z);B(.1,1.1,1.6,w,x,2.2,z)}
B(.9,.9,.08,0x343a40,-24,3.3,110.8);B(.75,.75,.1,0xffffff,-24,3.3,110.78);B(.06,.3,.12,0x111111,-24,3.42,110.76);B(.25,.06,.12,0x111111,-23.9,3.3,110.76);
// ruang periksa: meja dokter, kursi, ranjang periksa, lemari obat, wastafel
P_(2.4,1,1.2,0xa9713f,-32,.5,114.5);B(.8,.6,.12,0x343a40,-32.6,1.35,114.5);
for(const[z,d]of[[115.8,.4],[113,-.4]]){P_(.8,.6,.8,0x1c7ed6,-32,.3,z);B(.8,.8,.15,0x1864ab,-32,1,z+d)}
P_(1.6,.8,3.6,0xf8f9fa,-34.9,.4,119);B(1.2,.25,.8,0x74c0fc,-34.9,.95,120.3);
P_(2.4,2.2,.8,0xffffff,-28,1.1,121.2);B(.6,.18,.05,0xe03131,-28,1.6,120.78);B(.18,.6,.05,0xe03131,-28,1.6,120.78);
P_(1,.9,.8,0xced4da,-25,.45,112);B(.7,.15,.5,0x74c0fc,-25,.98,112);
// ruang perawatan: dua ranjang, tirai, tiang infus, monitor
for(const x of[-20.5,-14.5]){P_(2,.8,4,0xffffff,x,.4,119);B(1.6,.25,.9,0x74c0fc,x,.95,120.4);B(1.9,.15,2.4,0x99e9f2,x,.88,118.2);B(2,1.2,.2,0x868e96,x,.9,121.2);
B(.12,2.4,.12,0xadb5bd,x-1.5,1.2,120.5);B(.45,.65,.2,0xa5d8ff,x-1.5,2.4,120.5)}
P_(.15,1.7,4,0x66d9e8,-17.5,1.15,119);B(.15,.12,4.4,0xadb5bd,-17.5,2.2,119);
P_(1,1.2,1,0x868e96,-13,.6,115);B(.9,.7,.3,0x343a40,-13,1.55,115);B(.6,.4,.05,0x69db7c,-13,1.55,114.83);
// atap pelana (disembunyikan saat pemain di dalam)
for(const s of[-1,1])B(25.8,.3,11.9,0xc92a2a,-24,5.65,111+s*5.7,ATAS).rotation.x=s*.214;
B(26,.35,.6,0x862e2e,-24,6.95,111,ATAS);
for(const x of[-36.1,-11.9])[[20,4.7],[13,5.35],[6,6]].forEach(([d,y])=>B(.3,.65,d,0xf8f9fa,x,y,111,ATAS));
nama('RESEPSIONIS',-31,3,106);nama('RUANG TUNGGU',-16.5,3,103);nama('RUANG PERIKSA',-30,3,118);nama('RUANG PERAWATAN',-18,3,118);
const petugas=warga(1,-31,107.15);petugas.rotation.y=Math.PI;petugas.tangan.forEach(k=>k.rotation.x=-1.15);
const dokter=warga(2,-32,115.75);dokter.rotation.y=Math.PI;dokter.position.y=.6-.64*dokter.scale.y;dokter.kaki.forEach(k=>k.rotation.x=-1.45);dokter.tangan.forEach(k=>k.rotation.x=-1);warga(0,-17.5,114.5);
B(18,.03,12,0x868e96,-24,.07,90);for(let i=0;i<6;i++)B(.15,.02,5,0xffffff,-32+i*3.2,.09,92);
// halte
const halte=(x,z,w_,t)=>{const R3=window.THREE,o=new T.Group();o.position.set(x,0,z);o.rotation.y=z>100?Math.PI:0;G.add(o);const A=0x41454f;
for(const u of[-2.7,2.7])for(const v of[-1,1])B(.2,3.1,.2,A,u,1.55,v,o);
const atapH=new R3.Mesh(new R3.CylinderGeometry(1.7,1.7,6.2,16,1,true,-.9,1.8),new R3.MeshLambertMaterial({color:0x6b707b,side:R3.DoubleSide}));atapH.rotation.z=Math.PI/2;atapH.rotation.x=-Math.PI/2;atapH.position.y=2.05;o.add(atapH);
for(const u of[-3,0,3])B(.22,.14,2.7,A,u,3.45,0,o);for(const v of[-1.3,1.3])B(6.3,.2,.2,A,0,3.1,v,o);
const kaca=new R3.Mesh(new R3.BoxGeometry(5.3,2.3,.06),new R3.MeshLambertMaterial({color:0xcfe4f0,transparent:true,opacity:.45}));kaca.position.set(0,1.75,-1);o.add(kaca);B(5.5,.12,.12,A,0,.55,-1,o);
B(3.4,.18,.8,0xb87a45,-.6,.9,-.5,o);for(const u of[-2,.8])B(.22,.85,.5,A,u,.43,-.5,o);
B(1.4,2.2,.2,A,2,1.75,-.8,o);B(1.2,2,.06,0x1c62c4,2,1.75,-.67,o);B(.6,.6,.05,0x9fdcff,2,2.3,-.62,o);B(.45,.22,.06,0x1c62c4,2,2.38,-.6,o);[0x51cf66,0x51cf66,0xffd43b].forEach((w,i)=>{B(.16,.16,.05,w,1.6,1.7-i*.32,-.62,o);B(.6,.1,.05,0x9fdcff,2.15,1.7-i*.32,-.62,o)});
B(6.2,.1,2.6,0xbfc3c9,0,.05,0,o);B(.8,1.1,.8,0x2f9e44,-3.7,.55,-.5,o);B(.92,.14,.92,0x1e6b30,-3.7,1.17,-.5,o);
const s_=z>100?-1:1;for(const[u,v,a,b]of[[-3.7,-.5,.9,.9],[-.6,-.5,3.4,.8],[2,-.8,1.4,.3],[0,-1,5.4,.2],[-2.7,1,.25,.25],[2.7,1,.25,.25]]){const X=x+s_*u,Z=z+s_*v;halang.push(new R3.Box3(new R3.Vector3(X-a/2,0,Z-b/2),new R3.Vector3(X+a/2,2.4,Z+b/2)))}nama(t,x,4.6,z)};
halte(-30,63.5,0xfcc419,'BUS SEKOLAH');halte(20,148.5,0xfcc419,'BUS SEKOLAH');halte(18,63.5,0x1c7ed6,'HALTE');halte(-25,148.5,0x1c7ed6,'HALTE');
halte(42,11,0xfcc419,'HALTE SEKOLAH');
const gabung=grup=>{const kel=new Map();for(const m of [...grup.children]){if(!m.isMesh||m.geometry!==geo||!m.material.isMeshLambertMaterial)continue;m.updateMatrix();const g=geo.clone().applyMatrix4(m.matrix).toNonIndexed();if(!kel.has(m.material))kel.set(m.material,[]);kel.get(m.material).push(g);grup.remove(m)}
for(const [mt,l] of kel){const g=new T.BufferGeometry();for(const [k,n] of [['position',3],['normal',3]]){const a=new Float32Array(l.reduce((t,x)=>t+x.attributes[k].array.length,0));let o=0;for(const x of l){a.set(x.attributes[k].array,o);o+=x.attributes[k].array.length}g.setAttribute(k,new T.BufferAttribute(a,n))}grup.add(new T.Mesh(g,mt))}};
gabung(G);gabung(ATAS);Object.values(SISI).forEach(gabung);let dalam=false;
// kendaraan: satu lajur searah mengelilingi jalan
const R0=[[-52,72],[52,72],[52,140],[-52,140]],R1=[[-52,72],[0,72],[0,140],[-52,140]],R2=[[28.1,68],[28.1,3],[46,3],[46,6],[31.1,6],[31.1,68]];
const panjang=r=>r.reduce((t,p,i)=>{const n=r[(i+1)%r.length];return t+Math.hypot(n[0]-p[0],n[1]-p[1])},0);
const titik=(s,r=R0)=>{let x=0,z=0;for(let i=-3;i<=3;i++){const p=patah(s+i*2,r);x+=p[0]/7;z+=p[1]/7}const a=patah(s-4,r),b=patah(s+4,r);return[x,z,Math.atan2(b[0]-a[0],b[1]-a[1])]};
const patah=(s,r)=>{const L=panjang(r);s=(s%L+L)%L;for(let i=0;;i++){const p=r[i],n=r[(i+1)%r.length],d=Math.hypot(n[0]-p[0],n[1]-p[1]);if(s<=d)return[p[0]+(n[0]-p[0])*s/d,p[1]+(n[1]-p[1])*s/d,Math.atan2(n[0]-p[0],n[1]-p[1])];s-=d}};
const jam=()=>new Date().getHours();
const buat=(jenis,s,v,dmg,w,h,p,warna,henti,buka)=>{const g=new T.Group();G.add(g);KENDARAAN(jenis,g,w,h,p,warna);return{jenis,s,v,dmg,p,g,henti,buka,diam:0,akhir:-1,r:R0,m:'jalan',k:0}};
const V=[buat('taksi',60,9,15,2.4,1.6,4.2,0xe03131,[],[5,23]),buat('sport',230,9,15,2.4,1.6,4.2,0x7048e8,[],[6,20]),buat('motor88',150,12,8,.7,.9,2,0x2f9e44,[],[5,23]),buat('skuter',300,11,8,.7,.9,2,0x343a40,[],[6,19]),buat('bus',120,7,25,2.8,3,8,0x1c7ed6,[77,249],[5,22]),buat('sekolah',5,7,25,2.8,3,8,0xfcc419,[22,174,372],[6,17])];
V[1].r=V[3].r=R1;V[5].r=[[-52,72],[28.1,72],[28.1,3],[46,3],[46,6],[31.1,6],[31.1,72],[52,72],[52,140],[-52,140]];V[1].s=100;V[3].s=220;
[-36,-24,-15,-8,14,24].forEach((x,i)=>{const v=V[[5,4,1,3,0,2][i]];v.park=x;const h=new Date().getHours();if(v.jenis=='sekolah'?!/berangkat|pulang/.test(JADWAL.fase()):h<v.buka[0]||h>=v.buka[1]){v.m='parkir';v.k=1}B(v.jenis=='motor'?4:6,.03,10,0x868e96,x,.05,128)});
for(const[j,s,r]of[['polisi',95,R0],['box',180,R0],['pickup',260,R0],['suv',330,R0],['sedan',34,R1],['biru',170,R1]].filter(a=>!window.HEMAT||!['box','pickup','suv','biru'].includes(a[0]))){const v=buat(j,s,8,12,2.4,1.8,4.4,0,[],[0,24]);v.r=r;V.push(v)}
const antar=buat('sekolah',2,7,25,2.8,3,8,0xfcc419,[2,79],[0,24]);antar.r=R2;V.push(antar);
const SUPIR={taksi:52,sport:50,bus:54,sekolah:71,ambulans:37,polisi:41,box:39,pickup:43,suv:58,sedan:60,biru:47};
V.forEach(v=>{if(v.jenis=='motor88'||v.jenis=='skuter'){const u=new T.Group();AVATAR3D(null,u,v.jenis=='skuter'?55:53,T.Group);u.scale.setScalar(.72);u.position.set(0,.55,-.3);u.kaki.forEach(q_=>q_.rotation.x=-1.25);u.tangan.forEach(q_=>q_.rotation.x=-1);const h_=PEMAHAT(.45);h_.kotak(1.15,.6,1.1,v.jenis=='skuter'?0x343a40:0xe03131,0,2.6,0,u);h_.selesai();v.g.add(u);return}const o=new T.Group(),s=AVATAR3D(null,o,v===antar?70:SUPIR[v.jenis],T.Group),bs=v.jenis=='bus'||v.jenis=='sekolah';o.scale.setScalar(s*.6);o.position.set(.45,bs?1.15:.55,v.jenis=='sekolah'?v.p*.22:bs?v.p/2-1:(v.jenis=='ambulans'||v.jenis=='box'?1.25:0));o.kaki.forEach(q_=>q_.rotation.x=-1.4);o.tangan.forEach(q_=>q_.rotation.x=-1.1);v.g.add(o)});
const bis=V[5],KAP=8,HENTI={22:0,372:1},ASAL=[[-36,62],[24,150]],HAL=[[-30,63.5],[20,148.5]];
const titikTunggu=(n,i)=>[HAL[n][0]-2+i*2,HAL[n][1]+(i==2?0:(n?-.6:.6))];
const siswa=[0,1].flatMap(n=>[0,1,2].map(i=>{const g=warga(i+n,...titikTunggu(n,i),.75);return{g,n,i,m:'tunggu',t:0}}));
const jalanKe=(o,x,z,dt)=>{const p=o.g.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),l=Math.min(d,2.6*dt);if(d>.05){p.x+=dx/d*l;p.z+=dz/d*l;o.g.rotation.y=Math.atan2(dx,dz)}if(window.DEKAT?.(p)??true)o.g.kaki.forEach((k,j)=>k.rotation.x=d>.05?Math.sin(waktu*9+j*3.14)*.6:0);return d<.3};
const pintu=()=>{const[x,z,a]=titik(bis.s,bis.r);return[x+Math.cos(a)*2,z-Math.sin(a)*2,a]};
let giliran=0;
const REM=7,ZB=[{x:-6,z:72,hx:1.6,hz:4.2,lampu:1},...[16,34,50].map(z=>({x:29.6,z,hx:3.6,hz:1.7}))],SP=[{x:0,z:72,hx:5.5,hz:4.5},{x:0,z:140,hx:5,hz:5}];
const masukKe=(r,Z)=>{const L=panjang(r),out=[];let dlm=true;for(let q_=0;q_<L+.2;q_+=.2){const[x,z]=titik(q_,r),d=Math.abs(x-Z.x)<Z.hx&&Math.abs(z-Z.z)<Z.hz;if(d&&!dlm)out.push(q_%L);dlm=d}return out};
for(const r of new Set([R0,R1,R2,...V.map(v=>v.r)])){r.zb=ZB.flatMap(Z=>masukKe(r,Z).map(s=>({s,Z})));r.sp=SP.flatMap(Z=>masukKe(r,Z).map(s=>({s,Z})))}
const aman=Z=>V.every(v=>v.m!='jalan'||v.r.zb.every(e=>{if(e.Z!==Z)return true;const L=panjang(v.r),d=((e.s-v.s)%L+L*1.5)%L-L/2,kc=v.kc||0;return d<-v.p/2-3||(kc<.3?d>v.p/2+.8||d<-v.p/2-1:d>v.p/2+kc*kc/(2*REM)+2.5)}));
const diZebra=(Z,x,z)=>Math.abs(x-Z.x)<Z.hx&&Math.abs(z-Z.z)<Z.hz;
const boleh=(x,z,nx)=>{for(const Z of ZB){if(Z.lampu||Math.abs(z-Z.z)>2)continue;if(Math.abs(x-Z.x)>=3.5&&Math.abs(nx-Z.x)<3.5){Z.tunggu=waktu;return aman(Z)}}return true};
const JLR=[[[-25,66.5],[-8,66.5],[-8,77.5],[-25,77.5],[-8,77.5],[-8,66.5]],[[24.9,2],[24.9,23],[34.3,23],[34.3,0],[24.9,0]],[[34.3,45],[34.3,23],[24.9,23],[24.9,55],[24.9,23],[34.3,23]],[[57.5,80],[57.5,130]],[[-57.5,130],[-57.5,80]],[[5.5,82],[5.5,130]],[[-5.5,128],[-5.5,84]],[[-40,145.5],[30,145.5]]];
const PJ=JLR.map((j,i)=>({g:warga(i+4,...j[0],i%3?1:.8),j,i:1,y:0}));
const hidupPejalan=dt=>{for(const o of PJ){const p=o.g.position,[x,z]=o.j[o.i],prev=o.j[(o.i+o.j.length-1)%o.j.length];
const Z=ZB.find(Z=>Z.lampu?Math.abs(x-Z.x)<1&&Math.abs(prev[0]-Z.x)<1&&(prev[1]-Z.z)*(z-Z.z)<0:Math.abs(z-Z.z)<1&&(prev[0]-Z.x)*(x-Z.x)<0);
if(Z&&Math.hypot(p.x-prev[0],p.z-prev[1])<(Z.lampu?.2:1.2)&&!o.jalan){const t=waktu%20,ok=Z.lampu?t>13.2&&t<15&&aman(Z):(Z.tunggu=waktu,aman(Z));if(!ok){o.g.rotation.y=Math.atan2(x-p.x,z-p.z)+Math.sin(waktu*3)*.8;o.g.kaki.forEach(k=>k.rotation.x=0);p.y=trotoar(p.x,p.z);continue}o.jalan=1}
if(jalanKe(o,x,z,dt)){o.i=(o.i+1)%o.j.length;o.jalan=0}p.y=trotoar(p.x,p.z)}};
const isiBus=()=>siswa.filter(o=>o.m=='bus').length;
const SEK=[42,-29],tunggu=o=>o.pulang?[39+(o.n*3+o.i)*1.2,10]:titikTunggu(o.n,o.i);
const lihat=(o,m)=>{o.m=m;o.g.visible=m!='rumah'&&m!='sekolah'&&m!='bus';o.g.rotation.z=0};
let awal=true;
const hidupSiswa=dt=>{giliran-=dt;const berhenti=bis.m=='jalan'&&bis.diam>0,[dx,dz,a]=pintu(),f=JADWAL.fase();let antre=0;
for(const o of siswa){const p=o.g.position;p.y=0;
if(awal){const di=f=='belajar'||f=='istirahat'||f=='pulang';o.pulang=f=='rapat';lihat(o,di?'sekolah':'rumah');p.set(...[ASAL[o.n][0],0,ASAL[o.n][1]])}
if(f=='tutup'){o.pulang=false;if(o.m!='rumah')lihat(o,'rumah');continue}
const turunDi=o.pulang?(o.n?372:22):174,naikDi=o.pulang?174:(o.n?372:22);
if(o.m=='rumah'){if(f=='berangkat'){o.pulang=false;p.set(ASAL[o.n][0],0,ASAL[o.n][1]);lihat(o,'tunggu')}}
else if(o.m=='sekolah'){if(f=='pulang'||f=='rapat'){o.pulang=true;p.set(SEK[0],0,SEK[1]);lihat(o,'tunggu')}else if(f=='berangkat'&&o.pulang){lihat(o,'rumah')}else{o.g.visible=f=='istirahat';if(o.g.visible){const u=waktu*.5+o.n*3+o.i*2;jalanKe(o,31+Math.cos(u)*4,-15+Math.sin(u)*4,dt)}}}
else if(o.m=='tunggu'){if(berhenti&&bis.akhir==naikDi&&isiBus()<KAP){o.m='antre';continue}const[x,z]=tunggu(o);if(jalanKe(o,x,z,dt)){o.g.rotation.y=Math.PI;o.g.rotation.z=Math.sin(waktu*3+o.i*3)*.05}}
else if(o.m=='antre'){o.g.rotation.z=0;if(!berhenti){o.m='tunggu';continue}bis.diam=Math.max(bis.diam,1);const n=antre++;if(jalanKe(o,dx-Math.sin(a)*n*1.3,dz-Math.cos(a)*n*1.3,dt)&&!n&&giliran<0){o.m='naik';o.t=0;giliran=1}}
else if(o.m=='naik'){bis.diam=Math.max(bis.diam,1);o.t+=dt;p.set(dx-Math.cos(a)*o.t*1.5,Math.min(.6,o.t),dz+Math.sin(a)*o.t*1.5);if(o.t>.8)lihat(o,'bus')}
else if(o.m=='bus'){if(berhenti&&bis.akhir==turunDi){bis.diam=Math.max(bis.diam,1);if(giliran<0){giliran=1.2;o.t=0;lihat(o,'turun');p.set(dx,.6,dz)}}}
else if(o.m=='turun'){o.t+=dt;p.set(dx,Math.max(0,.6-o.t),dz);if(o.t>.7)o.m='jalan'}
else if(o.m=='jalan'){const t=o.pulang?ASAL[o.n]:SEK;if(jalanKe(o,t[0],t[1],dt))lihat(o,o.pulang?'rumah':'sekolah')}}
awal=false};
// kondisi badan
let air=100,demam=false,kebal=0,waktu=0,cekSakit=60,rawat=0,daftar=false,naik=null;
const simpan=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},baca=k=>{try{return localStorage.getItem(k)}catch{return null}};
demam=baca('hkDemam')=='1';
const hari=new Date().toDateString();let bolos=false;
const status=q('#air');
const kotak=(judul,pilihan)=>{let d=q('#dlg');if(!d){d=document.createElement('div');d.id='dlg';d.style.cssText='position:absolute;z-index:31;left:50%;top:50%;transform:translate(-50%,-50%);width:min(300px,80%);background:#fffdf3;color:#23345c;border-radius:14px;padding:12px;text-align:center';el.appendChild(d)}d.hidden=false;d.innerHTML='<p>'+judul+'</p>';for(const [t,f] of pilihan){const b=document.createElement('button');b.textContent=t;b.style.cssText='margin:3px;padding:8px 12px;font-size:15px;border-radius:10px';b.onclick=()=>{d.hidden=true;f&&f()};d.appendChild(b)}};
const SOAL=[['7 × 8 = ?',['54','56','64'],1],['Sebelum menyeberang jalan, kita …',['Lihat kanan dan kiri','Berlari saja','Menutup mata'],0],['Air diminum agar tubuh …',['Mengantuk','Tidak dehidrasi','Demam'],1]];
// pintu klinik: dua daun berengsel
const PINTU=new T.Group();PINTU.userData.bebas=1;sc.add(PINTU);
const daun=[-1,1].map(s=>{const e=new T.Group();e.position.set(-24+s*2,0,100);PINTU.add(e);B(2,3.2,.16,0x1c7ed6,-s,1.6,0,e);B(1.5,1.6,.2,0xbfe3ff,-s,2,0,e);B(.12,.5,.34,0xffd43b,-s*1.75,1.4,0,e);return e});
H(4,.4,-24,100);let aksiPintu=null;
const tanda=(t,x,y,z,k=.5)=>{nama(t,x,y,z);G.children.at(-1).scale.setScalar(k)};
const ruang=(x,w,d,lantai_,dinding)=>{B(w*2,.1,d*2,lantai_,x,0,0);B(w*2,8,.2,dinding,x,4,-d-.1);for(const s of[-1,1])B(.2,8,d*2,dinding,x+s*(w+.1),4,0);B(w*2,1.1,.06,0x4f8f9a,x,.55,-d+.02)};
const meja=(x,z,monitor)=>{halang.push(new T.Box3(new T.Vector3(x-.4,0,z+.65),new T.Vector3(x+.4,1.4,z+1.35)));P_(2,.12,1,0xc98d52,x,1,z);for(const s of[-.85,.85])B(.14,1,.8,0x8d5f36,x+s,.5,z);const k=monitor?0x2b3038:0x1c6fb0;B(.8,.1,.7,k,x,.6,z+1);B(.8,.55,.1,k,x,1.12,z+1.35);for(const i of[-.33,.33]){for(const j of[-.27,.27])B(.08,.6,.08,0x3a3f47,x+i,.3,z+1+j);B(.08,.4,.08,0x3a3f47,x+i,.8,z+1.35)}if(monitor){B(.8,.55,.08,0x222831,x,1.45,z-.2);B(.7,.45,.02,0x9fd4ee,x,1.45,z-.15);B(.1,.15,.1,0x222831,x,1.13,z-.2);B(.7,.05,.25,0x3a3f47,x,1.09,z+.2)}else{B(.5,.06,.4,0xffffff,x-.2,1.09,z);B(.35,.09,.45,0xd9534f,x+.5,1.1,z)}};
// lorong: loker biru, pintu kelas, tangga
ruang(-300,16,4,0xe9ecef,0xf1f3f5);
const PINTU_L=[[-311,'KELAS 1','kelas1',0xe8590c],[-305,'KELAS 2','kelas2',0xe8590c],[-299,'KELAS 3','sekolah',0x1c4e99],[-293,'RUANG GURU','guru',0x8d5f36],[-287,'TOILET','wc',0x2b8a3e]];
for(const[x,t,,w]of PINTU_L){B(2,3,.16,w,x,1.5,-3.95);B(.7,.9,.05,0xbfe3ff,x,2.1,-3.85);tanda(t,x,3.5,-3.8,.33);for(const s of[1.6,2.5])if(x+s<-286){P_(.8,2.4,.6,0x1c7ed6,x+s,1.2,-3.7);B(.5,.08,.05,0x0b4f8a,x+s,2,-3.38)}}
// ruang guru
ruang(-360,12,8,0xf0e2c4,0xe9e4d4);for(const x of[-365,-360,-355])for(const z of[0,3.6])meja(x,z,true);
P_(5,.15,2,0x8d5f36,-357,1,-4);for(const x of[-359,-357,-355]){for(const z of[-5.1,-2.9]){const o=z<-4?-.3:.3;B(.7,.1,.6,0x6b4226,x,.6,z);B(.7,.7,.1,0x6b4226,x,1,z+o);for(const i of[-.28,.28])for(const j of[-.22,.22])B(.08,.6,.08,0x4a2e1a,x+i,.3,z+j)}B(.5,.03,.35,0xffffff,x,1.09,-4)}for(const x of[-359.3,-354.7])for(const z of[-4.6,-3.4])B(.14,.95,.14,0x6b4226,x,.48,z);
for(const x of[-367.5,-364.8]){P_(2.4,3,.7,0x8d5f36,x,1.5,-7.5);for(let k=0;k<12;k++)B(.25,.55,.1,[0xd9534f,0x1c7ed6,0x2f9e44,0xf2b134][k%4],x-.9+(k%6)*.36,1+(k>5)*1,-7.1);B(.3,.5,.3,0xffd43b,x,3.3,-7.5)}
B(3,1.6,.08,0xffffff,-360.5,2.4,-7.9);B(.1,3,.1,0xadb5bd,-362.6,1.5,-7);B(.9,.3,.05,0xd62828,-362.1,2.85,-7);B(.9,.3,.05,0xffffff,-362.1,2.55,-7);tanda('RUANG GURU',-355,3.3,-7.85,.45);P_(3,.9,1.1,0xe8d8bc,-353,.45,5);P_(.6,1.6,.6,0xf1f3f5,-352,.8,-6);B(.5,.6,.5,0x74c0fc,-352,1.9,-6);
// kelas 1 dan 2
for(const[x,n]of[[-420,1],[-460,2],[-540,4],[-580,5],[-620,6]]){ruang(x,12,8,0xc9925a,0xf8e9c8);B(8,2,.1,0x1f4d38,x-1,2.2,-7.9);B(2.6,1.6,.12,0xffffff,x+5,2.2,-7.9);tanda('KELAS '+n,x,3.7,-7.8,.4);P_(2.4,1,1,0xc98d52,x+5,.5,-5.5);for(const a of[-5,0,5])for(const z of[-2.5,.8])meja(x+a,z)}
// toilet
ruang(-500,8,5,0xdbe9f4,0xf8f9fa);
for(let i=0;i<16;i++)for(let j=0;j<10;j++)if((i+j)%2)B(1,.02,1,0xa9cbe0,-507.5+i,.06,-4.5+j);
for(let i=0;i<16;i++)B(.96,.9,.04,i%2?0x4a8ba8:0x8fb5b0,-507.5+i,1.55,-4.97);
for(const x of[-505.4,-502.8,-500.2]){B(.15,2.3,2.2,0x14608f,x,1.25,-3.9);B(.2,.1,2.2,0xadb5bd,x,2.45,-3.9)}
for(const x of[-504.1,-501.5]){P_(.8,.6,.9,0xf1f3f5,x,.3,-4.2);B(.85,.1,.95,0x343a40,x,.65,-4.2);B(.6,.03,.65,0x4dabf7,x,.72,-4.2);B(.85,.9,.3,0xf1f3f5,x,1,-4.8);B(.2,.08,.15,0x495057,x,1.5,-4.8);const e=new T.Group();e.position.set(x-1.15,0,-2.8);e.rotation.y=-1.1;G.add(e);B(1.1,2,.1,0x4a93b8,.55,1.3,0,e);B(.12,.12,.2,0xffd43b,.95,1.3,0,e)}
for(const x of[-498,-496]){B(.3,.8,.3,0xced4da,x,.4,-4.55);P_(1.2,.2,.8,0xffffff,x,.9,-4.5);B(.8,.03,.45,0x4dabf7,x,1.02,-4.45);B(.1,.3,.1,0x343a40,x,1.15,-4.8);B(.1,.08,.3,0x343a40,x,1.3,-4.65);B(.15,.25,.15,0x2f9e44,x+.45,1.13,-4.75);B(1.2,1.4,.06,0x343a40,x,2.4,-4.94);B(1,1.2,.04,0x9fd4ee,x,2.4,-4.89)}
P_(.9,.8,.8,0x2b8a3e,-493.8,.4,-4.3);B(1,.12,.9,0x1b5e2a,-493.8,.86,-4.3);tanda('TOILET',-497,3.6,-4.85,.4);
{const GS=new T.Group();GS.userData.bebas=1;sc.add(GS);[...G.children].filter(o=>o.position.x<-250).forEach(o=>GS.add(o))}
const bukaPintu=masuk=>{aksiPintu={masuk,t:0,x:pos.x,z:pos.z};c.sfx(masuk?'lanjut':'kembali')};
const gerakPintu=dt=>{const a=aksiPintu;a.t+=dt;const t=a.t,s=(u,v)=>Math.max(0,Math.min(1,(t-u)/(v-u))),depan=a.masuk?98.4:101.6,ujung=a.masuk?102.6:97.4;
const k=s(0,.7),j=s(1.4,3);pos.set(a.x+(-24-a.x)*k,0,t<1.4?a.z+(depan-a.z)*k:depan+(ujung-depan)*j);c.P.rotation.y=a.masuk?0:Math.PI;
const buka=s(.7,1.4)-s(3,3.7);daun.forEach((e,i)=>e.rotation.y=(i?1:-1)*(a.masuk?-1:1)*buka*1.6*-1);
c.P.tangan[1].rotation.x=t>.7&&t<1.4?-1.4:c.P.tangan[1].rotation.x;if(t>=3.7)aksiPintu=null};
let wc=null;const titikWC=[[-504,-3,'Bersihkan WC']];
const panelWC=()=>{let d=q('#wcTugas');if(!d){d=document.createElement('div');d.id='wcTugas';d.style.cssText='position:absolute;left:50%;top:44px;transform:translateX(-50%);z-index:5;background:#fff;color:#23345c;border:2px solid #ff922b;border-radius:10px;padding:5px 10px;font-size:13px;white-space:nowrap;pointer-events:none';el.append(d)}d.hidden=!wc;if(wc)d.textContent='🧽 Bersihkan WC sekolah: '+wc.size+'/1'};
let kunciWC='';
const belajar=()=>{if(wc)return pesan('Selesaikan dulu tugas membersihkan WC.');const s=PELAJARAN.status();if(s.tolak)return pesan(s.tolak);
if(s.telat&&baca('hkBersih')!=s.kunci){kunciWC=s.kunci;wc=new Set();panelWC();return kotak('Bu Guru: Kamu terlambat. Bersihkan WC dulu.',[['Siap, Bu',()=>pesan('Pergi ke toilet di lorong sekolah.')]])}
PELAJARAN.buka(el,n=>{raih('hadir');c.tambahKoin(n)})};
const dekat=(x,z,r)=>Math.hypot(pos.x-x,pos.z-z)<r;
const periksa=()=>{if(!daftar)return pesan('Daftar dulu di meja resepsionis.');const s=(demam?'demam':air<30?'kurang minum':'sehat')+', kesehatan '+Math.round(c.hp());const tunggu=Math.ceil((rawat-waktu)/1);if(tunggu>0)return pesan('Perawatan berikutnya '+tunggu+' dtk lagi.');if(!demam&&air>=30&&c.hp()>=100)return pesan('Dokter: kamu sehat.');const biaya=Math.min(10,koin());kotak('Dokter: kondisimu '+s+'. Biaya rawat '+biaya+' koin.',[['Rawat',()=>{c.tambahKoin(-biaya);demam=false;simpan('hkDemam',0);air=100;c.nyawa(30);rawat=waktu+90;daftar=false;pesan('Perawatan selesai, kondisimu membaik.')}],['Batal']])};
return{posisi:()=>pos,boleh,minum(){air=Math.min(100,air+45)},
pintu:()=>!!aksiPintu,aksi(){if(aksiPintu)return null;if(naik)return naik.diam>0?['⬇️ Turun bus',()=>{const[x,z,a]=titik(naik.s,naik.r);naik=null;c.pakai(null);c.P.visible=true;pos.set(x-Math.cos(a)*5.5,0,z+Math.sin(a)*5.5)}]:null;
{const a=c.area();if(a=='wc'&&wc){const i=titikWC.findIndex(([x,z],n)=>!wc.has(n)&&dekat(x,z,1.3));if(i>=0)return['🧽 '+titikWC[i][2],()=>{wc.add(i);c.sfx('benar');if(wc.size<titikWC.length){panelWC();return pesan('Bagus, lanjutkan!')}wc=null;panelWC();simpan('hkBersih',kunciWC);c.tambahKoin(2);kotak('WC sudah bersih! Sekarang kembali ke kelas dan ikuti pelajaran. +2 koin',[['Oke',()=>{}]])}]}
if(a=='kelas4'||a=='kelas5'||a=='kelas6'){const[x,u]={kelas4:[-540,-312],kelas5:[-580,-292],kelas6:[-620,-287]}[a];return dekat(x,7.2,2)?['🚪 Ke lorong',()=>{c.pindah('lorong');pos.set(u,0,2.4);c.pijak()}]:null}
if(a=='lorong'){for(const[x,t,r]of PINTU_L)if(dekat(x,-3,1.8))return['🚪 '+t,()=>{if(r=='sekolah'||r=='wc')return c.pindah(r);if(r=='guru'&&/istirahat|pulang|rapat/.test(JADWAL.fase()))return c.pindah(r);pesan(r=='guru'?'Ruang guru bisa dikunjungi saat istirahat dan jam pulang.':'Maaf, ini bukan kelasmu!')}];for(const[x,n]of[[-312,4],[-292,5],[-287,6]])if(dekat(x,3.6,1.6))return['🚪 KELAS '+n,()=>c.pindah('kelas'+n)];if(dekat(-300,3.6,1.8))return['🚪 Keluar sekolah',()=>c.pindah('taman')];return null}
if(a=='guru'||a=='kelas1'||a=='kelas2'||a=='wc'){const[x,d]={guru:[-360,8],kelas1:[-420,8],kelas2:[-460,8],wc:[-500,5]}[a];return dekat(x,d-.8,2)?['🚪 Ke lorong',()=>c.pindah('lorong')]:null}}
if(c.area()=='sekolah')return dekat(-200,-9,3.5)?['📚 Ikut pelajaran',belajar]:undefined;
if(c.area()!='taman')return;
for(const v of V)if(v.m=='jalan'&&v.diam>0&&(v.jenis=='bus'||v.jenis=='sekolah')&&dekat(v.g.position.x,v.g.position.z,8))return['🚌 Naik bus',()=>{naik=v;c.pakai({j:'bus',x:pos.x,z:pos.z});c.P.visible=false}];
if(!dalam&&dekat(-24,98.6,3))return['🚪 Masuk klinik',()=>{raih('klinik');bukaPintu(true)}];
if(dalam&&dekat(-24,101.6,2.2))return['🚪 Keluar klinik',()=>bukaPintu(false)];
if(dalam&&dekat(-30,104.5,3))return['📋 Daftar',()=>{daftar=true;pesan('Terdaftar. Silakan temui dokter.')}];
if(dalam&&dekat(dokter.position.x,dokter.position.z,3.5))return['🩺 Konsultasi',periksa];},
tick(dt){waktu+=dt;PINTU.visible=c.area()=='taman';if(aksiPintu)gerakPintu(dt);kebal-=dt;cekSakit-=dt;G.visible=c.area()=='taman';dalam=c.area()=='taman'&&pos.x>-36&&pos.x<-12&&pos.z>100.6&&pos.z<122;ATAS.visible=G.visible;window.DI_KLINIK=dalam;window.DI_BUS=!!naik;
air=Math.max(0,air-dt*(c.lari()?.6:.2));
if(cekSakit<0){cekSakit=60;if(!demam&&Math.random()<(air<20?.35:.04)){demam=true;simpan('hkDemam',1);pesan('Kamu demam. Berobatlah ke klinik.')}}
const sakit=(air<=0?.25:0)+(demam?.15:0);if(sakit&&c.hp()>15)c.nyawa(-sakit*dt,true);if(demam)c.lelah(2*dt);
status.textContent='💧 '+Math.round(air)+(air<=0?' Dehidrasi':'')+(demam?' · 🤒 Demam':'')+(naik==bis?' · 🚌 '+(isiBus()+1)+'/'+(KAP+1):'');
if(false&&jam()>=15&&baca('hkSekolah')!=hari&&baca('hkBolos')!=hari){bolos=true;simpan('hkBolos',hari);c.tambahKoin(-Math.min(5,koin()));pesan('Kamu tidak masuk sekolah hari ini. Koin berkurang.')}
const fase=waktu%20,merah=fase>13,kuning=fase>11.5&&!merah;lampu.color.setHex(merah?0xe03131:kuning?0xffd43b:0x2f9e44);
const orangJalan=[pos,...PJ.map(o=>o.g.position),...siswa.filter(o=>o.g.visible).map(o=>o.g.position),...(c.area()=='taman'?c.jalanan.map(g=>g.position):[])];
for(const Z of ZB)Z.orang=orangJalan.some(p=>diZebra(Z,p.x,p.z));if(!window.PEJALAN?.tick(dt,pos))hidupPejalan(dt);
const maju_=(v,u)=>{const a=v.g.rotation.y,x=u.g.position.x-v.g.position.x,z=u.g.position.z-v.g.position.z,f=x*Math.sin(a)+z*Math.cos(a),l=x*Math.cos(a)-z*Math.sin(a);return f>0&&f<(u.p+v.p)/2+2&&Math.abs(l)<2.2};
V.forEach((v,iv)=>{const h=jam(),sk=v.jenis=='sekolah',aktif=sk?/berangkat|pulang/.test(JADWAL.fase())||(v===bis&&siswa.some(o=>/tunggu|antre|naik|bus|turun/.test(o.m))):h>=v.buka[0]&&h<v.buka[1],L=panjang(v.r);let x,z,a,maju=0;
if(v===antar){v.g.visible=aktif;v.m=aktif?'jalan':'parkir';if(!aktif)return}
if(v.m=='jalan'){if(v.diam>0)v.diam-=dt;
const ke=q_=>((q_-v.s)%L+L)%L;let laju=v.v,jarak=1e9,antreK=false;
const batas=d=>{d=Math.max(0,d);jarak=Math.min(jarak,d);laju=Math.min(laju,Math.sqrt(2*REM*d))};
for(const{s:e,Z}of v.r.zb){const d=ke(e)-v.p/2-1;if(d>22||d<-.4)continue;if(d<14)laju=Math.min(laju,4.5);
const bisa=d>=(v.kc||0)**2/(4*REM)-.4;
if(Z.orang||(Z.lampu&&(merah||(kuning&&d>3)))||(!Z.lampu&&waktu-Z.tunggu<.3&&bisa))batas(d)}
for(const{s:e,Z}of v.r.sp){const d=ke(e)-v.p/2-.6;if(d>16||d<-.4)continue;laju=Math.min(laju,5);
const lain=V.some(u=>{if(u===v||u.m!='jalan')return false;const beda=Math.cos(u.g.rotation.y-v.g.rotation.y)<.7,p=u.g.position;
return beda&&((Math.abs(p.x-Z.x)<Z.hx+u.p/2&&Math.abs(p.z-Z.z)<Z.hz+u.p/2)||(v.r===R1&&u.r!==R1&&Math.hypot(p.x-Z.x,p.z-Z.z)<13))});
if(v.r===R1&&v.rambu!==e){batas(d);if(d<.3){v.tahan=(v.tahan||0)+dt;if(v.tahan>1.2&&!lain){v.rambu=e;v.tahan=0}}}else if(lain)batas(d)}
for(let j=0;j<V.length;j++){const u=V[j];if(u==v||u.m=='parkir')continue;
if(u.r===v.r&&u.m=='jalan'){const d=ke(u.s);if(d>0&&d<22){const g=d-(u.p+v.p)/2-1.5;if(g<jarak){batas(g);antreK=true}}}
const a_=v.g.rotation.y,ux=u.g.position.x-v.g.position.x,uz=u.g.position.z-v.g.position.z,f=ux*Math.sin(a_)+uz*Math.cos(a_),l=ux*Math.cos(a_)-uz*Math.sin(a_);
if(f>0&&f<22&&Math.abs(l)<2.2&&!(maju_(u,v)&&iv<j)&&(v.macet||0)<9){batas(f-(u.p+v.p)/2-1.5);antreK=true}}
if(c.area()=='taman'&&pos.x>18&&pos.x<68&&pos.z>-42&&pos.z<1){const q=titik(v.s+7,v.r);if(q[0]>18&&q[0]<68&&q[1]<3)batas(0)}
v.kc=Math.min(laju,(v.kc||0)+4*dt);if(v.diam>0)v.kc=0;maju=Math.min(v.kc*dt,jarak);v.macet=antreK&&maju<.01?(v.macet||0)+dt:maju>.05?0:(v.macet||0);
for(const h_ of v.henti)if(v.akhir!=h_&&v.diam<=0&&ke(h_)<=maju+.05){maju=ke(h_);v.akhir=h_;v.diam=7;v.kc=0}
if(!aktif&&maju){const t=titik(v.s,v.r),n=titik(v.s+maju,v.r);if(t[1]>139&&n[1]>139&&t[0]>=v.park&&n[0]<=v.park&&!(v==bis&&isiBus())){v.m='masuk';v.k=0}}
v.s=(v.s+maju)%L;[x,z,a]=titik(v.s,v.r)}
else{const lewat=v.m=='masuk'?1:v.m=='keluar'?-1:0;v.k=Math.max(0,Math.min(1,v.k+lewat*dt*v.v/20));maju=lewat?v.v*dt:0;x=v.park;z=140-12*v.k;a=Math.PI;
if(v.m=='masuk'&&v.k==1)v.m='parkir';if(v.m=='parkir'&&aktif)v.m='keluar';if(v.m=='keluar'&&v.k==0){v.m='jalan';v.s=(v===V[5]?391.8:v.r==R0?224:120)-v.park;v.akhir=-1}}
v.g.position.set(x,0,z);v.g.rotation.y=a;
const dx=pos.x-x,dz=pos.z-z,f=dx*Math.sin(a)+dz*Math.cos(a),s=dx*Math.cos(a)-dz*Math.sin(a);
if(maju&&!naik&&kebal<0&&!(pos.x>18&&pos.x<68&&pos.z>-42&&pos.z<1)&&pos.y<2&&c.area()=='taman'&&Math.abs(f)<v.p/2+.5&&Math.abs(s)<1.8){kebal=4;c.nyawa(-v.dmg);c.sfx('salah');pos.x+=Math.cos(a)*(s<0?-4:4);pos.z-=Math.sin(a)*(s<0?-4:4);pesan('Aduh! Tertabrak '+(v.jenis=='sekolah'?'bus sekolah':v.jenis)+' (−'+v.dmg+')')}});
hidupSiswa(dt);
if(naik){const p=naik.g.position;pos.set(p.x,0,p.z);c.pakai({j:'bus',x:p.x,z:p.z})}},
uji:{PJ,ZB,dalam:()=>dalam,siswa,V,naik:()=>naik,sakit:()=>({air,demam}),set:(a,d)=>{air=a;demam=d}}}}
