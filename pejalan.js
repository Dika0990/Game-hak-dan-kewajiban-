// Pejalan kaki: utamakan trotoar, menyeberang hanya di zebra cross, pusat kota bergiliran.
(()=>{
const KUOTA=7,JEDA=20,X0=-64,Z0=-2,W=248,H=164;
const R=[[-56,56,68,76],[-56,56,136,144],[48,56,76,136],[-56,-48,76,136],[-4,4,76,136],[26.4,32.8,1.3,68],[32.8,47.7,1.3,7.7],[56,76,68,76],[76,164,16,24],[76,164,116,124],[76,84,24,116],[156,164,24,116]];
const TK=[[-52,72,1,1],[-52,140,1,-1],[52,140,-1,-1],[80,20,1,1],[160,20,-1,1],[80,120,1,-1],[160,120,-1,-1],[29.6,4.5,1,1,3.2,6]].map(([x,z,sx,sz,w=4,c=7])=>({ox:x+sx*c,oz:z+sz*c,r0:c-w,r1:c+w,k:[Math.min(x-sx*w,x+sx*c),Math.max(x-sx*w,x+sx*c),Math.min(z-sz*w,z+sz*c),Math.max(z-sz*w,z+sz*c)]}));
const ZC=[[80,66,'x',4],[80,78,'x',4],[74,72,'z',4],[46,72,'z',4],[58,72,'z',4],[52,78,'x',4],[-6,72,'z',4],[6,72,'z',4],[0,78,'x',4],[-6,140,'z',4],[6,140,'z',4],[0,134,'x',4],[24.4,72,'z',4],[34.8,72,'z',4],[29.6,66,'x',3.2],[29.6,23,'x',3.2],[120,20,'z',4],[120,120,'z',4],[160,70,'x',4]];
const aspal=(x,z)=>{for(const t of TK){const k=t.k;if(x>k[0]&&x<k[1]&&z>k[2]&&z<k[3]){const d=Math.hypot(x-t.ox,z-t.oz);return d>t.r0&&d<t.r1}}return R.some(r=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3])};
const zebra=(x,z)=>ZC.some(([p,q,s,h])=>Math.abs(x-p)<=(s=='x'?h+.5:1.3)&&Math.abs(z-q)<=(s=='x'?1.3:h+.5));
const biaya=new Float32Array(W*H).fill(-1); // -1 belum dihitung, 0 terlarang
const nilai=i=>{if(biaya[i]<0){const x=X0+i%W,z=Z0+(i/W|0);biaya[i]=window.PADAT?.(x,z,-999,-999,0)?0:aspal(x,z)?(zebra(x,z)?2:0):window.TROTOAR(x,z)?1:8}return biaya[i]};
const sel=(x,z)=>{const i=Math.round(x-X0),j=Math.round(z-Z0);return i<0||j<0||i>=W||j>=H?-1:j*W+i};
const dekatSel=(x,z)=>{for(let r=0;r<12;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const i=sel(x+a,z+b);if(i>=0&&nilai(i)==1)return i}return -1};
function rute(a,b){const g=new Map([[a,0]]),dari=new Map(),h=i=>Math.hypot(i%W-b%W,(i/W|0)-(b/W|0)),q=[[h(a),a]],tutup=new Set();
const masuk=e=>{let i=q.push(e)-1;while(i){const p=i-1>>1;if(q[p][0]<=e[0])break;q[i]=q[p];i=p}q[i]=e};
const ambil=()=>{const top=q[0],e=q.pop();if(q.length){let i=0;for(;;){let c=2*i+1;if(c>=q.length)break;if(c+1<q.length&&q[c+1][0]<q[c][0])c++;if(q[c][0]>=e[0])break;q[i]=q[c];i=c}q[i]=e}return top[1]};
while(q.length){const n=ambil();if(n==b){const P=[];for(let i=b;i!=a;i=dari.get(i))P.push([X0+i%W,Z0+(i/W|0)]);return P.reverse()}
if(tutup.has(n))continue;tutup.add(n);const x=n%W,z=n/W|0;
for(let dx=-1;dx<2;dx++)for(let dz=-1;dz<2;dz++){const u=x+dx,v=z+dz;if(!(dx||dz)||u<0||v<0||u>=W||v>=H)continue;const m=v*W+u,c=nilai(m);if(!c||(dx&&dz&&(!nilai(n+dx)||!nilai(n+dz*W))))continue;
const t=g.get(n)+c*(dx&&dz?1.414:1);if(!(t>=g.get(m))){g.set(m,t);dari.set(m,n);masuk([t+h(m),m])}}}return null}
const PUSAT=[84,156,24,116],diPusat=(x,z)=>x>PUSAT[0]&&x<PUSAT[1]&&z>PUSAT[2]&&z<PUSAT[3];
const acakPusat=()=>{const u=Math.random();return Math.random()<.5?[u<.5?85.5:154.5,28+Math.random()*84]:[88+Math.random()*64,u<.5?25.5:114.5]};
const S=new Map(),antre=[];let waktu=0,giliran=JEDA,siap=false,mobil=[],lalu=[],ruteTerakhir=0;
// Batasi pencarian jalur yang mahal agar NPC tidak monopolize frame CPU.
const JEDA_RUTE=120;
const daftar=()=>[...(window.CEK?.uji.PJ||[]).map(o=>o.g),...(window.WARGA_TIMUR||[]).map(w=>w.g),...(window.CEK?.jalanan||[]).filter(g=>g.main==null)];
const pergi=(s,x,z)=>{s.tuju=[x,z];s.p=null;s.minta=true;antre.push(s)};
const kaki=(g,a)=>{const k=g.kaki||g.children[0]?.kaki;k?.forEach((q,j)=>q.rotation.x=j?-a:a)};
function sinkron(){const L=daftar();for(const g of S.keys())if(!L.includes(g))S.delete(g);
for(const g of L)if(!S.has(g)){const p=g.position,i=dekatSel(p.x,p.z);if(i<0)continue;p.x=X0+i%W;p.z=Z0+(i/W|0);
const asal=[p.x,p.z];S.set(g,{g,asal:diPusat(...asal)?[-40+Math.random()*80,66.5]:asal,ke:diPusat(...asal),p:null,diam:Math.random()*5,tunggu:0})}
if(!siap){siap=true;let n=0;for(const s of S.values())if(s.ke&&++n>KUOTA){s.ke=false;const i=dekatSel(...s.asal);if(i>=0)s.g.position.set(X0+i%W,0,Z0+(i/W|0))}}}
function atur(){const A=[...S.values()],dalam=A.filter(s=>s.ke),luar=A.filter(s=>!s.ke),acak=L=>L[Math.random()*L.length|0];
const s=dalam.length<KUOTA?acak(luar):acak(dalam);if(!s)return;s.ke=!s.ke;s.diam=0;pergi(s,...(s.ke?acakPusat():s.asal))}
window.PEJALAN={
urus:g=>S.has(g),
// dipakai mobil distrik timur: ada pejalan di depannya?
depan:(x,z,dx,dz)=>{for(const g of S.keys()){const u=g.position.x-x,v=g.position.z-z,f=u*dx+v*dz;if(f>0&&f<7&&Math.abs(u*dz-v*dx)<2&&aspal(g.position.x,g.position.z))return true}return false},
tick(dt,pemain){if(!window.PADAT_N?.())return false;waktu+=dt;
if((this.c=(this.c||0)-dt)<0){this.c=1;sinkron();const V=(window.CEK?.uji.V||[]).filter(v=>v.m=='jalan').map(v=>v.g.position);mobil=V.filter((p,i)=>!lalu[i]||Math.hypot(p.x-lalu[i][0],p.z-lalu[i][1])>.5);lalu=V.map(p=>[p.x,p.z])}
if((giliran-=dt)<0){giliran=JEDA;atur()}
const m=performance.now()-ruteTerakhir>=JEDA_RUTE?antre.shift():null;
if(m&&S.get(m.g)===m){ruteTerakhir=performance.now();const a=dekatSel(m.g.position.x,m.g.position.z),b=dekatSel(...m.tuju);m.p=a>=0&&b>=0?rute(a,b):null;m.minta=false;if(!m.p)m.diam=8}
for(const s of S.values()){const g=s.g,p=g.position;
if(!s.p?.length){kaki(g,0);if(!s.minta&&(s.diam-=dt)<0){s.diam=3+Math.random()*6;const[x,z]=s.ke?acakPusat():[s.asal[0]+Math.random()*16-8,s.asal[1]+Math.random()*16-8];pergi(s,x,z)}continue}
if(g.sapa&&Math.hypot(p.x-pemain.x,p.z-pemain.z)<5)continue;
const[x,z]=s.p[0],dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);
if(!aspal(p.x,p.z)&&aspal(x,z)&&s.tunggu<15&&mobil.some(q=>Math.hypot(q.x-x,q.z-z)<10)){s.tunggu+=dt;kaki(g,0);continue}
const l=1.7*dt;if(d<=l){p.x=x;p.z=z;s.p.shift();s.tunggu=0}else{p.x+=dx/d*l;p.z+=dz/d*l;g.rotation.y=Math.atan2(dx,dz)}
p.y=Math.max(.05,window.TROTOAR(p.x,p.z),window.LANTAI_KOTA?.(p.x,p.z)||0);kaki(g,Math.sin(waktu*8)*.55)}
return true}};
})();
