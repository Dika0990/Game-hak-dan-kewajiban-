// lembah low-poly: pegunungan, air terjun bertingkat, sungai di barat kota, jembatan batu
setInterval(()=>{const sc=window.SCN,H=window.HAL,T=window.THREE;if(!sc||!H||sc.userData.alam)return;
const G=sc.userData.alam=new T.Group();G.userData.bebas=1;sc.add(G);if(sc.fog){sc.fog.near=140;sc.fog.far=580}
const hs=(a,b=0,c=0)=>{const s=Math.sin(a*12.9898+b*78.233+c*37.719)*43758.5453;return s-Math.floor(s)};
const mat=new T.MeshLambertMaterial({vertexColors:true,flatShading:true}),K=new T.Color();
// geometri berfaset: titik digeser acak, tiap segitiga diwarnai sendiri
const faset=(geo,j,warna,x,y,z,sx=1,sy=1,sz=1)=>{const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position,C=[];
for(let i=0;i<p.count;i++){const a=Math.round(p.getX(i)*9),b=Math.round(p.getY(i)*9),c=Math.round(p.getZ(i)*9),f=Math.abs(p.getY(i))<.01?0:1;p.setXYZ(i,(p.getX(i)+(hs(a,b,c)-.5)*j)*sx,p.getY(i)*sy+(hs(b,c,a)-.5)*j*f,(p.getZ(i)+(hs(c,a,b)-.5)*j)*sz)}
for(let i=0;i<p.count;i+=3){const Y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3;K.setHex(warna(Y,hs(i,x,z))).multiplyScalar(.92+hs(i,z)*.16);for(let k=0;k<3;k++)C.push(K.r,K.g,K.b)}
g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();const m=new T.Mesh(g,mat);m.position.set(x,y,z);G.add(m);return m};
const pilih=(r,...w)=>w[Math.floor(r*w.length)];
const gunung=(x,z,r,h,salju)=>(x<-60&&Math.abs(z-166)<r+6&&(z=166+r+8),1)&&!(window.LEWAT?.(x,z,r))&&faset(new T.ConeGeometry(r,h,13,8),r*.2,(Y,n)=>{const t=Y/h+.5+(n-.5)*.14;return salju&&t>.68?pilih(n,0xf5f8fb,0xdde8f2):t>.3?pilih(n,0xa98a6c,0x8b8f99,0x9c7b5e):pilih(n,0x5f9150,0x78a84e)},x,h/2-2,z);
for(let i=0;i<22;i++){const a=i/22*6.283;gunung(58+Math.cos(a)*265,55+Math.sin(a)*250,52,70+hs(i)*50,1);if(Math.abs(a-3.14)>.65)gunung(58+Math.cos(a+.14)*205,55+Math.sin(a+.14)*190,34,20+hs(i,2)*18,hs(i,3)>.7)}
gunung(-225,45,85,140,1);gunung(-188,-12,42,68,1);gunung(-190,108,46,76,1);
const tanah=faset(new T.CircleGeometry(330,60),0,()=>0x8fc96a,58,-.4,55);tanah.rotation.x=-Math.PI/2;
faset(new T.PlaneGeometry(68,70,17,18).rotateX(-Math.PI/2),0,(y,n)=>pilih(n,0x97c95c,0xa3d267,0x8fc256),-116,.02,50);
const batu=(x,y,z,sx,sy,sz)=>faset(new T.IcosahedronGeometry(1,1),.45,(Y,n)=>Y>sy*.62?pilih(n,0x7ea048,0x93ad55):pilih(n,0xb89a75,0x9a8268,0x857d76,0xc7a983),x,y,z,sx,sy,sz);
// tebing dua tingkat
for(let z=16;z<=84;z+=6.5){batu(-145,13+hs(z)*5,z,6,18+hs(z,1)*4,5)}
for(const[z,y,sy]of[[23,6,11],[31,5,9],[50,6,10],[68,5,9],[77,6,12]])batu(-134,y,z,5,sy,4.5);
for(const[z,sy]of[[34,30],[50,34],[68,28]])batu(-141,2,z,3.5,sy,2.5);
// air berfaset yang bergerak
const air=[],W=[0x1f8fa8,0x2fb5bd,0x45c6c4,0x28a0b4,0x6fd8d2];
const bidang=(fn,nu,nv,tegak,busa)=>{const P=[],C=[],I=[];for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)for(const t of[[[0,0],[1,0],[1,1]],[[0,0],[1,1],[0,1]]]){for(const[a,b]of t)P.push(...fn((i+a)/nu,(j+b)/nv));I.push([i,j,hs(i,j,t[1][0]+t[1][1])])}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(P.length),3));
const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}));m.frustumCulled=false;G.add(m);air.push({g,I,asal:P,tegak,busa})};
const J=[[-120,42],[-108,39],[-100,50],[-93,62],[-91,80],[-92,112],[-94,142],[-86,174],[-55,190],[20,196],[100,192],[180,194],[240,198],[285,214]];
const kurva=new T.CatmullRomCurve3(J.map(([x,z])=>new T.Vector3(x,0,z)));
bidang((u,v)=>{const p=kurva.getPoint(u),d=kurva.getTangent(u),s=(v-.5)*7.5;return[p.x-d.z*s,.22,p.z+d.x*s]},280,5);
const kolam=(x,z,r,y,busa)=>bidang((u,v)=>[x+Math.cos(u*6.283)*r*v,y,z+Math.sin(u*6.283)*r*v],22,5,0,busa);
kolam(-124,43,11,.24,[-129,43]);kolam(-91,79,9,.25);kolam(-139,43,8,15.2);
const terjun=(x,z,w,atas,bawah)=>{bidang((u,v)=>[x+v*v*3+hs(u*9|0,v*9|0)*.6,atas-(atas-bawah)*v,z+(u-.5)*w*(1+v*.35)],6,14,1);
for(let i=0;i<12;i++)faset(new T.IcosahedronGeometry(1,0),.5,(y,n)=>pilih(n,0xffffff,0xd9f6f7),x+3+hs(i,z)*2,bawah+.2,z+(i/11-.5)*w*1.5,1+hs(i),.7+hs(i,1),1+hs(i,2))};
terjun(-133,39,9,15.4,.3);terjun(-133,58,6,15,.3);terjun(-140.5,37,5,29,15.4);terjun(-140.5,49,4,27,15.4);
for(const[x,z,s]of[[-132,49,3.4],[-116,35,1.6],[-112,49,1],[-104,35,1.4],[-103,59,1.3],[-86,66,1.5],[-99,70,1.8],[-83,82,2],[-126,56,2],[-115,55,1.7]])batu(x,s*.4,z,s,s*.8,s);
// pohon dan rumput, menjauhi air, jalan setapak, dan rumah warga
// titik sungai dihitung sekali lalu dipakai ulang
const SUNGAI=Float64Array.from(kurva.getPoints(240).flatMap(p=>[p.x,p.z]));
const jarakAir=(x,z)=>{let m=Infinity;for(let i=0;i<SUNGAI.length;i+=2){const a=x-SUNGAI[i],b=z-SUNGAI[i+1],d=a*a+b*b;if(d<m)m=d}return Math.min(Math.sqrt(m),Math.hypot(x+124,z-43)-8,Math.hypot(x+91,z-79)-6)};
// grid titik sungai: cukup periksa 9 sel tetangga, hasilnya sama dengan jarakAir(x,z)<3.2
const PETAK=new Map(),kunci=(i,j)=>i*1000+j;for(let k=0;k<SUNGAI.length;k+=2){const id=kunci(Math.floor(SUNGAI[k]/3.2),Math.floor(SUNGAI[k+1]/3.2));(PETAK.get(id)||PETAK.set(id,[]).get(id)).push(k)}
const dekatAir=(x,z)=>{if(Math.hypot(x+124,z-43)-8<3.2||Math.hypot(x+91,z-79)-6<3.2)return true;const I=Math.floor(x/3.2),J=Math.floor(z/3.2);
for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){const c=PETAK.get(kunci(i,j));if(c)for(const k of c){const a=x-SUNGAI[k],b=z-SUNGAI[k+1];if(Math.sqrt(a*a+b*b)<3.2)return true}}return false};
const padat=(x,z,a,b)=>H.push(new T.Box3(new T.Vector3(x-a/2,0,z-b/2),new T.Vector3(x+a/2,2.4,z+b/2)));
for(let i=0;i<130;i++){const x=-130+hs(i,7)*48,z=2+hs(i,8)*96;if(jarakAir(x,z)<6.5||Math.abs(z-50)<6)continue;const s=.7+hs(i,9)*.7;
faset(new T.CylinderGeometry(.28,.45,2,6),.1,()=>0x7a4f2e,x,s,z,s,s,s);
if(i%3)for(let k=0;k<3;k++)faset(new T.ConeGeometry((2-k*.45)*s,2.4*s,7),.3*s,(y,n)=>pilih(n,0x2f6f45,0x3d8450,0x4c9455),x,(2.4+k*1.25)*s,z);
else faset(new T.IcosahedronGeometry(2*s,1),.6*s,(y,n)=>i%2?pilih(n,0x7fb545,0x9cc94f):pilih(n,0xd9c13c,0xe8a93a),x,3.4*s,z);
padat(x,z,.8,.8)}
for(let i=0;i<220;i++){const x=-132+hs(i,11)*58,z=18+hs(i,12)*64;if(jarakAir(x,z)<4.5||Math.abs(z-50)<3)continue;faset(new T.ConeGeometry(.22,.7,4),.1,(y,n)=>pilih(n,0x5e9c3c,0x79b548),x,.3,z)}
faset(new T.PlaneGeometry(20,4,10,2).rotateX(-Math.PI/2),0,(y,n)=>pilih(n,0xd9bd8b,0xcfae7c),-83,.08,50);
faset(new T.PlaneGeometry(14,4,7,2).rotateX(-Math.PI/2),0,(y,n)=>pilih(n,0xd9bd8b,0xcfae7c),-116,.08,50);
// jembatan batu melengkung
const lengkung=x=>Math.abs(x+101)<8?1.9*Math.cos((x+101)/16*Math.PI):0;
const L0=window.LANTAI_KOTA;window.LANTAI_KOTA=(x,z)=>Math.max(L0?L0(x,z):0,Math.abs(z-50)<2.5?lengkung(x):0);
const balok=(w,h,d,c,x,y,z)=>faset(new T.BoxGeometry(w,h,d),.08,(Y,n)=>c==1?(n>.82?0x7d9c4a:pilih(n,0xaeb0ad,0x979a9b,0xc2c1bb)):c,x,y,z);
for(let x=-108.6;x<-93.2;x+=1.1){const y=lengkung(x);for(const z of[-1.6,0,1.6])balok(1.05,.45,1.55,1,x,y-.2,50+z);
for(const z of[47.4,52.6]){balok(1.05,.7,.45,1,x,y,z);balok(1.15,.16,.16,0x9a6236,x,y+1.35,z);balok(.18,1.1,.18,0x8a5530,x,y+.85,z)}}
for(const z of[47.4,52.6]){for(const x of[-109,-101,-93])balok(.7,2,.7,1,x,lengkung(x)+.6,z);padat(-101,z,16,.3)}
window.AIR=(x,z)=>x<-80&&x>-140&&!(Math.abs(z-166)<2.2)&&!(Math.abs(z-50)<2.4&&x>-110&&x<-92)&&dekatAir(x,z);
let tl=0;const gerak=ms=>{if(!G.parent)return;requestAnimationFrame(gerak);const p=window.CEK?.posisi();G.visible=!p||p.x>-180;if(!G.visible||ms-tl<(p&&p.x>-20?400:125))return;tl=ms;const t=ms/1000;
for(const a of air){const P=a.g.attributes.position,C=a.g.attributes.color;for(let i=0;i<P.count;i++){const x=a.asal[i*3],y=a.asal[i*3+1],z=a.asal[i*3+2],w=Math.sin(t*3+x*.9+z*.7+(a.tegak?y:0))*.14;P.setXYZ(i,x+(a.tegak?w*2:0),y+(a.tegak?0:w),z)}
a.I.forEach(([i,j,n],f)=>{let c=a.tegak?[0x45c6c4,0x6fd8d2,0x2fb5bd][i%3]:W[n>.86?4:n>.55?2:n>.25?1:3];if(a.tegak&&((j-Math.floor(t*9)+i*3)%7+7)%7<2)c=n>.5?0xf2fdff:0xa9e8ea;else if(!a.tegak&&Math.sin(t*2.5-i*.9+n*20)>.975)c=0xbdeeee;
if(a.busa){const k=f*9;if(Math.hypot(a.asal[k]-a.busa[0],a.asal[k+2]-a.busa[1])<6&&n>.35)c=0xeafcfc}K.setHex(c);for(let k=0;k<3;k++)C.setXYZ(f*3+k,K.r,K.g,K.b)});P.needsUpdate=C.needsUpdate=true}};requestAnimationFrame(gerak)},700);
// jalan aspal tertata: satu daftar ruas, garis dan tepi tidak memotong persimpangan
setInterval(()=>{const G=window.SCN?.userData.alam,T=window.THREE;if(!G||G.userData.jalan)return;G.userData.jalan=1;
const R=[[-56,56,68,76],[-56,56,136,144],[48,56,76,136],[-56,-48,76,136],[-4,4,76,136],[26.4,32.8,1.3,68],[32.8,47.7,1.3,7.7],[56,76,68,76],[76,164,16,24],[76,164,116,124],[76,84,24,116],[156,164,24,116]];
const lain=(x,z,i,m=0)=>R.some((r,j)=>j!=i&&x>r[0]-m&&x<r[1]+m&&z>r[2]-m&&z<r[3]+m);
const V={0x4b4f58:[],0xf4f4f0:[],0xd9d6cf:[]},kotak=(c,x0,x1,z0,z1,y)=>V[c].push(x0,y,z0,x0,y,z1,x1,y,z1,x0,y,z0,x1,y,z1,x1,y,z0);
// [x, z, sumbu yang diseberangi, setengah lebar jalan]: tiap lengan pertigaan + penyeberangan jembatan/sekolah
const ZC=[[80,66,'x',4],[80,78,'x',4],[74,72,'z',4],[46,72,'z',4],[58,72,'z',4],[52,78,'x',4],[-6,72,'z',4],[6,72,'z',4],[0,78,'x',4],[-6,140,'z',4],[6,140,'z',4],[0,134,'x',4],[24.4,72,'z',4],[34.8,72,'z',4],[29.6,66,'x',3.2],[29.6,23,'x',3.2],[120,20,'z',4],[120,120,'z',4],[160,70,'x',4]];
const ZEBRA=ZC.map(([x,z])=>[x,z]);
const TK=[[-52,72,1,1],[-52,140,1,-1],[52,140,-1,-1],[80,20,1,1],[160,20,-1,1],[80,120,1,-1],[160,120,-1,-1],[29.6,4.5,1,1,3.2,6]].map(([x,z,sx,sz,w=4,c=7])=>({x,z,sx,sz,w,c,k:[Math.min(x-sx*w,x+sx*c),Math.max(x-sx*w,x+sx*c),Math.min(z-sz*w,z+sz*c),Math.max(z-sz*w,z+sz*c)]}));
const diZC=(x,z)=>ZC.some(([p,q,s,h])=>Math.abs(x-p)<(s=='x'?h:1.7)&&Math.abs(z-q)<(s=='x'?1.7:h));
const diTK=(x,z)=>TK.some(({k})=>x>k[0]&&x<k[1]&&z>k[2]&&z<k[3]);
const potong=r=>TK.reduce((L,{k})=>L.flatMap(([a,b,e,f])=>{const u=Math.max(a,k[0]),v=Math.min(b,k[1]),s=Math.max(e,k[2]),t=Math.min(f,k[3]);return v-u<.01||t-s<.01?[[a,b,e,f]]:[[a,u,e,f],[v,b,e,f],[u,v,e,s],[u,v,t,f]].filter(q=>q[1]-q[0]>.01&&q[3]-q[2]>.01)}),[r]);
for(const t of TK){const ox=t.x+t.sx*t.c,oz=t.z+t.sz*t.c;const busur=(col,r0,r1,y,putus)=>{const N=18;for(let n=0;n<N;n++){if(putus&&Math.floor(n/3)%2==0)continue;const P=(r,m)=>{const a=m/N*Math.PI/2;return[ox-t.sx*Math.cos(a)*r,y,oz-t.sz*Math.sin(a)*r]};V[col].push(...P(r0,n),...P(r1,n),...P(r1,n+1),...P(r0,n),...P(r1,n+1),...P(r0,n+1))}};
busur(0x4b4f58,t.c-t.w,t.c+t.w,.09);busur(0xf4f4f0,t.c-.12,t.c+.12,.102,1);for(const s of[-1,1]){const e=t.c+s*(t.w-.45);busur(0xf4f4f0,e-.07,e+.07,.102);const g=t.c+s*(t.w-.22);busur(0xd9d6cf,g-.22,g+.22,.112)}}
R.forEach((r,i)=>{const[x0,x1,z0,z1]=r,h=x1-x0>z1-z0,a=h?x0:z0,b=h?x1:z1,c=h?(z0+z1)/2:(x0+x1)/2;for(const q of potong(r))kotak(0x4b4f58,...q,.085+i*.0004);
for(let u=a+1;u+2<b;u+=4){const x=h?u+1:c,z=h?c:u+1;if(!diTK(x,z)&&!lain(x,z,i,1.5)&&!diZC(x,z)&&!diZC(h?u:c,h?c:u)&&!diZC(h?u+2:c,h?c:u+2))h?kotak(0xf4f4f0,u,u+2,c-.12,c+.12,.1):kotak(0xf4f4f0,c-.12,c+.12,u,u+2,.1)}
for(const[e,s]of h?[[z0,-1],[z1,1]]:[[x0,-1],[x1,1]])for(let u=a;u<b-.01;u+=1){const v=Math.min(b,u+1),m=(u+v)/2;if(!diTK(h?m:e-s*.45,h?e-s*.45:m)&&!lain(h?m:e+s*.1,h?e+s*.1:m,i)&&!diZC(h?m:e-s*.45,h?e-s*.45:m))h?kotak(0xf4f4f0,u,v,e-s*.45-.07,e-s*.45+.07,.1):kotak(0xf4f4f0,e-s*.45-.07,e-s*.45+.07,u,v,.1)}
for(const[e,s]of h?[[z0,-1],[z1,1]]:[[x0,-1],[x1,1]])for(let u=a;u<b-.01;u+=.8){const v=Math.min(b,u+.8),m=(u+v)/2,x=h?m:e+s*.25,z=h?e+s*.25:m;
if(diTK(h?m:e-s*.25,h?e-s*.25:m)||lain(x,z,i))continue;const p=Math.min(e,e-s*.44),q=Math.max(e,e-s*.44);h?kotak(0xd9d6cf,u,v,p,q,.112):kotak(0xd9d6cf,p,q,u,v,.112)}});
for(const[x,z,s,h]of ZC)for(let i=-h+.7;i<=h-.69;i+=(2*h-1.4)/Math.round((2*h-1.4)/1.1))s=='x'?kotak(0xf4f4f0,x+i-.28,x+i+.28,z-1.3,z+1.3,.115):kotak(0xf4f4f0,x-1.3,x+1.3,z+i-.28,z+i+.28,.115);
// beton: pita 3 m di kedua sisi semua jalan + isi penuh sudut tikungan
V[0xced4da]=[];V[0xadb5bd]=[];
const kurang=(L,[a,b,e,f])=>L.flatMap(([x0,x1,z0,z1])=>{const u=Math.max(x0,a),v=Math.min(x1,b),s=Math.max(z0,e),t=Math.min(z1,f);return v-u<.01||t-s<.01?[[x0,x1,z0,z1]]:[[x0,u,z0,z1],[v,x1,z0,z1],[u,v,z0,s],[u,v,t,z1]].filter(q=>q[1]-q[0]>.01&&q[3]-q[2]>.01)});
const tutup=[...R,...TK.map(t=>t.k),...window.TR,[86,154,26,114]],beton=[];
for(const[x0,x1,z0,z1]of R){let L=[[x0-3,x1+3,z0-3,z1+3]];for(const q of tutup)L=kurang(L,q);for(const q of beton)L=kurang(L,q);beton.push(...L)}
for(const[a,b,e,f]of beton){kotak(0xced4da,a,b,e,f,.18);const h=b-a>f-e;for(let u=Math.ceil((h?a:e)/2)*2;u<(h?b:f);u+=2)h?kotak(0xadb5bd,u-.04,u+.04,e,f,.185):kotak(0xadb5bd,a,b,u-.04,u+.04,.185);
V[0xced4da].push(a,0,f,b,0,f,b,.18,f,a,0,f,b,.18,f,a,.18,f,a,0,e,b,.18,e,b,0,e,a,0,e,a,.18,e,b,.18,e,a,0,e,a,0,f,a,.18,f,a,0,e,a,.18,f,a,.18,e,b,0,e,b,.18,f,b,0,f,b,0,e,b,.18,e,b,.18,f)}
const lengkung=[];for(const t of TK){const ox=t.x+t.sx*t.c,oz=t.z+t.sz*t.c,r0=t.c-t.w,r1=t.c+t.w,N=18,P=(r,n)=>{const a=n/N*Math.PI/2;return[ox-t.sx*Math.cos(a)*r,.181,oz-t.sz*Math.sin(a)*r]};
for(let n=0;n<N;n++){V[0xced4da].push(ox,.181,oz,...P(r0,n),...P(r0,n+1));V[0xced4da].push(ox-t.sx*r1,.181,oz-t.sz*r1,...P(r1,n),...P(r1,n+1))}lengkung.push([ox,oz,r0,r1,t.k])}
const T0=window.TROTOAR;window.TROTOAR=(x,z)=>T0(x,z)||(beton.some(([a,b,e,f])=>x>=a&&x<=b&&z>=e&&z<=f)||lengkung.some(([ox,oz,r0,r1,k])=>x>k[0]&&x<k[1]&&z>k[2]&&z<k[3]&&(d=>d<r0||d>r1)(Math.hypot(x-ox,z-oz)))?.18:0);
for(const c in V){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V[c],3));g.computeVertexNormals();G.add(new T.Mesh(g,new T.MeshLambertMaterial({color:+c,side:T.DoubleSide})))}},900);
// rel dari ujung ke ujung: di barat memutar di belakang rumah, di timur lewat stasiun
window.REL_Z=x=>x<=50?166:x>=70?149:166-17*(1-Math.cos((x-50)/20*Math.PI))/2;
window.REL_Y=x=>2.2*Math.max(0,Math.min(1,(-61-x)/22));
{const L1=window.LANTAI_KOTA;window.LANTAI_KOTA=(x,z)=>Math.max(L1?L1(x,z):0,Math.abs(z-166)<2.2&&REL_Y(x)?REL_Y(x)+.2:0)}
window.LEWAT=(x,z,r)=>(x>-150&&x<264&&Math.abs(z-REL_Z(x))<r+4)||[[-55,190],[20,196],[100,192],[180,194],[240,198],[270,208]].some(p=>Math.hypot(x-p[0],z-p[1])<r+8);
setInterval(()=>{const G=window.SCN?.userData.alam,T=window.THREE;if(!G||G.userData.rel)return;G.userData.rel=1;
const M={},B=(w,h,d,c,x,y,z,ry=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),M[c]||(M[c]=new T.MeshLambertMaterial({color:c,flatShading:true})));m.position.set(x,y,z);m.rotation.y=ry;G.add(m);return m};
const n0=G.children.length;for(let x=-148;x<262;x+=2){const z=REL_Z(x+1),ry=-Math.atan2(REL_Z(x+2)-REL_Z(x),2),L=2/Math.cos(ry)+.1,p=REL_Y(x),n=REL_Y(x+2),Y=(p+n)/2,rz=Math.atan2(n-p,2);B(L,.08,4,0x8a7b6a,x+1,.1+Y,z,ry).rotation.z=rz;B(.5,.1,3.4,0x6b4a2e,x+1,.18+Y,z,ry).rotation.z=rz;for(const s of[-1,1]){B(L,.14,.2,0x9aa0a8,x+1,.28+Y,z+s,ry).rotation.z=rz;
if(Y>.1){B(L,.35,.3,0x8a5530,x+1,Y-.1,z+s*2.15).rotation.z=rz;B(L,.12,.14,0x9a6236,x+1,Y+1.15,z+s*2.15).rotation.z=rz;B(.18,1.1,.18,0x8a5530,x+1,Y+.6,z+s*2.15)}}}
window.PB.lebur(G,n0);window.PB.pagar(T,G);
{const H=2.2,Z=166,Q=(c)=>new T.MeshLambertMaterial({color:c,flatShading:true,side:T.DoubleSide}),add=(g,c,x,y,z)=>{const o=new T.Mesh(g,Q(c));o.position.set(x,y,z);G.add(o);return o};
for(let x=-132;x<-103;x+=3.6)B(3.6,H,4.4,x%2?0x9a968c:0xaaa59a,x+1.8,H/2,Z);
for(let x=-75;x<-63;x+=4)B(1,REL_Y(x+.5),3.6,0xaeb0ad,x,REL_Y(x+.5)/2,Z);
for(const s of[-1,1]){B(40,H+1.8,.8,0x8d877a,-128,(H+1.8)/2,Z+s*3.3);B(1.6,H+2.4,1.8,0xb9b4a8,-108,(H+2.4)/2,Z+s*3.8)}
add(new T.CylinderGeometry(3.3,3.3,40,14,1,true,0,Math.PI),0x6d685f,-128,H+1.7,Z).rotation.z=Math.PI/2;
add(new T.TorusGeometry(3.5,.55,6,14,Math.PI),0xcfc9bb,-108,H+1.7,Z).rotation.y=Math.PI/2;
B(.4,H+5,6.6,0x101114,-148,(H+5)/2,Z);
for(const[x,y,z,r]of[[-115,H+9,0,5.5],[-128,H+10,0,7],[-141,H+10,0,7],[-113,2,-8,5],[-113,2,8,5],[-126,3,-10,7],[-126,3,10,7],[-141,4,-11,8],[-141,4,11,8],[-154,6,0,9]])add(new T.IcosahedronGeometry(r,1),0x8a7a66,x,y,Z+z)}
for(const x of[-103,-97,-83,-77])for(const u of[-1.7,1.7])B(.9,REL_Y(x),.7,0xaeb0ad,x,REL_Y(x)/2,166+u);
for(const[x,s]of[[262,1]]){const z=REL_Z(x),g=new T.Mesh(new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial({color:0x8a7a66,flatShading:true}));g.scale.set(14,13,14);g.position.set(x+s*14,0,z);G.add(g);
B(.6,6,5.6,0x15161a,x+s*.6,3,z);for(const u of[-3.4,3.4])B(2,6.4,1.4,0xb9b4a8,x,3.2,z+u);B(2.2,1.4,8.4,0xcfc9bb,x,6.9,z);B(2.4,.5,9,0x8d877a,x,7.8,z)}
for(const s of[-1,1])window.HAL.push(new T.Box3(new T.Vector3(-132,1.6,166+s*2.1-.1),new T.Vector3(-66,4,166+s*2.1+.1)));
// buang collider pohon manual yang tertinggal di aspal
const H=window.HAL;for(let i=H.length;i--;){const b=H[i];if(b.max.x-b.min.x<1.3&&b.max.z-b.min.z<1.3&&DIJALAN((b.min.x+b.max.x)/2,(b.min.z+b.max.z)/2))H.splice(i,1)}},1000);

