// Petugas + kendaraan dinas. Hanya NPC petugas yang menjalankan kendaraan.
window.PETUGAS=({T,root,halang})=>{
const mat=new T.MeshLambertMaterial({vertexColors:true}),N=0x1f2a44,B1=0x3f6fa8,M=0xd8342c,W=0xf2f4f6,K=0xf6d32d,H=0x222428,S=0xb8bec6,KU=0xf0bd93,KC=0x35536e;
const buat=L=>{const P=[],Nn=[],C=[],c=new T.Color();for(const[w,h,d,col,x,y,z,j]of L){let g=j&&(typeof j!='number'||j==1)?new T.CylinderGeometry(w,w,h,10):new T.BoxGeometry(w,h,d);if(j=='r')g.rotateZ(Math.PI/2);else if(typeof j=='number'&&j!=1)g.rotateX(j);g=g.toNonIndexed();g.translate(x,y,z);c.set(col);const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i+=3){P.push(p[i],p[i+1],p[i+2]);Nn.push(n[i],n[i+1],n[i+2]);C.push(c.r,c.g,c.b)}}const G=new T.BufferGeometry();[['position',P],['normal',Nn],['color',C]].forEach(([k,a])=>G.setAttribute(k,new T.Float32BufferAttribute(a,3)));return new T.Mesh(G,mat)};
const tulis=(g,t,fg,w,x,y,z,ry,rx=0)=>{const k=document.createElement('canvas');k.width=256;k.height=64;const q=k.getContext('2d');q.fillStyle=fg;q.font='900 44px sans-serif';q.textAlign='center';q.fillText(t,128,48,250);const m=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true}));m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');g.add(m)};
const pasang=(o,x,z,r,tanda)=>{const g=new T.Group();g.userData={bebas:1,tembus:1,[tanda]:1};g.add(o);g.position.set(x,.1,z);g.rotation.y=r;root.add(g);return g};
const orang=d=>{const b=d?M:B1,c=d?M:N,L=[];for(const s of[-1,1]){L.push([.22,.62,.26,c,s*.15,.5,0],[.26,.22,.38,H,s*.15,.11,.05],[.16,.62,.22,b,s*.39,1.14,0],[.15,.16,.18,d?H:KU,s*.39,.75,0],[.09,.11,.03,0x4a2c1d,s*.13,1.82,.3],[.14,.03,.03,H,s*.13,1.92,.3]);if(d)L.push([.23,.07,.27,K,s*.15,.34,0],[.17,.07,.23,K,s*.39,.92,0])}
L.push([.6,.68,.36,b,0,1.15,0],[.62,.11,.38,H,0,.84,0],[.14,.09,.02,S,0,.84,.2],[.6,.56,.56,KU,0,1.77,0],[.2,.03,.03,0xa8553f,0,1.62,.29],[.64,.16,.2,H,0,1.93,-.22]);
if(d)L.push([.62,.07,.38,K,0,1.06,0],[.43,.26,0,M,0,2.16,0,1],[.5,.05,0,M,0,2.04,0,1],[.16,.16,.04,W,0,2.17,.43],[.1,.5,.03,H,-.18,1.22,.19],[.1,.5,.03,H,.18,1.22,.19]);
else L.push([.68,.2,.64,N,0,2.14,0],[.64,.07,.62,H,0,2.02,0],[.5,.05,.2,H,0,2.02,.38],[.13,.13,.03,K,0,2.15,.33],[.11,.13,.02,K,.16,1.3,.19],[.18,.15,.02,0x35608f,-.15,1.28,.19]);
const g=buat(L);g.scale.setScalar(.98);return g};
const roda=(L,x,z,r,t)=>L.push([r,t,0,H,x,r,z,'r'],[r*.55,t+.03,0,S,x,r,z,'r']);
const mobil=()=>{const BR=0x274a82,L=[];for(const x of[-1.02,1.02])for(const z of[-1.4,1.4])roda(L,x,z,.45,.32);
L.push([2.1,.65,4.4,BR,0,.8,0],[2.12,.5,1.1,W,0,.85,-.35],[1.9,.62,2,KC,0,1.43,-.3],[1.96,.12,1.9,W,0,1.78,-.35],[.1,.62,.12,W,-.95,1.43,-.3],[.1,.62,.12,W,.95,1.43,-.3],[.75,.18,.35,0x1c7ed6,-.4,1.93,-.3],[.75,.18,.35,M,.4,1.93,-.3],[2.14,.2,.25,H,0,.6,2.22],[1.2,.3,.12,H,0,.75,2.3],[2.14,.2,.25,H,0,.6,-2.22]);
for(const x of[-.75,.75])L.push([.42,.2,.05,0xfff3bf,x,.95,2.21],[.42,.2,.05,M,x,.95,-2.21]);for(const x of[-.45,-.15,.15,.45])L.push([.13,.02,.55,K,x,1.135,1.75]);
const g=new T.Group();g.add(buat(L));for(const s of[-1,1])tulis(g,'POLISI','#fff',1.9,s*1.07,.88,.55,s*Math.PI/2);tulis(g,'POLISI','#fff',1.7,0,1.14,1.05,0,-Math.PI/2);return g};
const motor=()=>{const g=new T.Group(),L=[],BR=0x1f4fa8;
const bahan=c=>new T.MeshLambertMaterial({color:c,flatShading:true});
for(const z of[-.95,1.05]){for(const[m,c]of[[new T.TorusGeometry(.39,.15,8,18),H],[new T.TorusGeometry(.22,.045,6,14),S]]){const q=new T.Mesh(m,bahan(c));q.rotation.y=Math.PI/2;q.position.set(0,.54,z);g.add(q)}L.push([.09,.36,0,S,0,.54,z,'r']);for(const a of[0,1.05,2.1])L.push([.05,.42,.05,S,0,.54,z,a]);}
for(const x of[-.17,.17]){L.push([.08,1.05,.09,S,x,.98,.88,-.38],[.1,.1,.95,0x3a3f4a,x,.55,-.55],[.12,.12,1.1,S,x*1.7,.42,-.55]);}
L.push([.46,.42,.7,0x3a3f4a,0,.62,.02],[.56,.22,.4,S,0,.58,.05],[.5,.34,.75,BR,0,1.02,.2,.12],[.54,.1,.6,W,0,1.2,.2,.12],[.42,.14,.85,H,0,1.02,-.5],[.46,.26,.6,W,0,.88,-.92,.2],
[.66,.55,.34,W,0,1.12,.8,-.3],[.68,.14,.36,BR,0,.98,.86,-.3],[.3,.18,.06,0xfff3bf,0,1.18,1.01,-.3],[.3,.12,.7,W,0,1.02,1.08],[.24,.08,.5,BR,0,1.09,1.08],
[1.05,.07,.07,H,0,1.45,.55],[.44,.04,.04,H,0,.45,.3],[.16,.1,.05,M,0,.96,-1.25]);
for(const s of[-1,1])L.push([.14,.14,.14,H,s*.55,1.45,.55],[.16,.1,.05,H,s*.5,1.64,.62],[.28,.44,.62,W,s*.4,.92,-.92],[.3,.09,.64,BR,s*.4,.82,-.92],[.1,.14,.1,s<0?M:0x1c7ed6,s*.37,1.14,.96],[.06,.3,.34,BR,s*.34,.95,.62,-.3]);
L.push([.5,.34,.44,W,0,1.36,-1.12],[.05,.55,.05,H,0,1.72,-1.3],[.17,.18,0,0x1c7ed6,0,2.07,-1.3,1]);
g.add(buat(L));const kaca=new T.Mesh(new T.BoxGeometry(.52,.5,.04),new T.MeshLambertMaterial({color:0xbfe6ff,transparent:true,opacity:.6}));kaca.position.set(0,1.64,.72);kaca.rotation.x=-.4;g.add(kaca);
for(const x of[-1,1]){tulis(g,'POLISI','#1d3f7a',.6,x*.548,1.02,-.92,x*Math.PI/2);tulis(g,'POLISI','#1d3f7a',.5,x*.34,1.2,.8,x*Math.PI/2)}g.scale.setScalar(.74);return g};
const ambulans=()=>{const g=new T.Group(),d=new T.Group();window.KENDARAAN('ambulans',g,2.4,1.8,4.4,0);d.scale.setScalar(window.AVATAR3D(null,d,37,T.Group)*.6);d.position.set(.45,.55,1.25);d.kaki.forEach(q=>q.rotation.x=-1.4);g.add(d);return g};
const damkar=()=>{const L=[];for(const x of[-1.25,1.25])for(const z of[-2.4,-1.2,2.4])roda(L,x,z,.62,.4);
L.push([2.5,.3,7.2,H,0,.75,0],[2.7,2,4.6,M,0,1.95,-1.3],[2.72,.16,4.6,W,0,1.45,-1.3],[2.7,2.2,2,M,0,2.05,2.55],[2.72,.16,2,W,0,1.45,2.55],[2.45,.8,.06,KC,0,2.55,3.56],[2.75,.7,1.1,KC,0,2.55,2.8],[2.8,.35,.3,W,0,.9,3.65],[1.6,.4,.08,H,0,1.45,3.56],[.8,.22,.4,M,-.5,3.28,2.8],[.8,.22,.4,W,.3,3.28,2.8],[.45,1.3,0,0xa82e24,0,3.3,.3,'r']);
for(const x of[-1.37,1.37])for(const z of[-2.6,-.1])L.push([.04,1.4,1.1,S,x,2.1,z]);for(const x of[-.55,.55])L.push([.09,.09,4.4,S,x,3.2,-1.4]);for(let z=-3.4;z<.7;z+=.45)L.push([1.1,.06,.08,S,0,3.2,z]);for(const x of[-.85,.85])L.push([.4,.25,.05,0xfff3bf,x,1.2,3.57],[.4,.25,.05,0xff6b6b,x,1.2,-3.62]);
const g=new T.Group();g.add(buat(L));tulis(g,'DAMKAR','#fff',1.8,0,1.9,3.58,0);for(const s of[-1,1])tulis(g,'PEMADAM KEBAKARAN','#fff',2.8,s*1.4,2.6,-1.35,s*Math.PI/2);return g};
// warga Balai Kota: kebaya dan batik (motif digambar di canvas)
const motif=(dasar,garis,u,v)=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');q.fillStyle=dasar;q.fillRect(0,0,64,64);q.strokeStyle=q.fillStyle=garis;q.lineWidth=5;q.beginPath();q.moveTo(32,0);q.lineTo(64,32);q.lineTo(32,64);q.lineTo(0,32);q.closePath();q.stroke();for(const[x,y]of[[32,32],[0,0],[64,0],[0,64],[64,64]])for(let a=0;a<4;a++){q.beginPath();q.ellipse(x+Math.cos(a*1.57)*8,y+Math.sin(a*1.57)*8,7,3.5,a*1.57,0,7);q.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v);return new T.MeshLambertMaterial({map:t})};
const warga=(wanita,x,z)=>{const g=new T.Group(),polos=c=>new T.MeshLambertMaterial({color:c,flatShading:true});
const P=(geo,m,px,py,pz,rz=0,rx=0)=>{const q=new T.Mesh(geo,m);q.position.set(px,py,pz);q.rotation.set(rx,0,rz);g.add(q);return q};
const K=(w,h,d)=>new T.BoxGeometry(w,h,d),C=(a,b,h,n=10)=>new T.CylinderGeometry(a,b,h,n),O=r=>new T.IcosahedronGeometry(r,1);
const kulit=polos(KU),rambut=polos(0x1c1a1d),merah=polos(0xb04440),renda=polos(0xd9807a),emas=polos(0xc9962f),batik=motif('#6b3d1c','#d29a3a',wanita?5:3,3);
if(wanita){P(C(.27,.22,.95,12),batik,0,.62,0);P(K(.07,.92,.03),emas,.05,.62,.25);for(const s of[-1,1])P(K(.15,.11,.3),polos(0x8a5326),s*.11,.07,.06);
P(C(.25,.32,.34),merah,0,1.2,0);P(C(.29,.25,.34),merah,0,1.48,0);P(C(.27,.27,.12),polos(0x8f2f33),0,1.24,0);P(K(.1,.62,.05),polos(0x8f2f33),.2,.92,.27,.08);
for(const s of[-1,1]){P(K(.05,.56,.02),renda,s*.09,1.36,.29,s*.14);P(C(.09,.08,.4,8),merah,s*.34,1.42,0,s*.2);P(C(.075,.065,.34,8),merah,s*.25,1.15,.14,-s*.75,-.5);P(K(.15,.08,.15),renda,s*.14,1.06,.24)}
P(K(.2,.13,.14),kulit,0,1.04,.3)}
else{for(const s of[-1,1]){P(K(.2,.9,.22),polos(0x25211f),s*.13,.55,0);P(K(.22,.14,.36),polos(0x1b1718),s*.14,.08,.05);P(C(.1,.085,.66,8),batik,s*.39,1.34,0,s*.12);P(O(.09),kulit,s*.43,.95,0);P(K(.17,.05,.16),emas,s*.11,1.7,.13,s*.45)}
P(K(.6,.76,.36),batik,0,1.33,0);P(K(.06,.74,.02),emas,0,1.32,.19)}
P(C(.09,.1,.14,8),kulit,0,1.75,0);P(O(.3),kulit,0,2.04,0);
P(new T.SphereGeometry(.325,10,6,0,Math.PI*2,0,1.25),rambut,0,2.07,-.02,0,-.35);
for(const s of[-1,1]){P(K(.07,.09,.03),polos(0x3a2116),s*.11,2.05,.29);P(K(.13,.028,.03),rambut,s*.11,2.14,.285);P(O(.065),kulit,s*.3,2.02,0)}
P(K(.13,.04,.03),polos(wanita?0xc94f55:0xffffff),0,1.91,.275);
if(wanita){P(O(.2),rambut,0,1.94,-.3);for(const y of[2.08,2.0])P(C(.018,.018,.26,6),emas,-.3,y,-.22,1.1);for(const s of[-1,1])P(O(.04),polos(0xfff4dc),s*.33,1.97,.05)}
else P(K(.4,.13,.3),rambut,.03,2.34,.04,-.08);
g.userData={bebas:1,orang:1,tembus:1};g.position.set(x,.16,z);g.rotation.y=-Math.PI/2;root.add(g);halang.push(new T.Box3(new T.Vector3(x-.35,0,z-.35),new T.Vector3(x+.35,2.4,z+.35)))};
warga(1,175,66);warga(0,175,73.5);
// armada: [model, x, z, setengah panjang, setengah lebar]
const V=[[mobil,176,21,2.3,1.1],[motor,176,43,1.1,.4],[damkar,177,102,3.7,1.4],[damkar,177,114,3.7,1.4],[ambulans,177,126,2.3,1.1]].map(([f,x,z,p,l])=>{const box=new T.Box3(new T.Vector3(x-p,0,z-l),new T.Vector3(x+p,3,z+l));halang.push(box);return{g:pasang(f(),x,z,-Math.PI/2,'kendaraan'),x,z,box,asli:box.clone(),jalan:null}});
// pengendara motor (pose duduk, tangan di setang)
{const L=[];for(const s of[-1,1])L.push([.22,.24,.62,N,s*.2,1.2,-.3],[.2,.62,.22,N,s*.34,.9,.06,-.35],[.24,.18,.38,H,s*.36,.56,.2],[.15,.16,.72,B1,s*.4,1.62,.16,.38],[.16,.14,.16,KU,s*.45,1.47,.52]);
L.push([.56,.72,.34,B1,0,1.62,-.42,.22],[.58,.1,.36,H,0,1.3,-.48],[.48,.46,.46,KU,0,2.2,-.28],[.58,.3,.58,W,0,2.46,-.3],[.6,.08,.6,N,0,2.32,-.3],[.4,.1,.04,H,0,2.24,-.04]);
V[1].sopir=buat(L);V[1].sopir.visible=false;V[1].g.children[0].add(V[1].sopir)}
const O=[['Pak Polisi Andi',0,173,24,0,'Saya bertugas menjaga ketertiban. Hakmu merasa aman, kewajibanmu menaati aturan.'],['Pak Polisi Budi',0,173,40,1,'Pakai helm dan menyeberang di zebra cross, ya!'],['Petugas Damkar Cakra',1,172,102,2,'Kami memadamkan api dan menolong warga. Jangan bermain korek api!'],['Petugas Damkar Dimas',1,172,114,3,'Pastikan jalan mobil damkar tidak terhalang.']].map(([nama,d,x,z,v,teks])=>({nama,d,v:V[v],teks,g:pasang(orang(d),x,z,-Math.PI/2,'orang')}));
let ui,tombol,kotak,dekat,lalu=0;
const el=(t,css,p)=>{const e=document.createElement(t);e.style.cssText=css;p.append(e);return e};
const gaya='pointer-events:auto;font:800 18px Nunito,sans-serif;border:3px solid #e8d3a0;border-radius:14px;background:#2f5d3a;color:#fff;padding:10px 16px;margin:4px';
const aksi=(t,f)=>{const b=el('button',gaya,kotak);b.textContent=t;b.onclick=()=>{kotak.style.display='none';f?.()}};
const mulai=o=>{const v=o.v;if(v.jalan)return;v.petugas=o;o.g.visible=false;v.box.makeEmpty();if(v.sopir)v.sopir.visible=true;const lx=v.z<70?161:159,G=v.z<70?[[171,v.z],[171,32],[166,32]]:[[166,v.z]],z0=G.at(-1)[1];
const atas=[[52,72],[52,140],[0,140],[0,72],[-52,72],[-52,140],[0,140],[0,72],[52,72]];
v.jalan=[...G,[lx,z0],[lx,120],[80,120],[80,72],...atas,[80,72],[80,20],[lx,20],[lx,z0],...[...G].reverse(),[v.x,v.z]]};
const bicara=o=>{kotak.textContent='';kotak.style.display='block';el('b','display:block',kotak).textContent=o.nama;el('p','margin:8px 0',kotak).textContent=o.v.jalan?'Saya sedang bertugas.':o.teks;
if(!o.v.jalan)aksi(o.d?'🚒 Berangkat tugas':'🚓 Mulai patroli',()=>mulai(o));aksi('Tutup')};
const putar=t=>{requestAnimationFrame(putar);const dt=Math.min(.05,(t-lalu)/1000||0);lalu=t;const P=window.PEMAIN,k=document.getElementById('kompas');if(!P||!k)return;
if(ui?.parentNode!==k.parentNode){ui?.remove();ui=el('div','position:absolute;inset:0;pointer-events:none;z-index:20',k.parentNode);ui.onpointerdown=e=>e.stopPropagation();tombol=el('button',gaya+';position:absolute;left:50%;bottom:18%;transform:translateX(-50%);display:none',ui);kotak=el('div','display:none;pointer-events:auto;position:absolute;left:50%;top:22%;transform:translateX(-50%);width:min(440px,70%);background:#fff8e8;color:#23345c;border-radius:18px;padding:14px;text-align:center;font:700 17px Nunito,sans-serif',ui);tombol.onclick=()=>bicara(dekat)}
const p=P.position;dekat=O.find(o=>o.g.visible&&Math.hypot(o.g.position.x-p.x,o.g.position.z-p.z)<3);tombol.style.display=dekat?'block':'none';if(dekat)tombol.textContent='💬 Bicara: '+dekat.nama;
O.forEach((o,i)=>{if(o.v.jalan)return;o.v.tunggu??=4+i*12;if(!(dekat===o)&&(o.v.tunggu-=dt)<=0){o.v.tunggu=30+i*5;mulai(o)}});
{const a=V[4];if(!a.jalan&&(a.tunggu=(a.tunggu??20)-dt)<=0){a.tunggu=45;mulai({v:a,g:{}})}}
for(const v of V){if(!v.jalan)continue;const[x,z]=v.jalan[0],q=v.g.position,dx=x-q.x,dz=z-q.z,d=Math.hypot(dx,dz),l=(v.jalan.length>1?9:4)*dt;
const u=p.x-q.x,w=p.z-q.z,f=d?(u*dx+w*dz)/d:0;if(f>0&&f<7&&Math.abs(u*dz-w*dx)/(d||1)<2)continue; // beri jalan pada pemain
if(d<=l){q.x=x;q.z=z;v.jalan.shift();if(!v.jalan.length){v.jalan=null;v.g.rotation.y=-Math.PI/2;v.petugas.g.visible=true;if(v.sopir)v.sopir.visible=false;v.box.copy(v.asli)}}else{q.x+=dx/d*l;q.z+=dz/d*l;v.g.rotation.y=Math.atan2(dx,dz)}}};
requestAnimationFrame(putar);
};
