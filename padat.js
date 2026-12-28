// collider otomatis: semua benda diam setinggi badan dipetakan ke grid
(()=>{const S=.4,K=(x,z)=>Math.floor(x/S)*65536+Math.floor(z/S);let sel=null,awal=null,sc0=null;
const lantai=(x,z)=>x<-180?0:Math.max(window.LANTAI_KOTA?.(x,z)||0,window.TROTOAR?.(x,z)||0);
const daftar=sc=>{const L=[],lewat=new Set([window.PEMAIN,...(window.CEK?.uji.V||[]).map(v=>v.g),...(sc.userData.int?.userData.org||[]).map(o=>o.g)]);
const j=o=>{if(lewat.has(o)||o.userData.orang||o.userData.tembus)return;if(o.isMesh&&o.visible&&!o.isInstancedMesh)L.push(o);o.children.forEach(j)};sc.updateMatrixWorld(true);j(sc);return L};
const bangun=function*(L){const T=window.THREE,g=new Set(),v=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
L=L.filter(o=>awal.get(o)===o.matrixWorld.elements.join());let t0=performance.now();
for(const o of L){let al=false;for(let q=o;q;q=q.parent)if(q===window.SCN.userData.alam)al=true;const p=o.geometry.attributes.position,I=o.geometry.index,n=I?I.count:p.count;
for(let i=0;i+2<n;i+=3){if(performance.now()-t0>8){yield;t0=performance.now()}for(let k=0;k<3;k++)v[k].fromBufferAttribute(p,I?I.getX(i+k):i+k).applyMatrix4(o.matrixWorld);const[a,b,c]=v;
const x0=Math.min(a.x,b.x,c.x),x1=Math.max(a.x,b.x,c.x),z0=Math.min(a.z,b.z,c.z),z1=Math.max(a.z,b.z,c.z);
if(Math.min(a.y,b.y,c.y)>3.4||Math.max(a.y,b.y,c.y)<.5||z1<-70||z0>175||x0>215||(x0>-135&&x1<-135))continue;
const N=Math.min(160,Math.ceil(Math.max(a.distanceTo(b),a.distanceTo(c),b.distanceTo(c))/S)+1);
for(let u=0;u<=N;u++)for(let w=0;w<=N-u;w++){const x=a.x+(b.x-a.x)*u/N+(c.x-a.x)*w/N,z=a.z+(b.z-a.z)*u/N+(c.z-a.z)*w/N,h=a.y+(b.y-a.y)*u/N+(c.y-a.y)*w/N-lantai(x,z);if(h>.55&&h<1.6&&!(al&&x<-178))g.add(K(x,z))}}}return g};
const kena=(x,z)=>{for(const dx of[-.3,0,.3])for(const dz of[-.3,0,.3])if(sel.has(K(x+dx,z+dz)))return true;return !!window.AIR?.(x,z)};
// blokir hanya saat masuk ke benda, supaya pemain yang terlanjur di dalam tetap bisa keluar
window.PADAT=(x,z,px,pz,y)=>!!sel&&y<2&&kena(x,z)&&!kena(px,pz);window.PADAT_N=()=>sel?.size;
setInterval(()=>{const sc=window.SCN;if(!sc||!sc.userData.alam||!window.PEMAIN||sc0===sc)return;sc0=sc;sel=null;
setTimeout(()=>{awal=new Map(daftar(sc).map(o=>[o,o.matrixWorld.elements.join()]));setTimeout(()=>{const it=bangun(daftar(sc)),langkah=()=>{if(window.SCN!==sc)return;const r=it.next();r.done?sel=r.value:setTimeout(langkah,0)};langkah()},1500)},3500)},800)})();
