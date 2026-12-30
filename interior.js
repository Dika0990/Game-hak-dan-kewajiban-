// interior sekolah: plafon, dinding depan, jendela, lampu, dan hiasan per ruang
window.INTERIOR=(T,sc,pos,halang)=>{window.HAL=halang;window.SCN=sc;let G=sc.userData.int;if(!G){G=sc.userData.int=new T.Group();for(let i=halang.length;i--;){const b=halang[i];if(b.min.x==-1&&b.max.x==1&&b.min.z==51&&b.max.z==53)halang.splice(i,1)}G.userData.bebas=1;sc.add(G);for(const o of[...sc.children]){if(!o.isMesh)continue;const b=new T.Box3().setFromObject(o);if(b.min.x>-318&&b.max.x<-282&&b.min.y>3.8&&b.max.y<4.1&&b.max.z<0)sc.remove(o)}
const M={},bx=new T.BoxGeometry(1,1,1),mt=c=>M[c]||(M[c]=new T.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.18}));
// [x,w,d,dinding,tema,poster]
for(const[cx,w,d,c,tema,P]of[[-200,15,11,0xf8e9c8,'k',['JADWAL PIKET','PETA INDONESIA','KELAS 3 HEBAT']],[-300,16,4,0xdfe9f3,'l',['MADING SEKOLAH','JAGA KEBERSIHAN','PRESTASI KAMI']],[-360,12,8,0xe9e4d4,'g',['JADWAL MENGAJAR','VISI SEKOLAH','RAPAT SENIN']],[-420,12,8,0xfde2c4,'k',['A B C D E','1 2 3 4 5','AYO MEMBACA']],[-460,12,8,0xd9efd3,'k',['PERKALIAN','TATA SURYA','RAJIN BELAJAR']],[-500,8,5,0xdbeaf5,'w',['CUCI TANGAN','SIRAM SETELAH PAKAI','HEMAT AIR']],[-540,12,8,0xfde2c4,'k',['BANGUN DATAR','PETA DUNIA','AYO MEMBACA']],[-580,12,8,0xd9efd3,'k',['PECAHAN','SIKLUS AIR','RAJIN BELAJAR']],[-620,12,8,0xfde2c4,'k',['TATA SURYA','PETA DUNIA','SIAP UJIAN']]]){
const R=new T.Group();R.position.x=cx;R.userData.x=cx;G.add(R);
const B=(a,b,e,col,x,y,z)=>{const m=new T.Mesh(bx,mt(col));m.scale.set(a,b,e);m.position.set(x,y,z);R.add(m)};
const K=(x,z,a,e,h=1.8)=>halang.push(new T.Box3(new T.Vector3(cx+x-a/2,0,z-e/2),new T.Vector3(cx+x+a/2,h,z+e/2)));
const bidang=(a,b,mat,x,y,z,rx,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(a,b),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,0);R.add(m)};
bidang(w*2+.4,d*2+.4,new T.MeshBasicMaterial({color:0xf3efe6,fog:false}),0,8,0,Math.PI/2,0);bidang(w*2+.4,8,mt(c),0,4,d,0,Math.PI);
for(const s of[-1,1])bidang(d*2,8,mt(c),s*(w-.01),4,0,0,-s*Math.PI/2);if(cx==-200){bidang(w*2,8,mt(c),0,4,-d-.6,0,0);B(14,3.6,.1,0x8d5f36,0,2.9,-d-.45);B(13.4,3.1,.12,0x1f4d38,0,2.9,-d-.4);B(13.4,.12,.3,0xc98d52,0,1.3,-d-.3)}
B(1.8,2.8,.1,0x8d5f36,0,1.4,d-.06);B(.12,.12,.16,0xffd43b,.65,1.35,d-.14);
for(const s of[-1,1]){const X=s*(w-.08);
for(const z of[-Math.max(d*.5,2.65),Math.max(d*.5,2.65)]){B(.06,1.6,2.2,0xffffff,X,2.3,z);B(.08,1.4,2,0x9fd4ee,X-s*.01,2.3,z);B(.1,1.4,.08,0xffffff,X-s*.02,2.3,z);for(const u of[-1.25,1.25])B(.12,1.9,.35,tema=='w'?0x74c0fc:0xe8590c,X-s*.05,2.3,z+u)}
B(.1,.5,d*2,0x4f8f9a,X,.25,0)}
P.forEach((t,i)=>{const k=document.createElement('canvas');k.width=256;k.height=160;const q=k.getContext('2d');q.fillStyle=['#fff3bf','#d0ebff','#ffd8d8'][i];q.fillRect(0,0,256,160);q.strokeStyle='#23345c';q.lineWidth=10;q.strokeRect(5,5,246,150);q.fillStyle='#23345c';q.textAlign='center';q.font='bold 30px sans-serif';q.fillText(t,128,90,232);
const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(k)});if(i<2){const s=i?1:-1;bidang(2.2,1.4,m,s*(w-.15),2.4,0,0,-s*Math.PI/2)}else bidang(2.2,1.4,m,Math.min(4,w-1.5),2.3,d-.08,0,Math.PI)});
for(let x=-w+3;x<w-1;x+=5){B(2,.08,.5,0xffffff,x,7.9,0);B(.06,.06,.06,0x868e96,x,7.86,0)}
B(.8,.8,.08,0x23345c,-3,3.1,d-.08);B(.66,.66,.1,0xffffff,-3,3.1,d-.09);B(.05,.25,.02,0x222222,-3,3.2,d-.15);B(.2,.05,.02,0x222222,-2.92,3.1,d-.15);
for(const s of[-1,1]){const x=s*(w-.6),z=d-.6;K(x,z,.8,.8);B(.6,.55,.6,0xc0603a,x,.28,z);B(.8,.7,.8,0x2f9e44,x,.9,z);B(.5,.4,.5,0x69b34c,x,1.4,z)}
const rak=(x,z)=>{K(x,z,2.4,.5);B(2.4,1.8,.5,0x8d5f36,x,.9,z);for(let i=0;i<14;i++)B(.2,.5,.1,[0xd9534f,0x1c7ed6,0x2f9e44,0xf2b134][i%4],x-.9+(i%7)*.3,i<7?.6:1.35,z-.27)};
if(tema=='k'){rak(-w*.5,d-.35);B(4.5,.03,3,0xc0504d,0,.07,d*.5);B(3.6,.035,2.2,0xf2b134,0,.075,d*.5);B(.08,1.6,.08,0xadb5bd,w-1.2,.8,-d+.8);B(.9,.3,.06,0xd62828,w-.75,1.55,-d+.8);B(.9,.3,.06,0xffffff,w-.75,1.25,-d+.8)}
if(tema=='g'){rak(-4,d-.35);K(w*.45,d-.7,3,1.2,1.2);K(-w+.6,0,.6,.6);B(3,.5,1,0x1c4e99,w*.45,.35,d-.8);B(3,.8,.3,0x1c4e99,w*.45,.9,d-.35);B(.6,1.1,.6,0xf1f3f5,-w+.6,.55,0);B(.45,.6,.45,0x74c0fc,-w+.6,1.4,0)}
if(tema=='l'){for(const x of[-9,-3]){K(x,d-.45,2.4,.7,1.2);B(2.4,.15,.6,0xb07a46,x,.5,d-.5);B(2.4,.6,.12,0xb07a46,x,.9,d-.2)}K(-6,d-.3,2.6,.5);B(2.6,1.6,.4,0x8d5f36,-6,.8,d-.3);for(const x of[-6.8,-6,-5.2]){B(.3,.45,.2,0xffd43b,x,1.85,d-.35);B(.45,.1,.25,0x5c3317,x,1.65,d-.35)}}
if(tema=='l'){for(const[x,t]of[[-12,'KELAS 4'],[8,'KELAS 5'],[13,'KELAS 6'],[0,'KELUAR']]){if(x){B(2,2.9,.14,0xe8590c,x,1.45,d-.07);B(.8,.9,.05,0xbfe3ff,x,2,d-.16);B(.14,.14,.14,0xffd43b,x+.65,1.35,d-.17)}const k=document.createElement('canvas');k.width=256;k.height=64;const q=k.getContext('2d');q.fillStyle='#fffdf5';q.fillRect(0,0,256,64);q.fillStyle='#23345c';q.font='bold 40px sans-serif';q.textAlign='center';q.fillText(t,128,46);bidang(2.2,.55,new T.MeshBasicMaterial({map:new T.CanvasTexture(k)}),x,3.35,d-.1,0,Math.PI)}}
if(tema=='w'){for(const x of[-2.5,2.5]){B(1.4,1.1,.06,0xadb5bd,x,2,d-.07);B(1.2,.9,.08,0xcfeeff,x,2,d-.08);B(1.2,.2,.6,0xffffff,x,1,d-.35);B(.2,.3,.2,0xf783ac,x+.4,1.25,d-.3)}K(w-.7,0,.6,.6,1.2);for(const x of[-2.5,2.5])K(x,d-.35,1.2,.6,1.2);B(.6,.8,.6,0x2f9e44,w-.7,.4,0)}}}
if(!G.userData.org){const O=G.userData.org=[];const buat=(x,z,id,peran,ry,k=1)=>{const g=new T.Group(),b=new T.Group();g.add(b);b.scale.setScalar(AVATAR3D(null,b,id,T.Group)*k);g.position.set(x,0,z);g.rotation.y=ry;G.add(g);O.push({g,b,peran,x,n:O.length})};
for(const[cx,z,id]of[[-420,-5.8,5],[-460,-5.8,9],[-540,-5.8,5],[-580,-5.8,9],[-620,-5.8,5],[-200,-9.4,11]])buat(cx,z,id,'guru',0);
for(const cx of[-200,-420,-460,-540,-580,-620])for(const a of[-5,0,5])for(const z of[-1.5,1.8])buat(cx+a,z,[0,1,3,8,12,19][(a+5)/5*2+(z>0)],'murid',Math.PI,.75);
[2,14,16].forEach((id,i)=>buat(-365+i*5,1.8,id,'kantor',Math.PI))}
const f=JADWAL.fase(),t=performance.now()/1000,ajar=f=='belajar',ada=f!='tutup';
for(const o of G.userData.org){const a=o.b.tangan[1];let x=o.x,diGuru=o.peran=='guru'&&!ajar;
if(o.peran=='guru'){o.z??=o.g.position.z;if(diGuru)x=-365+(o.n%3)*5;o.g.position.set(x,0,diGuru?(o.n<3?-1.6:5.6):o.z)}
o.g.visible=Math.abs(pos.x-x)<19&&(o.peran=='murid'?ajar:ada);if(!o.g.visible)continue;
if(o.peran=='guru'&&!diGuru){const tulis=t%12<6;o.g.position.x=o.x+Math.sin(t*.35+o.n)*3;o.g.rotation.y=tulis?Math.PI:0;a.rotation.x=tulis?-2+Math.sin(t*8)*.2:-.5-Math.max(0,Math.sin(t*3))*.6}else{if(diGuru)o.g.rotation.y=o.n<3?0:Math.PI;a.rotation.x=-.8+Math.sin(t*(o.peran=='murid'?4:2)+o.n)*.15}}
if(!G.userData.rapi&&performance.now()>(G.userData.mulai||(G.userData.mulai=performance.now()+3000))){G.userData.rapi=1;const L=[];sc.traverse(o=>{if(o.userData.label&&o.parent===sc||o.userData.label&&o.parent&&!o.parent.userData.orang){const p=new T.Vector3(),s=new T.Vector3();o.getWorldPosition(p);o.getWorldScale(s);if(p.x>-150&&s.x>0)L.push({o,p,s})}});for(let i=1;i<L.length;i++){const a=L[i];for(let j=0;j<i;j++){const b=L[j];if(Math.hypot(a.p.x-b.p.x,a.p.z-b.p.z)<(a.s.x+b.s.x)/2&&Math.abs(a.p.y-b.p.y)<(a.s.y+b.s.y)/2){const d=b.p.y+(a.s.y+b.s.y)/2+.1-a.p.y;a.p.y+=d;a.o.position.y+=d}}}}
for(const R of G.children)if(R.userData.x!=null)R.visible=Math.abs(pos.x-R.userData.x)<19};
