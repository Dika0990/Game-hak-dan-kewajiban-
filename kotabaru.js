// distrik timur (x 66..182): pusat kota, taman pusat, pasar, terminal & stasiun, tepi air
window.KOTA_BARU=(T,sc,halang,BANGKU,TITIK,H)=>{
// buang gunung/dekorasi lama yang menimpa lahan baru
const kb=new T.Box3(),c0=new T.Vector3();for(const o of [...sc.children]){if(o.isLight)continue;kb.setFromObject(o).getCenter(c0);if(c0.x>68&&c0.x<185&&c0.z>-60&&c0.z<170)sc.remove(o)}
const root=new T.Group();root.userData.bebas=1;sc.add(root);
const badan=new T.MeshLambertMaterial({vertexColors:true}),dasar={b:new T.BoxGeometry(1,1,1).toNonIndexed(),p:new T.IcosahedronGeometry(1,0),s:new T.CylinderGeometry(1,1,1,8).toNonIndexed(),c:new T.ConeGeometry(1,1,7).toNonIndexed()},kaw=new Map(),k=new T.Color();
// semua bentuk statis digabung per petak 40x40 agar ringan
const bentuk=(j,w,h,d,c,x,y,z)=>{const key=(x/40|0)+','+(z/40|0);let a=kaw.get(key);if(!a)kaw.set(key,a=[[],[],[]]);const g=dasar[j],P=g.attributes.position.array,N=g.attributes.normal.array;k.set(c);for(let i=0;i<P.length;i+=3){a[0].push(P[i]*w+x,P[i+1]*h+y,P[i+2]*d+z);a[1].push(N[i],N[i+1],N[i+2]);a[2].push(k.r,k.g,k.b)}};
const B=(w,h,d,c,x,y,z,keras)=>{bentuk('b',w,h,d,c,x,y,z);if(keras)halang.push(new T.Box3(new T.Vector3(x-w/2,0,z-d/2),new T.Vector3(x+w/2,Math.max(2.4,y+h/2),z+d/2)))};
const pohon=(x,z)=>{if(DIJALAN(x,z))return;bentuk('s',.25,1.6,.25,0x7a4f2e,x,.8,z);const h_=(x+z)%2?0x9bbf63:0x86ad55;bentuk('b',2,1.7,2,h_,x,2.5,z);bentuk('b',1.3,1,1.3,0xaecb72,x+.2,3.7,z);bentuk('b',1,1,1,h_,x-1.1,2.3,z+.3);halang.push(new T.Box3(new T.Vector3(x-.3,0,z-.3),new T.Vector3(x+.3,2.4,z+.3)))};
const papan=(t,x,y,z,w=6)=>{const cv=document.createElement('canvas');cv.width=256;cv.height=64;const q=cv.getContext('2d');q.fillStyle='#fffdf5';q.fillRect(0,0,256,64);q.fillStyle='#23345c';q.font='bold 30px sans-serif';q.textAlign='center';q.fillText(t,128,43,246);const s=PAPAN_Y(T,new T.CanvasTexture(cv));s.position.set(x,y,z);s.scale.set(w,w/4,1);root.add(s)};
const PINTUG=[];const gedung=(x,z,w,d,t,c,nama,hadap)=>{B(w,t,d,c,x,t/2,z,true);B(w+.6,.5,d+.6,0xe8e0cf,x,t+.2,z);B(2,1,2,0x9aa0a8,x+w/5,t+1,z);const zf=z+hadap*(d/2+.04);
for(let y=4.4;y<t-1;y+=2.6)for(let i=-w/2+1.4;i<w/2-.8;i+=2.2){B(1.3,1.5,.08,0xf6ecd8,x+i,y,zf);B(1,1.2,.14,0x3f6f8f,x+i,y,zf)}
B(1.6,2.6,.12,0x6b4226,x,1.3,zf);for(const s of[-1,1])B(w/2-2,1.6,.1,0x9fd4ee,x+s*w/4,1.5,zf);for(let i=0;i<w;i+=1)B(1,.18,1.3,(i%2)?0xffffff:0xd9534f,x-w/2+i+.5,2.95,zf+hadap*.6);PINTUG.push([x,zf,hadap]);if(nama)papan(nama,x,3.9,zf+hadap*1.4,Math.min(4.5,w))};
// alas beton, aspal, trotoar, marka
B(118,.1,194,0xbdbab2,125,.01,60);for(let z=-36;z<156;z+=6)B(116,.01,.08,0xa3a099,125,.065,z);
const jalan=(x0,x1,z0,z1)=>{return;const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2,h=w>d;B(w,.04,d,0x45484f,x,.06,z);for(let i=(h?x0:z0)+2;i<(h?x1:z1);i+=4)B(h?2:.2,.01,h?.2:2,0xffffff,h?i:x,.09,h?z:i);for(const s of[-1,1])B(h?w:.5,.16,h?.5:d,0xd9d6cf,h?x:x+s*(w/2+.25),.08,h?z+s*(d/2+.25):z)};
jalan(52,76,68,76);jalan(76,164,16,24);jalan(76,164,116,124);jalan(76,84,24,116);jalan(156,164,24,116);

// pusat kota (utara) dan pertokoan (timur taman tetap terbuka)
const W=[0xd9b46c,0xc7624a,0x5f9ea0,0xe8dcc0,0xb5573f,0x8fb0c4];
[['HOTEL',17],['PERKANTORAN',24],['MINIMARKET',9],['RESTORAN',11],['PUSAT BISNIS',27],['TOKO BUKU',13],['BANK',15]].forEach(([n,t],i)=>gedung(80+i*13.5,4,11,11,t,W[i%6],n,1));
for(let i=0;i<8;i++)gedung(76+i*13,-16,10,9,12+(i*7)%19,W[(i+2)%6],'',1);
// taman pusat
B(64,.06,84,0x86c56a,120,.05,70);B(5,.02,84,0xe6d3b0,120,.1,70);B(64,.02,5,0xe6d3b0,120,.1,70);
const Si=(a,b,h,n,c,x,y,z)=>{const m=new T.Mesh(new T.CylinderGeometry(a,b,h,n),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);root.add(m);return m};
const P8=0xd8d8d4;Si(5.8,5.8,.2,8,P8,120,.2,70);Si(5.2,5.2,.25,8,P8,120,.4,70);Si(4.6,4.6,.8,8,0xc9c9c4,120,.9,70);Si(4.1,4.1,.06,8,0x3aa7e8,120,1.32,70);Si(1.1,1.3,1,6,P8,120,1.8,70);Si(.25,.45,1.6,10,P8,120,3,70);Si(1.7,.4,.45,16,P8,120,3.9,70);Si(.15,.2,1,8,P8,120,4.5,70);Si(.9,.2,.3,16,P8,120,5.1,70);
halang.push(new T.Box3(new T.Vector3(115,0,65),new T.Vector3(125,2.4,75)));
const gx=107,gz=90;Si(5.6,5.6,.3,24,0x9fd8d4,gx,.2,gz);Si(3.4,3.4,.06,8,0xf4f4f0,gx,.4,gz);
for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,x=gx+Math.cos(a)*2.8,z=gz+Math.sin(a)*2.8;Si(.22,.26,3,8,0xf4f4f0,x,1.8,z);halang.push(new T.Box3(new T.Vector3(x-.3,0,z-.3),new T.Vector3(x+.3,2.4,z+.3)))}
Si(3.3,3.3,.5,8,0xf4f4f0,gx,3.5,gz);Si(3.3,3.9,.4,16,0x1f86b4,gx,3.95,gz);
const kubah=new T.Mesh(new T.SphereGeometry(3,16,8,0,6.29,0,1.571),new T.MeshLambertMaterial({color:0x2596c4}));kubah.position.set(gx,4.1,gz);kubah.scale.y=.8;root.add(kubah);Si(.3,.35,.7,8,0xf4f4f0,gx,6.8,gz);Si(0,.5,.6,8,0x2596c4,gx,7.4,gz);
for(let i=0;i<24;i++){const a=i*Math.PI/12;if(Math.sin(a)>.85)continue;const x=gx+Math.cos(a)*5.3,z=gz+Math.sin(a)*5.3;Si(.13,.13,.9,6,0xf4f4f0,x,.8,z);Si(.3,.2,.2,8,0xf4f4f0,x,1.35,z);bentuk('p',.25,.25,.25,0x2f6b3a,x,1.6,z);halang.push(new T.Box3(new T.Vector3(x-.4,0,z-.4),new T.Vector3(x+.4,2.4,z+.4)))}
for(const[x,z]of[[112,62],[128,62],[112,80],[128,80],[113,44],[127,96]]){B(2.6,.14,.8,0xf59b23,x,.65,z,true);for(const y of[.95,1.22,1.49])B(2.5,.22,.1,0xf59b23,x,y,z-.4);for(const d of[-1.3,1.3]){B(.14,1.7,.14,0x6e4a12,x+d,.85,z-.45);B(.14,.65,.14,0x6e4a12,x+d,.32,z+.35);B(.16,.1,.9,0x6e4a12,x+d,1,z)}BANGKU.push([x,z,0,.72])}
// pasar (selatan barat)
for(let i=0;i<8;i++){const x=80+(i%4)*7,z=130+(i>3)*10,c=[0xd9534f,0x2e9e8f,0xf2b134,0x3b82c4][i%4];B(3.6,1,1.8,0x9a6b43,x,.5,z,true);for(const s of[-1.7,1.7])B(.15,2.6,.15,0x6b4226,x+s,1.3,z);for(let j=0;j<4;j++)B(1,.15,2.6,j%2?0xffffff:c,x-1.5+j,2.7,z);for(let j=0;j<6;j++)bentuk('p',.22,.22,.22,[0xe03131,0xffa94d,0x82c91e][(i+j)%3],x-1.2+j*.48,1.2,z)}
papan('PASAR',90,6,126,8);
// stasiun, menara jam, rel
gedung(130,134,22,10,7,0xe8dcc0,'STASIUN TRANSIT',-1);B(26,.4,13,0xf4f4ee,130,8,134);B(4,16,4,0xd9c7a0,146,8,134,true);bentuk('c',3.6,3,3.6,0x7a4f2e,146,17.5,134);bentuk('p',1.3,1.3,.4,0xffffff,146,13.5,131.9);