// patung kuda, papan informasi 3D, dan lampu hias alun-alun (menyala menurut jam asli)
setInterval(()=>{const G=window.SCN?.userData.alam,T=window.THREE,H=window.HAL;if(!G||!H||G.userData.hias)return;G.userData.hias=1;
const L=c=>new T.MeshLambertMaterial({color:c}),S=c=>new T.MeshBasicMaterial({color:c}),kubus=new T.BoxGeometry(1,1,1),M={};
const B=(w,h,d,c,x,y,z,p=G)=>{const m=new T.Mesh(kubus,M[c]||(M[c]=L(c)));m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);return m};
const blok=(x,z,rx,rz,h)=>H.push(new T.Box3(new T.Vector3(x-rx,0,z-rz),new T.Vector3(x+rx,h,z+rz)));
// patung: kuda berdiri dua kaki, disusun dari voxel (satu draw call)
const PX=136,PZ=88,P=new T.Group();P.position.set(PX,0,PZ);P.rotation.y=Math.PI*.8;G.add(P);
const H0=new T.Group();H0.position.set(.1,1.05,0);H0.scale.setScalar(1.6);P.add(H0);
const V3=(a)=>new T.Vector3(...a),wadah={};
const gabung=(k,g,m)=>{if(m)g.applyMatrix4(m);const n=g.index?g.toNonIndexed():g,w=wadah[k]||(wadah[k]=[[],[]]);w[0].push(...n.attributes.position.array);w[1].push(...n.attributes.normal.array)};
// tabung halus dengan jari-jari berubah sepanjang lengkungan (R = daftar jari-jari)
const urat=(k,pts,R,sisi=12,seg=24)=>{const c=new T.CatmullRomCurve3(pts.map(V3)),F=c.computeFrenetFrames(seg,false),P_=[],I=[];
for(let i=0;i<=seg;i++){const t=i/seg,p=c.getPointAt(t),f=t*(R.length-1),a=Math.min(R.length-2,f|0),r=R[a]+(R[a+1]-R[a])*(f-a);for(let j=0;j<=sisi;j++){const u=j/sisi*Math.PI*2,x=Math.cos(u)*r,y=Math.sin(u)*r,N=F.normals[i],B_=F.binormals[i];P_.push(p.x+N.x*x+B_.x*y,p.y+N.y*x+B_.y*y,p.z+N.z*x+B_.z*y)}}
for(let i=0;i<seg;i++)for(let j=0;j<sisi;j++){const a=i*(sisi+1)+j,b=a+sisi+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setIndex(I);g.computeVertexNormals();gabung(k,g)};
const bola=(k,x,y,z,a,b,c,rz=0)=>{const g=new T.SphereGeometry(1,18,14),o=new T.Object3D();o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.z=rz;o.updateMatrix();gabung(k,g,o.matrix)};
// badan, leher, kepala
urat('b',[[-.95,1.75,0],[-.6,1.95,0],[-.1,2.3,0],[.35,2.75,0],[.6,3.05,0]],[.25,.66,.56,.66,.3],18,28);
bola('b',-.65,1.9,0,.66,.64,.58,.7);bola('b',.35,2.75,0,.58,.7,.55,-.5);
urat('b',[[.3,2.85,0],[.6,3.55,0],[.72,4.15,0],[1.02,4.42,0]],[.52,.34,.26,.2]);
urat('b',[[.85,4.45,0],[1.15,4.3,0],[1.45,3.95,0],[1.68,3.65,0]],[.26,.29,.16,.14]);
bola('h',1.7,3.62,0,.17,.14,.15,-.8);
for(const s of[-1,1]){bola('n',1.83,3.63,s*.09,.045,.06,.04);
urat('b',[[.86,4.55,s*.16],[.82,4.8,s*.2],[.88,5.02,s*.2]],[.11,.08,.008],8,8);
// kaki belakang (bertumpu)
bola('b',-.62,1.78,s*.34,.42,.52,.27,.4);
const d=s>0?.45:0;urat('b',[[-.65,1.8,s*.34],[-.3+d*.3,1.2,s*.4],[-.75+d,.62,s*.42],[-.62+d,.2,s*.42]],[.36,.17,.11,.085]);
urat('e',[[-.62+d,.2,s*.42],[-.55+d,.02,s*.42]],[.11,.19],10,4);
// kaki depan (terangkat)
const n=s>0?.35:0;bola('b',.55,2.55,s*.34,.36,.45,.24,.6);
urat('b',[[.45,2.65,s*.36],[1.0,2.3+n*.4,s*.38],[1.45,2.4+n,s*.38]],[.3,.17,.11]);
urat('b',[[1.45,2.4+n,s*.38],[1.6,1.95+n,s*.38],[1.45,1.62+n,s*.38]],[.12,.085,.08]);
urat('e',[[1.45,1.64+n,s*.38],[1.35,1.45+n,s*.38]],[.1,.17],10,4)}
// surai, jambul, dan ekor emas berombak
for(let i=0;i<30;i++){const t=(i%10)/9,s=(i/10|0)-1,w=Math.sin(i*2.3)*.18,x=1.0-.75*t,y=4.55-1.6*t,z=s*.13,L=.9+.45*Math.sin(t*3.1)+w;
urat(i%3?'s':'t',[[x,y,z],[x-.45*L,y+.22-.2*t,z*1.9+w*.3],[x-.85*L,y-.15+w,z*2.3],[x-1.25*L,y-.05-.35*t+w,z*2.6+w]],[.1,.12,.07,.006],6,14)}
urat('s',[[.95,4.6,0],[1.25,4.62,.08],[1.42,4.35,.2],[1.38,4.05,.3]],[.09,.08,.05,.005],6,10);
for(let i=0;i<14;i++){const a=i*2.4,w=Math.cos(a)*.22,q=Math.sin(a)*.22;urat(i%3?'s':'t',[[-1.15,2.05,w*.3],[-1.7,1.95+q*.5,w],[-1.85+q*.4,1.15,w*1.6],[-1.6+q,.45+Math.abs(q),w*1.4],[-1.95+q,.12+Math.abs(w),w*2]],[.09,.16,.17,.09,.005],6,18)}
// tanduk berulir
{const c=new T.ConeGeometry(.1,.85,8,8),p=c.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=p.getY(i)*9,k=1+.18*Math.sin(Math.atan2(z,x)*2+a*2);p.setXYZ(i,x*k,p.getY(i),z*k)}c.computeVertexNormals();const o=new T.Object3D();o.position.set(1.4,4.86,0);o.rotation.z=-.72;o.updateMatrix();gabung('g',c,o.matrix)}
const jadi=(k,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(wadah[k][0],3));g.setAttribute('normal',new T.Float32BufferAttribute(wadah[k][1],3));const o=new T.Mesh(g,m);o.frustumCulled=false;H0.add(o);return o};
const LE=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e,side:T.DoubleSide});
const kuda=jadi('b',LE(0xdedbd4,0x0c0c12));jadi('h',L(0xb9aca6));jadi('n',S(0x3a2a2a));jadi('e',LE(0xc99a3e,0x3a2600));jadi('s',LE(0xe6bc5c,0x241a04));jadi('t',LE(0xf6dc97,0x2a2008));jadi('g',S(0xffdf7a));
const mata=S(0x4fd8ff),aura=[];for(const s of[-1,1]){const m=new T.Mesh(new T.SphereGeometry(.065,10,8),mata);m.position.set(1.27,4.29,s*.262);H0.add(m)}
const halo=new T.Mesh(new T.SphereGeometry(.2,10,8),new T.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:.3,depthWrite:false}));halo.position.set(1.55,5.02,0);H0.add(halo);aura.push(halo);
// alas batu balok berlumut
const balok=[],A=(x,y,z,w,h,d,c)=>balok.push([x,y,z,w,h,d,c]),abu=[0x77736b,0x8b877e,0x65615a,0x9a958a];
for(let x=-2.8;x<=2.81;x+=.4)for(let z=-2;z<=2.01;z+=.4){const n=Math.abs(Math.round(x*17+z*31)),tepi=Math.abs(x)>2.5||Math.abs(z)>1.7;A(x,.35,z,.4,.7,.4,abu[n%4]);A(x,.88,z,.4,tepi&&n%3==0?.22:.36,.4,n%5==0?0x6fae45:abu[(n+1)%4])}
for(let i=0;i<4;i++)for(let j=0;j<12-i*3;j++)A(-2.5+(j%3)*.34+i*.08,1.18+i*.22,-1.5+(j/3|0)*.34+i*.08,.34,.22,.34,abu[(i+j)%4]);
for(const[x,z]of[[-2.5,1.6],[2.5,-1.6],[1.5,-1.8],[2.6,.9]])for(let i=0;i<6;i++)A(x+(i%3-1)*.11,1.25+(i%2)*.12,z+(i/3|0)*.14,.06,.4+(i%3)*.14,.06,0x4f9a32);
const bl=new T.InstancedMesh(kubus,L(0xffffff),balok.length),o=new T.Object3D(),C=new T.Color();balok.forEach(([x,y,z,w,h,d,c],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();bl.setMatrixAt(i,o.matrix);bl.setColorAt(i,C.setHex(c))});bl.frustumCulled=false;P.add(bl);
// kristal dan batu bercahaya
for(const[x,y,z,h,c]of[[2.2,1.3,1.6,.6,0x8ff0ff],[2.45,1.2,1.35,.4,0xc8f6ff],[1.95,1.18,1.7,.35,0xfff0d0],[-2.83,.55,.8,.24,0xffc85a],[-.8,.5,2.22,.24,0xffc85a],[1.6,.4,2.22,.2,0xffc85a],[2.83,.6,-.4,.24,0xffc85a],[-2.3,2,-1.2,.2,0xffe0a0]]){const m=new T.Mesh(kubus,S(c));m.scale.set(.22,h,.22);m.position.set(x,y,z);m.rotation.y=.6;P.add(m)}
blok(PX,PZ,4.3,4.3,6);
// lingkaran cahaya dan butiran berkilau
// pembatas museum: tiang pendek hijau-emas bersudut delapan + rantai menjuntai
{const T8=[[-2.4,-3.3],[2.4,-3.3],[4,-1.8],[4,1.8],[2.4,3.3],[-2.4,3.3],[-4,1.8],[-4,-1.8]],o=new T.Object3D();
const deret=(g,c,n,atur)=>{const m=new T.InstancedMesh(g,L(c),n);for(let i=0;i<n;i++){o.position.set(0,0,0);o.rotation.set(0,0,0);atur(i,o);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.frustumCulled=false;P.add(m)};
for(const[g,c,y]of[[new T.CylinderGeometry(.3,.38,.18,8),0x1f4d36,.19],[new T.CylinderGeometry(.1,.13,1,8),0x1f4d36,.75],[new T.CylinderGeometry(.16,.16,.1,8),0xd9b878,1.2],[new T.OctahedronGeometry(.2),0xf1cf7a,1.45]])deret(g,c,8,i=>o.position.set(T8[i][0],y,T8[i][1]));
const mata_=[];T8.forEach(([x0,z0],i)=>{const[x1,z1]=T8[(i+1)%8],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.17),arah=-Math.atan2(z1-z0,x1-x0);
for(let k=0;k<n;k++){const t=(k+.5)/n,turun=.42*4*t*(1-t),miring=Math.atan2(-.42*4*(1-2*t),Math.hypot(x1-x0,z1-z0));mata_.push([x0+(x1-x0)*t,1.15-turun,z0+(z1-z0)*t,arah,miring,k%2])}});
deret(new T.TorusGeometry(.085,.028,5,8),0xc9a55c,mata_.length,(i)=>{const[x,y,z,a,m,g]=mata_[i];o.position.set(x,y,z);o.rotation.order='YZX';o.rotation.set(g*Math.PI/2,a,m);o.scale.set(1.35,1,1)})}
const titik=[];for(let i=0;i<70;i++){const a=i*2.4,r=1.2+(i%9)*.3;titik.push(Math.cos(a)*r,1.2+(i*.37)%7.5,Math.sin(a)*r)}
const tg0=new T.BufferGeometry();tg0.setAttribute('position',new T.Float32BufferAttribute(titik,3));const bintang=new T.Points(tg0,new T.PointsMaterial({color:0xffe08a,size:.14}));P.add(bintang);
const kilau=t=>{if(!P.parent?.parent)return;requestAnimationFrame(kilau);const p=window.CEK?.posisi();if(p&&Math.hypot(p.x-PX,p.z-PZ)<60)bintang.rotation.y=t/4000};requestAnimationFrame(kilau);
// papan informasi
const k=document.createElement('canvas');k.width=k.height=1024;const q=k.getContext('2d'),tex=new T.CanvasTexture(k);
window.DENAH(q,1024,()=>tex.needsUpdate=true);const peta=new T.MeshBasicMaterial({map:tex});
for(const u of[-1.9,1.9])B(.24,4.4,.24,0x6b4a2e,98+u,2.2,65);B(3.6,3.6,.14,0x6b4a2e,98,2.6,65);
for(const s of[1,-1]){const m=new T.Mesh(new T.PlaneGeometry(3.4,3.4),peta);m.position.set(98,2.6,65+s*.08);m.rotation.y=s>0?0:Math.PI;G.add(m);const a=B(4.3,.12,.6,0xb5573f,98,4.55,65+s*.24);a.rotation.x=s*.4}
// tong sampah pilah: badan bulat, tutup kubah, corong, label
const sil=(r0,r1,h,c,x,y,z)=>{const m=new T.Mesh(new T.CylinderGeometry(r0,r1,h,12),L(c));m.position.set(x,y,z);G.add(m);return m};
for(const[x,c,d,t]of[[115,0x2f9e44,0x1e6b30,'ORGANIK'],[116.2,0xf2b705,0xb8860b,'ANORGANIK']]){sil(.43,.36,.95,c,x,.6,40);sil(.38,.4,.12,0x343a40,x,.08,40);sil(.48,.48,.1,d,x,1.11,40);sil(.18,.46,.26,c,x,1.29,40);sil(.08,.08,.08,0x343a40,x,1.46,40);
const cv=document.createElement('canvas');cv.width=256;cv.height=96;const g2=cv.getContext('2d');g2.fillStyle='#fff';g2.fillRect(0,0,256,96);g2.fillStyle='#1f2a37';g2.textAlign='center';g2.font='bold 38px sans-serif';g2.fillText(t,128,62,240);
const tm=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)});for(const s of[1,-1]){const m=new T.Mesh(new T.PlaneGeometry(.55,.22),tm);m.position.set(x,.68,40+s*.435);m.rotation.y=s>0?0:Math.PI;G.add(m)}}
// tiang dan untaian lampu di tepi alun-alun, terputus di jembatan
const tiang=[],talix=[],bohlam=[];
for(const[x0,z0,x1,z1]of[[93.5,33.5,146.5,33.5],[93.5,106.5,146.5,106.5],[93.5,33.5,93.5,106.5],[146.5,33.5,146.5,106.5]]){const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
for(const[a,b]of[[0,len/2-5],[len/2+5,len]]){const n=Math.ceil((b-a)/8),at=d=>[x0+dx*d/len,z0+dz*d/len];
for(let i=0;i<=n;i++){const d=a+(b-a)*i/n;tiang.push(at(d));if(i==n)break;let lama;for(let j=0;j<=8;j++){const[x,z]=at(d+(b-a)/n*j/8),y=3.15-Math.sin(j/8*Math.PI)*.55,p=[x,y,z];if(lama)talix.push(...lama,...p);lama=p;if(j>0&&j<8)bohlam.push([x,y-.14,z])}}}}
for(const[x,z]of tiang){B(.18,3.2,.18,0x3a3f47,x,1.6,z);B(.34,.3,.34,0xd9b878,x,3.3,z);blok(x,z,.15,.15,3.2)}
const tg=new T.BufferGeometry();tg.setAttribute('position',new T.Float32BufferAttribute(talix,3));G.add(new T.LineSegments(tg,new T.LineBasicMaterial({color:0x2b2b2b})));
const bm=S(0xffffff),lampu=new T.InstancedMesh(kubus,bm,bohlam.length);
bohlam.forEach((p,i)=>{o.position.set(...p);o.scale.setScalar(.18);o.updateMatrix();lampu.setMatrixAt(i,o.matrix)});lampu.frustumCulled=false;G.add(lampu);
let dulu;const jam=()=>{const h=new Date().getHours(),malam=h>=18||h<6;if(malam===dulu)return;dulu=malam;mata.color.setHex(malam?0x8ff6ff:0x2fb8e8);kuda.material.emissive.setHex(malam?0x55525a:0x0c0c12);
bohlam.forEach((p,i)=>lampu.setColorAt(i,C.setHex(malam?[0xffe08a,0xff8a65,0x80deea,0xb9f6ca][i%4]:0x8d8a80)));lampu.instanceColor.needsUpdate=true};jam();setInterval(jam,30000)},1100);
