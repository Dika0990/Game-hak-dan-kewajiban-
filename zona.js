// zona sekolah: halaman beton, pagar, gerbang, pos satpam, parkir, taman, dan NPC satpam
window.ZONA_SEKOLAH=(T,sc,RMH,halang)=>{
const G=new T.Group();G.userData.bebas=1;sc.add(G);const bahan={},geo=new T.BoxGeometry(1,1,1);
const B=(w,h,d,c,x,y,z,keras,p=G)=>{const m=new T.Mesh(geo,bahan[c]||(bahan[c]=new T.MeshLambertMaterial({color:c})));m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);if(keras)halang.push(new T.Box3(new T.Vector3(x-w/2,0,z-d/2),new T.Vector3(x+w/2,2.4,z+d/2)));return m};
const tulisan=(lebar)=>{const k=document.createElement('canvas');k.width=512;k.height=96;const tx=new T.CanvasTexture(k),s=PAPAN_Y(T,tx);s.scale.set(lebar,lebar*96/512,1);G.add(s);let lama;
return{s,isi(t){if(t===lama)return;lama=t;const q=k.getContext('2d');q.clearRect(0,0,512,96);q.fillStyle='#fffdf5';q.fillRect(0,8,512,80);q.fillStyle='#23345c';q.font='bold 40px sans-serif';q.textAlign='center';q.fillText(t,256,63,490);tx.needsUpdate=true}}};
// alas beton dan jalan setapak
B(50,.02,43,0xc4c2bb,43,.065,-20.5);for(let x=18;x<=68;x+=5)B(.08,.01,43,0xaaa8a1,x,.08,-20.5);
// pagar: gerbang di x 38..46, bukaan samping untuk jalan z -23
const pagar=(x1,z1,x2,z2)=>{const dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz),n=Math.ceil(L/2.5);B(Math.abs(dx)||.2,.14,Math.abs(dz)||.2,0x2f4a73,(x1+x2)/2,1.25,(z1+z2)/2);B(Math.abs(dx)||.3,.5,Math.abs(dz)||.3,0xd9a47a,(x1+x2)/2,.25,(z1+z2)/2,true);for(let i=0;i<=n;i++)B(.45,1.6,.45,0xc98a62,x1+dx*i/n,.8,z1+dz*i/n)};
pagar(18,0,27,0);pagar(32.5,0,38,0);pagar(46,0,68,0);pagar(68,0,68,-42);pagar(18,-42,68,-42);pagar(18,-42,18,-26);pagar(18,-20,18,0);
for(const x of[38,46]){B(1,3.6,1,0xc98a62,x,1.8,0,true);B(1.2,.3,1.2,0xf6ecd8,x,3.7,0)}
B(9,.9,.3,0x2f4a73,42,4.3,0);{const k=document.createElement('canvas');k.width=1024;k.height=128;const q=k.getContext('2d');q.fillStyle='#fffdf5';q.fillRect(0,0,1024,128);q.fillStyle='#23345c';q.font='bold 60px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('SELAMAT DATANG DI SEKOLAH',512,66,980);const tx=new T.CanvasTexture(k);tx.anisotropy=8;const mt=new T.MeshBasicMaterial({map:tx});for(const s of[1,-1]){const m=new T.Mesh(new T.PlaneGeometry(8.6,.76),mt);m.position.set(42,4.3,s*.17);if(s<0)m.rotation.y=Math.PI;G.add(m)}}
// pos satpam
B(3.2,2.4,3,0xf6ecd8,34,1.2,-3.5,true);B(3.8,.35,3.6,0x2f4a73,34,2.6,-3.5);B(1.8,.9,.06,0x8fd3ff,34,1.5,-1.98);B(.06,1.9,.9,0x6b4226,35.63,.95,-3.5);const pos_=tulisan(3);pos_.s.position.set(34,3.3,-2);pos_.isi('POS SATPAM');
// parkir + kendaraan
B(13,.02,15,0x5f656d,60,.085,-11);for(let z=-17;z<=-5;z+=4)B(7,.02,.18,0xffffff,58,.105,z);
[['sedan',-15],['suv',-7]].forEach(([j,z])=>{const g=new T.Group();g.position.set(58,0,z);g.rotation.y=Math.PI/2;G.add(g);KENDARAAN(j,g,2.4,1.8,4.4,0);halang.push(new T.Box3(new T.Vector3(55.8,0,z-1.3),new T.Vector3(60.2,2.4,z+1.3)))});
// taman, pohon, bangku, tiang bendera
for(const[x,z]of[[22,-6],[22,-13],[22,-35],[27,-38],[62,-27],[64,-36],[57,-38],[50,-5]]){RMH.padat(RMH.pohon(x,z,1,1,G));halang.push(new T.Box3(new T.Vector3(x-.4,0,z-.4),new T.Vector3(x+.4,2.4,z+.4)))}
for(const[x,z]of[[37,-12],[47,-12],[37,-20],[47,-20],[24,-9]]){B(2.6,.18,.8,0xb07a46,x,.6,z,true);B(2.6,.6,.14,0xb07a46,x,1,z-.35);for(const d of[-1.1,1.1])B(.14,.55,.7,0x3a3f47,x+d,.3,z)}
for(const x of[24,26.5])for(let z=-33;z<-27;z+=1.2){B(.7,.25,.7,0x4a9e50,x,.18,z);B(.25,.25,.25,[0xff6b6b,0xffd43b,0xf783ac][(z*10&3)%3],x,.42,z)}
B(.14,6,.14,0xd0d4da,49,3,-16,true);B(1.6,.55,.05,0xd62828,49.85,5.6,-16);B(1.6,.55,.05,0xffffff,49.85,5.05,-16);
// penyeberangan depan gerbang dan rambu zona sekolah
for(let x=39;x<=45;x+=1.2)B(.6,.02,3,0xffffff,x,.13,4.5);
for(const x of[33,49]){B(.14,2.4,.14,0x8d949c,x,1.2,8.4,true);B(1.1,1.1,.08,0xffd43b,x,2.7,8.4).rotation.z=Math.PI/4}
const rambu=tulisan(3.2);rambu.s.position.set(49,4,8.4);rambu.isi('ZONA SEKOLAH');
// satpam: tugas Senin–Sabtu 06.00–15.00 WIB
const S=new T.Group(),badan=new T.Group();G.add(S);S.add(badan);const sk=AVATAR3D(null,badan,41,T.Group);badan.scale.setScalar(sk);S.position.set(37,0,-2);
const ucap=tulisan(4.6),fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',weekday:'short',hour:'2-digit',hourCycle:'h23'});
let t=0,cek=0,tugas=false,jam=0,arah=1,sapa='';
return{tick(dt,p,area){if(area!='taman')return;t+=dt;cek-=dt;
if(cek<0){cek=1;const b=Object.fromEntries(fmt.formatToParts(void 0!=null?new Date(Date.UTC(2027,0,4,DEV.jam-7)):new Date()).map(x=>[x.type,x.value]));jam=+b.hour;tugas=b.weekday!='Sun'&&jam>=6&&jam<15}
const dekat=Math.hypot(p.x-S.position.x,p.z-S.position.z)<7,[k,l]=badan.kaki,[a,c]=badan.tangan;let jalan=0;
a.rotation.x=c.rotation.x=k.rotation.x=l.rotation.x=0;
if(!dekat&&Math.hypot(p.x-S.position.x,p.z-S.position.z)>10)sapa='';
if(dekat){S.rotation.y=Math.atan2(p.x-S.position.x,p.z-S.position.z);c.rotation.x=-2.4+Math.sin(t*7)*.25;if(!sapa)sapa=p.z<0?(tugas?'Hati-hati di jalan, ya, Nak.':'Sudah mau pulang? Hati-hati, ya.'):!tugas?'Maaf, Nak, sekolah sudah tutup.':jam<7?'Selamat pagi, Nak. Silakan masuk.':jam<12?'Halo, Nak. Silakan masuk.':'Selamat siang, Nak. Silakan masuk.';ucap.isi(sapa)}
else if(tugas){jalan=1;S.position.x+=arah*1.3*dt;if(S.position.x>47)arah=-1;if(S.position.x<37)arah=1;S.rotation.y=arah*Math.PI/2;ucap.isi('Satpam')}
else{const dx=34.5-S.position.x,dz=-1.2-S.position.z,d=Math.hypot(dx,dz);if(d>.1){jalan=1;S.position.x+=dx/d*Math.min(d,1.3*dt);S.position.z+=dz/d*Math.min(d,1.3*dt);S.rotation.y=Math.atan2(dx,dz)}else S.rotation.y=Math.sin(t*.4)*.5;ucap.isi('Satpam')}
if(tugas&&!dekat)S.position.z+=(-2-S.position.z)*Math.min(1,dt);
if(jalan){k.rotation.x=Math.sin(t*7)*.6;l.rotation.x=-k.rotation.x;a.rotation.x=-k.rotation.x*.7;c.rotation.x=k.rotation.x*.7}
badan.position.y=Math.abs(Math.sin(t*(jalan?7:2)))*.04;ucap.s.position.set(S.position.x,3.4,S.position.z)}}};