for(let x=68;x<182;x+=3)if(Math.abs(x-130)>4)B(.15,1,.15,0x3a3f47,x,.5,144.5,true);
// sungai keliling pusat kota
const cv=document.createElement('canvas');cv.width=cv.height=128;const q=cv.getContext('2d');q.fillStyle='#4d86a8';q.fillRect(0,0,128,128);
for(let i=0;i<26;i++){const x=(i*47)%128,y=(i*31)%128;q.strokeStyle=i%3?'#7fb2cc':'#eaf7ff';q.lineWidth=i%3?3:1.5;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+4,y+9,x,y+18);q.stroke()}
const air=new T.CanvasTexture(cv);air.wrapS=air.wrapT=T.RepeatWrapping;air.repeat.set(1,1);const bAir=new T.MeshBasicMaterial({map:air,fog:false,toneMapped:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const kotak_=(x0,x1,z0,z1)=>halang.push(new T.Box3(new T.Vector3(x0,0,z0),new T.Vector3(x1,2.4,z1)));
{const L=[[86,26],[154,26],[154,114],[86,114]],D=[[92,32],[148,32],[148,108],[92,108]],P=[],U=[];let j=0;
for(let i=0;i<4;i++){const k=(i+1)%4,n=Math.hypot((L[k][0]+D[k][0]-L[i][0]-D[i][0])/2,(L[k][1]+D[k][1]-L[i][1]-D[i][1])/2),v0=-j/288*42,v1=-(j+=n)/288*42;
for(const[q,u,v]of[[L[i],0,v0],[L[k],0,v1],[D[k],1,v1],[L[i],0,v0],[D[k],1,v1],[D[i],1,v0]]){P.push(q[0],.15,q[1]);U.push(u,v)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));root.add(new T.Mesh(g,bAir))}
// pembatas tepi, terputus di jembatan
for(const[h,t,a,b,tengah]of[[1,26,86,154,120],[1,32,92,148,120],[1,108,92,148,120],[1,114,86,154,120],[0,86,26,114,70],[0,92,32,108,70],[0,148,32,108,70],[0,154,26,114,70]])for(const[u,v]of[[a,tengah-3.5],[tengah+3.5,b]]){const c=(u+v)/2,l=v-u;B(h?l:.3,.2,h?.3:l,0x8a5a33,h?c:t,.9,h?t:c);for(let i=u;i<=v;i+=3)B(.35,1,.35,0xa9a9a4,h?i:t,.5,h?t:i);kotak_(h?u:t-.3,h?v:t+.3,h?t-.3:u,h?t+.3:v)}
const JB=[[120,29,1],[120,111,1],[89,70,0],[151,70,0]],tinggi=(x,z)=>{for(const[cx,cz,v]of JB){const s=v?z-cz:x-cx,l=v?x-cx:z-cz;if(Math.abs(l)<3.5&&Math.abs(s)<5)return 1.8*Math.cos(s/10*Math.PI)}return 0};window.LANTAI_KOTA=tinggi;
for(const[cx,cz,v]of JB){for(const u of[-5,5])for(const d of[-3.4,3.4]){const x=v?cx+d:cx+u,z=v?cz+u:cz+d;B(.7,1.5,.7,0xa0522d,x,.75,z);B(.9,.18,.9,0xe8e0cf,x,1.6,z);B(.35,.35,.35,0xffe066,x,1.87,z)}
for(let s=-4.75;s<5;s+=.5){const y=1.8*Math.cos(s/10*Math.PI),x=v?cx:cx+s,z=v?cz+s:cz;B(v?6.4:.52,.3,v?.52:6.4,(Math.round(s*2)%2?0xc7b299:0xb59f84),x,y-.15,z);for(const d of[-3.4,3.4]){B(v?.4:.52,.6,v?.52:.4,0xb9bab5,v?x+d:x,y,v?z:z+d);if(Math.abs(s)%1.5<.5)B(.2,1,.2,0x9a6236,v?x+d:x,y+.7,v?z:z+d);B(v?.14:.52,.12,v?.52:.14,0x9a6236,v?x+d:x,y+1.2,v?z:z+d)}}
for(const d of[-3.4,3.4])halang.push(new T.Box3(new T.Vector3(v?cx+d-.2:cx-5,0,v?cz-5:cz+d-.2),new T.Vector3(v?cx+d+.2:cx+5,5,v?cz+5:cz+d+.2)))}
B(2,.2,4,0x9a6236,92.8,.2,50);
const kapal=new T.Group();root.add(kapal);kapal.scale.setScalar(.65);const bag=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(dasar.b,new T.MeshLambertMaterial({color:c}));m.scale.set(w,h,d);m.position.set(x,y,z);kapal.add(m);return m};
bag(2.8,.8,6,0xe9ebee,0,.55,0);const haluan=new T.Mesh(new T.CylinderGeometry(1.4,1.4,.8,3),new T.MeshLambertMaterial({color:0xe9ebee}));haluan.scale.z=1.4;haluan.position.set(0,.55,3.98);kapal.add(haluan);
for(const y of[.62,.8])bag(2.84,.08,6.02,0x2456a6,0,y,0);bag(2.5,.1,5.8,0x8d9196,0,1,0);bag(2.2,1.1,2.8,0xf7f7f5,0,1.55,.2);for(const s of[-1.11,1.11])for(const z of[-.7,.2,1.1])bag(.04,.55,.7,0x2b2f36,s,1.65,z);bag(1.9,.8,.1,0x2b2f36,0,1.65,1.65);bag(2,.14,2.4,0x6d7177,0,2.55,-.5);for(const x of[-.7,.7]){bag(.1,.5,.1,0x6d7177,x,2.3,-1);bag(.05,.8,.05,0x8d9196,x,3,-1.4)}
const RUTE=[[89,29],[151,29],[151,111],[89,111]],titikRute=s=>{s%=288;for(let i=0;;i++){const a=RUTE[i],b=RUTE[(i+1)%4],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s<=d)return[a[0]+(b[0]-a[0])*s/d,a[1]+(b[1]-a[1])*s/d,Math.atan2(b[0]-a[0],b[1]-a[1])];s-=d}};
let ps=0,naik=0,mj=0;const mobilJ=[[24,1],[116,-1]].map(([z0,a],i)=>{const g=new T.Group();root.add(g);KENDARAAN(i?'sedan':'taksi',g,2.4,1.8,4.4,0);return{g,z0,a}});
const tetes=[],gT=new T.BoxGeometry(.18,.3,.18),mT=new T.MeshBasicMaterial({color:0xbfe9ff,transparent:true,opacity:.85});for(let i=0;i<72;i++){const m=new T.Mesh(gT,mT);root.add(m);tetes.push(m)}let wT=0;
const layar=dt=>{wT+=dt;tetes.forEach((m,i)=>{const u=(wT*.8+i*.137)%1,a=i%12*Math.PI/6,r=.2+u*(i<48?3.2:1.6);m.position.set(120+Math.cos(a)*r,i<48?5.2+u*5-u*u*8.8:5.3+u*7-u*u*8,70+Math.sin(a)*r)});for(const m of mobilJ)m.g.visible=false;air.offset.y=(air.offset.y+dt*.35)%1;ps+=dt*5;const[x,z,r]=titikRute(ps);kapal.position.set(x,0,z);kapal.rotation.y=r;mj+=dt*.35;for(const m of mobilJ){const z2=m.z0+m.a*(1-Math.cos(mj))*9;m.g.position.set(120,tinggi(120,z2),z2);m.g.rotation.y=(Math.sin(mj)*m.a>0)?0:Math.PI}};
// tempat interaksi
const titik=(x,z,r,label,f)=>TITIK.push(['taman',x,z,r,label,f]);
titik(93,50,2.6,'⛵ Naik perahu wisata',()=>{raih('perahu');naik=5;ps=203;H.pesan('Selamat menikmati wisata sungai!')});
const mesin=(x,z)=>{B(1.2,2.2,.9,0xd62828,x,1.1,z,true);B(.9,1.1,.06,0x9fd4ee,x,1.4,z+.47);titik(x,z+1.6,2.4,'🥤 Mesin minuman',H.air)};mesin(94,11);mesin(118,131);
for(let i=0;i<4;i++)titik(80+i*7,132.5,2.6,['🍎 Beli di kios buah','🍞 Beli roti di kios','🍌 Beli pisang','🧃 Beli jus'][i],H.toko);
titik(107,11,3,'🏪 Belanja di Minimarket',H.mini);titik(120,77,4,'⛲ Lempar harapan',()=>H.pesan('Harapanku: aku mau menjalankan kewajiban sebelum meminta hak.'));
titik(130,127,4,'🚆 Jadwal kereta',()=>H.pesan('Kereta berikutnya tiba sekitar '+Math.max(1,Math.ceil((40-jam%40)))+' detik lagi.'));
halang.push(new T.Box3(new T.Vector3(96.6,0,64.7),new T.Vector3(99.4,3,65.3)));titik(98,66.6,2.6,'🗺️ Papan informasi',()=>window.PAPAN_INFO());
halang.push(new T.Box3(new T.Vector3(114.5,0,39.55),new T.Vector3(116.7,2.4,40.45)));titik(115,41.5,2.2,'🗑️ Buang sampah',()=>H.pesan('Bagus! Menjaga kebersihan adalah kewajiban kita.'));
// pedagang
['Buah segar, Nak! Bayar dulu baru dimakan.','Antre yang tertib ya, itu kewajiban pembeli.'].forEach((u,i)=>{const g=new T.Group(),b=new T.Group();g.add(b);b.scale.setScalar(AVATAR3D(null,b,[58,59][i],T.Group));g.position.set(80+i*14,0,128);root.add(g);titik(80+i*14,126.5,2,'💬 Sapa pedagang',()=>H.pesan(u))});
window.KAWASAN?.({T,root,B,bentuk,halang,BANGKU});
for(const[,a]of kaw){const g=new T.BufferGeometry();['position','normal','color'].forEach((n,i)=>g.setAttribute(n,new T.Float32BufferAttribute(a[i],3)));g.computeBoundingSphere();root.add(new T.Mesh(g,badan))}
// pejalan kaki, kendaraan, kereta
const jalur=[[95,36,145,36],[95,104,145,104],[95,36,95,104],[145,36,145,104],[72,13,166,13],[72,127,104,127],[96,70,112,70],[128,40,128,62]];
const warga=Array.from({length:14},(_,i)=>{const g=new T.Group(),b=new T.Group();g.add(b);b.scale.setScalar(AVATAR3D(null,b,[0,1,3,8,12,19,52,53,56,57,60,62,64,66][i],T.Group));root.add(g);return{g,b,j:jalur[i%8],t:(i*.37+(i>7?.5:0))%1,a:1}});
const R=[[78,18],[162,18],[162,122],[78,122]],pj=R.map((p,i)=>Math.hypot(R[(i+1)%4][0]-p[0],R[(i+1)%4][1]-p[1])),L=pj.reduce((a,b)=>a+b);
const mobil=['taksi','sedan','box','biru','suv','polisi'].map((n,i)=>{const g=new T.Group(),u=new T.Group(),d=new T.Group();root.add(g);KENDARAAN(n,g,2.4,1.8,4.4,0);g.add(u);u.add(d);d.scale.setScalar(AVATAR3D(null,d,[52,60,39,47,58,41][i],T.Group)*.6);u.position.set(.45,.55,0);d.kaki.forEach(q=>q.rotation.x=-1.4);return{g,s:i*L/6}}).filter((m,i)=>{if(!(window.HEMAT&&i%2))return true;m.g.removeFromParent();return false});
const kereta=new T.Group();sc.add(kereta);kereta.userData.bebas=kereta.userData.orang=1;let kt=0;for(let i=0;i<3;i++){const m=new T.Group();m.position.x=-i*9;kereta.add(m);[[8.4,2.4,2.8,0xf4f4f2,1.8],[8.5,.5,2.85,0xd9534f,1.3],[7.4,.9,2.9,0x2f4a63,2.2]].forEach(([w,h,d,c,y])=>{const q=new T.Mesh(dasar.b,new T.MeshLambertMaterial({color:c}));q.scale.set(w,h,d);q.position.y=y;m.add(q)})}
const giat=[['duduk',112,62],['duduk',128,80],['duduk',128,62],['ngobrol',101,56],['ngobrol',102.6,56,-1],['belanja',87,128.3],['belanja',101,138.3],['tunggu',126,126],['foto',113,78],['sapu',134,46]].map(([k,x,z,s],i)=>{const g=new T.Group(),b=new T.Group();g.add(b);b.scale.setScalar(AVATAR3D(null,b,[2,5,9,11,14,16,20,23,26,30][i],T.Group));g.position.set(k=='duduk'?x-.7:x,k=='duduk'?.72-.64*b.scale.y:.05,k=='duduk'?z-(z==62||z==80?.05:0):z);g.rotation.y=k=='ngobrol'?(s?-1.57:1.57):k=='belanja'?0:k=='foto'?2.4:0;if(k=='duduk')b.kaki.forEach(q=>q.rotation.x=-1.5);root.add(g);return{g,b,k,i}});
window.BANGKU_TERISI=(x,z)=>giat.some(o=>o.k=='duduk'&&o.g.visible&&Math.abs(o.g.position.x+.7-x)<.2&&Math.abs(o.g.position.z-z)<.2);
const gerakGiat=()=>{for(const{b,k,i,g}of giat){const a=b.tangan[1];a.rotation.x=k=='ngobrol'?-.6-Math.max(0,Math.sin(jam*3+i*2))*.9:k=='belanja'?-1+Math.sin(jam*2+i)*.3:k=='foto'?-1.8:k=='sapu'?-.6+Math.sin(jam*5)*.4:k=='duduk'?-.5:0;if(k=='sapu'){g.position.x=134+Math.sin(jam*.4)*3;g.rotation.y=Math.cos(jam*.4)>0?1.57:-1.57}}};
let jam=0,cek=0;
const tamu=PINTUG.slice(0,6).map(([x,z,h],i)=>{const g=new T.Group(),b=new T.Group(),e=new T.Group(),daun=new T.Mesh(new T.BoxGeometry(1.5,2.5,.08),new T.MeshLambertMaterial({color:0x8a5a2b}));g.add(b);b.scale.setScalar(AVATAR3D(null,b,[3,8,12,19,56,60][i],T.Group));e.position.set(x-.75,0,z+h*.12);daun.position.set(.75,1.25,0);e.add(daun);root.add(g,e);return{g,b,e,x,z,h,t:i*2.3}});
const hidupTamu=(dt,p)=>{for(const m of tamu){m.t=(m.t+dt)%16;const t=m.t,u=t<3?t/3:t<6?1:t<9?1-(t-6)/3:0,dekat=Math.hypot(m.x-p.x,m.z-p.z)<60;m.g.visible=dekat&&t<9;m.e.visible=dekat;const buka=Math.max(0,1-Math.abs(t-.2)/.8,1-Math.abs(t-8.8)/.8);m.e.rotation.y=-m.h*buka*1.5;m.g.position.set(m.x,.05,m.z+m.h*(.1+u*3.5));const jalan=(t<3||t>6&&t<9)?Math.sin(t*8)*.6:0;m.g.rotation.y=(t<6)==(m.h>0)?0:Math.PI;m.b.kaki[0].rotation.x=jalan;m.b.kaki[1].rotation.x=-jalan}};
return{tick(dt,p,area){if(area!='taman')return;jam+=dt;cek-=dt;
if(cek<0){cek=.5;root.visible=p.x>-10;for(const o of root.children){if(o.isMesh){const s=o.geometry.boundingSphere;o.visible=Math.hypot(s.center.x-p.x,s.center.z-p.z)<170}}}
{const f=((kt+=dt)%40)/40;const kx=f<.4?-175+f/.4*312:f<.6?137:137+(f-.6)/.4*165;kereta.position.set(0,0,0);kereta.children.forEach((m,i)=>{const X=kx-i*9,a=window.REL_Z?.(X-4)??149,b=window.REL_Z?.(X+4)??149;const p=window.REL_Y?.(X-4)||0,n=window.REL_Y?.(X+4)||0;m.position.set(X,.3+(p+n)/2,(a+b)/2);m.rotation.order='YZX';m.rotation.z=Math.atan2(n-p,8);m.rotation.y=-Math.atan2(b-a,8);m.visible=X>-148&&X<262;if(m.visible&&(f<.4||f>=.6)&&Math.abs(p.x-X)<4.5&&Math.abs(p.z-m.position.z)<1.9&&Math.abs(p.y-m.position.y)<2.6)window.TABRAK_KERETA?.(m.position.z)})}
if(!root.visible)return;
layar(dt);gerakGiat();hidupTamu(dt,p);window.KELUAR_PERAHU=()=>{naik=0;p.set(94,0,50);window.DI_PERAHU=false};if(naik>0){naik-=dt;p.set(kapal.position.x,.6,kapal.position.z);if(naik<=0){p.set(94,0,50);H.pesan('Wisata selesai.')}}window.DI_PERAHU=naik>0;
for(const w of warga){w.g.visible=(Math.hypot(w.g.position.x-p.x,w.g.position.z-p.z)<70||jam<1)&&!(window.RINGAN&&warga.indexOf(w)%(window.HEMAT?3:2));const[x0,z0,x1,z1]=w.j,d=Math.hypot(x1-x0,z1-z0);if(window.PEJALAN?.urus(w.g))continue;w.t+=w.a*dt*1.6/d;if(w.t>1){w.t=1;w.a=-1}if(w.t<0){w.t=0;w.a=1}w.g.position.set(x0+(x1-x0)*w.t,Math.max(.05,tinggi(x0+(x1-x0)*w.t,z0+(z1-z0)*w.t)),z0+(z1-z0)*w.t);w.g.rotation.y=Math.atan2((x1-x0)*w.a,(z1-z0)*w.a);const s=Math.sin(jam*7)*.55;if(window.DEKAT?.(w.g.position)??true){w.b.kaki[0].rotation.x=s;w.b.kaki[1].rotation.x=-s}}
window.WARGA_TIMUR=warga;const di=s=>{s=(s%L+L)%L;let i=0;while(s>pj[i])s-=pj[i++];const a=R[i],b=R[(i+1)%4];return[a[0]+(b[0]-a[0])*s/pj[i],a[1]+(b[1]-a[1])*s/pj[i]]};for(const m of mobil){let x=0,z=0;for(let k=-3;k<=3;k++){const q=di(m.s+k*3);x+=q[0]/7;z+=q[1]/7}const A=di(m.s-5),B_=di(m.s+5),P_=Math.hypot(B_[0]-A[0],B_[1]-A[1])||1,dx=(B_[0]-A[0])/P_,dz=(B_[1]-A[1])/P_,depan=(p.x-x)*dx+(p.z-z)*dz,samping=Math.abs((p.x-x)*dz-(p.z-z)*dx);const depanMobil=((mobil[(mobil.indexOf(m)+1)%mobil.length].s-m.s)%L+L)%L;if(!(depan>0&&depan<8&&samping<2.6)&&depanMobil>10&&!window.PEJALAN?.depan(x,z,dx,dz))m.s+=7*dt;m.g.visible=!void 0;m.g.position.set(x,.05,z);m.g.rotation.y=Math.atan2(dx,dz)}
}}};
