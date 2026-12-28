// Tahap31: kendaraan dilebur jadi 1-2 mesh, LOD jarak untuk kendaraan & NPC (hanya tampilan, simulasi tetap).
(()=>{const daftar=new Set(),V=new Map();let warga=[],n=0,badan,kaca;
const lama=window.KENDARAAN;
window.KENDARAAN=(jenis,g,...s)=>{const r=lama(jenis,g,...s);g.userData.kendaraan=1;daftar.add(g);setTimeout(lebur,0);return r};
const bahan=()=>{const T=THREE;badan=badan||new T.MeshLambertMaterial({vertexColors:true});kaca=kaca||new T.MeshLambertMaterial({color:0x9fd4ee,transparent:true,opacity:.32,depthWrite:false})};
function isi(D,geo,M,c,pakaiVC,potong){const g=geo.index?geo.toNonIndexed():geo.clone();g.applyMatrix4(M);const p=g.attributes.position,N=g.attributes.normal,vc=pakaiVC&&g.attributes.color,balik=M.determinant()<0;
for(let i=0;i+2<p.count;i+=3){
// sisi bawah yang rendah tidak pernah terlihat kamera: dibuang
if(potong&&N.getY(i)<-.95&&p.getY(i)<1.2)continue;
for(const k of balik?[i,i+2,i+1]:[i,i+1,i+2]){D.P.push(p.getX(k),p.getY(k),p.getZ(k));D.N.push(N.getX(k),N.getY(k),N.getZ(k));D.C.push(c.r*(vc?vc.getX(k):1),c.g*(vc?vc.getY(k):1),c.b*(vc?vc.getZ(k):1))}}g.dispose()}
function jadi(D,mat,induk){if(!D.P.length)return null;const T=THREE,G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(D.P,3));G.setAttribute('normal',new T.Float32BufferAttribute(D.N,3));G.setAttribute('color',new T.Float32BufferAttribute(D.C,3));const m=new T.Mesh(G,mat);m.userData.lod=1;induk.add(m);return m}
const kosong=()=>({P:[],N:[],C:[]});
function susuri(o,M,f){for(const a of o.children){if(!a.visible)continue;a.updateMatrix();const A=M.clone().multiply(a.matrix);if(a.isMesh)f(a,A);susuri(a,A,f)}}
function lebur(){const T=THREE;bahan();for(const g of daftar){daftar.delete(g);const dekat=kosong(),jauhD=kosong(),bening=kosong(),buang=[],teks=[];
susuri(g,new T.Matrix4(),(o,M)=>{const m=o.material;if(Array.isArray(m)||!m.isMeshLambertMaterial||m.map||m.emissive.getHex()){o.userData.lod=1;teks.push(o);return}
buang.push(o);if(m.transparent){isi(bening,o.geometry,M,m.color,false);return}
isi(dekat,o.geometry,M,m.color,m.vertexColors,true);
if(!m.vertexColors){const G=o.geometry;G.boundingBox||G.computeBoundingBox();const s=G.boundingBox.getSize(new T.Vector3()),t=G.boundingBox.getCenter(new T.Vector3());if(s.length()>.6){const k=new T.BoxGeometry(s.x,s.y,s.z).translate(t.x,t.y,t.z);isi(jauhD,k,M,m.color,false,true);k.dispose()}}});
for(const o of buang)o.removeFromParent();
const v={dekat:jadi(dekat,badan,g),jauh:jadi(jauhD,badan,g),kaca:jadi(bening,kaca,g),teks,jauhkah:false};if(v.jauh)v.jauh.visible=false;V.set(g,v)}}
// NPC jauh: seluruh badan digambar sebagai satu mesh balok sederhana
function ringkas(o){const T=THREE,D=kosong(),bagian=[];susuri(o,new T.Matrix4(),(m,M)=>{const L=m.geometry.userData.kotak;if(!L||m.userData.imp)return;bagian.push(m);
for(const q of L){if(Math.max(q.w,q.h,q.d)<.14)continue;const k=new T.BoxGeometry(q.w,q.h,q.d),A=new T.Matrix4().makeRotationFromEuler(new T.Euler(q.rotation.x,0,q.rotation.z)).setPosition(q.x,q.y,q.z);isi(D,k,M.clone().multiply(A),new T.Color(q.col),false);k.dispose()}});
bahan();const imp=bagian.length>1?jadi(D,badan,o):null;if(imp){imp.userData.imp=1;imp.visible=false;for(const m of bagian)m.userData.lod=1}return{imp,bagian,jauhkah:false}}
const info=new WeakMap(),pos=()=>new THREE.Vector3();let t0,pc;
window.RINGAN=cam=>{const sc=window.SCN;if(!sc)return;n++;t0=t0||pos();pc=pc||pos();cam.getWorldPosition(pc);
if(n%180==1){warga=[];sc.traverse(o=>{if(o.userData.orang&&o!==window.PEMAIN)warga.push(o)})}
if(n%6)return;
for(const[g,v]of V){if(!g.parent){V.delete(g);continue}g.getWorldPosition(t0);const d=Math.hypot(t0.x-pc.x,t0.z-pc.z),j=v.jauhkah?d>65:d>72;if(j!==v.jauhkah&&v.jauh){v.jauhkah=j;v.dekat.visible=!j;v.jauh.visible=j;if(v.kaca)v.kaca.visible=!j;for(const o of v.teks)o.visible=!j}}
// paling banyak 2 NPC disiapkan tiap giliran agar tidak tersendat
let baru=0;for(const o of warga){if(!o.visible||o===window.PEMAIN)continue;o.getWorldPosition(t0);const d=Math.hypot(t0.x-pc.x,t0.z-pc.z);let w=info.get(o);
if(!w){if(d<46||baru>=2)continue;baru++;info.set(o,w=ringkas(o))}if(!w.imp)continue;const j=w.jauhkah?d>45:d>50;w.jauhkah=j;w.imp.visible=j;for(const m of w.bagian)m.layers.set(j?2:0)}}})();

// HP: keramaian dikurangi, ayunan kaki hanya untuk yang dekat
window.HEMAT=matchMedia('(pointer:coarse)').matches;
window.DEKAT=p=>{const q=window.PEMAIN;return !window.HEMAT||!q||Math.hypot(p.x-q.position.x,p.z-q.position.z)<22};
