// Tahap28: gabung mesh diam per zona 32 m, resolusi adaptif, pengukur performa.
// Mesh asli tidak dihapus (collider & gameplay tetap), hanya dipindah ke layer 1 agar tidak digambar.
window.PERF=(rd,sc)=>{const HP=matchMedia('(pointer:coarse)').matches,T=THREE,SEL=32,asli=new Map(),zona=new Map(),antre=new Set(),larang=new WeakSet();
const akar=new T.Group();akar.userData.bebas=1;
const tampak=o=>{for(;o;o=o.parent){if(!o.visible)return false;if(o===sc)return true}return false};
const S=new Float64Array(24);
function baca(o,lok){const e=o.matrixWorld.elements,p=o.position,q=o.quaternion,k=o.scale,g=o.geometry,c=o.material.color;
S.set([p.x,p.y,p.z,q.x,q.y,q.z,q.w,k.x,k.y,k.z,c?c.getHex():0,o.material.id,g.id,g.attributes.position.version,g.attributes.color?g.attributes.color.version:0]);
if(lok)S.fill(0,15,24);else S.set([e[0],e[1],e[2],e[5],e[6],e[10],e[12],e[13],e[14]],15);return S}
const beda=(o,d)=>{const x=baca(o,d.induk);for(let i=0;i<24;i++)if(x[i]!==d.j[i])return true;return false};
const warga=o=>{for(;o;o=o.parent)if(o.userData.orang)return true;return false};
const tokoh=o=>{for(;o;o=o.parent)if(o.userData.orang)return !o.userData.bebas;return false},simpan=new WeakMap();
const ASLI=THREE.Object3D.prototype.updateMatrix;
const layak=o=>{const m=o.material;if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||larang.has(o)||Object.prototype.hasOwnProperty.call(o,'onBeforeRender'))return false;
if(!m||!m.isMeshLambertMaterial||m.transparent||m.map||m.emissive.getHex()||m.alphaTest||o.renderOrder||!o.geometry.attributes.normal)return false;
for(let q=o;q;q=q.parent)if(q.userData.orang||q.userData.kendaraan||q===akar||q===window.PEMAIN||(window.KEND||[]).some(k=>k.g===q))return false;return tampak(o)};
const bahan=new Map(),mat=(s,f)=>bahan.get(s+f)||bahan.set(s+f,new T.MeshLambertMaterial({vertexColors:true,side:s,flatShading:f})).get(s+f);
function susun(k){const z=zona.get(k);z.hasil.forEach(m=>{m.removeFromParent();m.geometry.dispose()});z.hasil=[];
const grup=new Map();for(const o of z.isi){o.layers.set(0);if(!asli.has(o)||!(z.induk?o.visible&&o.parent===z.induk:tampak(o)))continue;o.geometry.boundingSphere||o.geometry.computeBoundingSphere();const kc=o.geometry.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()<1.2,id=o.material.side+'|'+o.material.flatShading+'|'+kc;(grup.get(id)||grup.set(id,[]).get(id)).push(o)}
for(const[id,L]of grup){if(L.length<2)continue;const D=[];for(const o of L){let d=simpan.get(o);if(!d){const P=[],N=[],C=[];
{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();const vc=o.material.vertexColors&&g.attributes.color;const M=z.induk?(o.updateMatrix(),ASLI.call(o),o.matrix):o.matrixWorld;g.applyMatrix4(M);
const p=g.attributes.position,n=g.attributes.normal,c=o.material.color,balik=M.determinant()<0,a=g.drawRange.start,b=Math.min(p.count,a+g.drawRange.count);
for(let i=a;i<b;i++){const j=balik&&(i-a)%3?i+((i-a)%3==1?1:-1):i;P.push(p.getX(j),p.getY(j),p.getZ(j));N.push(n.getX(j),n.getY(j),n.getZ(j));C.push(c.r*(vc?vc.getX(j):1),c.g*(vc?vc.getY(j):1),c.b*(vc?vc.getZ(j):1))}g.dispose();o.layers.set(1);if(!z.induk){o.updateMatrix();o.matrixAutoUpdate=false}}
d=[new Float32Array(P),new Float32Array(N),new Float32Array(C)];if(z.ulang)simpan.set(o,d)}else{o.layers.set(1);if(!z.induk)o.matrixAutoUpdate=false}D.push(d)}
const [P,N,C]=[0,1,2].map(i=>{const A=new Float32Array(D.reduce((n,d)=>n+d[i].length,0));let p=0;for(const d of D){A.set(d[i],p);p+=d[i].length}return A});
const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setAttribute('color',new T.BufferAttribute(C,3));
const m=new T.Mesh(G,mat(L[0].material.side,L[0].material.flatShading));m.matrixAutoUpdate=false;
if(z.induk)z.induk.add(m);else{m.userData.kecil=id.endsWith('true');const[zx,zz]=k.split(',');m.userData.pusat=[zx*SEL+16,zz*SEL+16];akar.add(m)}z.hasil.push(m)}z.ulang=true}
// dua potret berjarak 2 dtk: yang berubah dianggap bergerak dan tidak digabung
function mulai(){sc.updateMatrixWorld(true);const awal=new Map();sc.traverse(o=>{if(!tokoh(o)&&layak(o)&&!Array.isArray(o.material)){const induk=warga(o)?o.parent:null;awal.set(o,{induk,j:Float64Array.from(baca(o,induk))})}});
setTimeout(()=>{if(window.SCN!==sc)return;sc.add(akar);for(const[o,d]of awal){if(!layak(o)||beda(o,d))continue;const e=o.matrixWorld.elements,k=d.induk?d.induk.uuid:Math.floor(e[12]/SEL)+','+Math.floor(e[14]/SEL);
if(d.induk&&o.children.length)continue;(zona.get(k)||zona.set(k,{isi:[],hasil:[],induk:d.induk}).get(k)).isi.push(o);d.k=k;d.v=true;asli.set(o,d);antre.add(k)}
},2000)}
// penjaga: periksa 200 mesh per frame; yang berubah dikembalikan ke mesh asli
let it=null;function jaga(){for(let n=0;n<90;n++){if(!it)it=asli.entries();const r=it.next();if(r.done){it=null;return}const[o,d]=r.value,v=d.induk?o.visible&&o.parent===d.induk:tampak(o);
if(beda(o,d)){o.matrixAutoUpdate=true;larang.add(o);asli.delete(o);o.layers.set(0);antre.add(d.k)}else if(v!==d.v){d.v=v;antre.add(d.k);const t=performance.now();d.n=t-d.t<4000?d.n+1:1;d.t=t;if(d.n>=3){larang.add(o);asli.delete(o);o.layers.set(0);o.matrixAutoUpdate=true;const L=zona.get(d.k).isi,i=L.indexOf(o);if(i>=0)L.splice(i,1)}}}}
const jeda=window.JEDA_2D||(window.JEDA_2D=new Set()),jauh=new Set(),T0=new T.Vector3();let bergerak=[],hit=0;
function saring(cam){const P=window.PEMAIN,p=P?P.getWorldPosition(T0):cam.position,d=(x,z)=>Math.min(Math.hypot(x-p.x,z-p.z),Math.hypot(x-cam.position.x,z-cam.position.z));
for(const z of zona.values())for(const m of z.hasil)if(m.userData.kecil){const j=d(...m.userData.pusat)-23;if(j>75)m.visible=false;else if(j<65)m.visible=true}
// warga, kendaraan, dan benda kecil yang tidak digabung: hanya gambarnya yang dimatikan, simulasinya tetap jalan
if(hit++%60==0){bergerak=[];sc.traverse(o=>{if(o.isMesh&&!asli.has(o)&&!o.userData.label&&!o.userData.lod&&o.parent!==akar)bergerak.push(o)})}
for(const o of bergerak){if(asli.has(o)||o.userData.lod)continue;const e=o.matrixWorld.elements,g=o.geometry;g.boundingSphere||g.computeBoundingSphere();if(g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()>2.5)continue;const j=d(e[12],e[14]);
if(j>95&&o.layers.mask===1){o.layers.set(2);jauh.add(o)}else if(j<85&&jauh.has(o)){o.layers.set(0);jauh.delete(o)}}}
// pengukur
const F=[];let cpu=0,lalu=0,res=rd.getPixelRatio(),maks=res,cek=0,putar=0,berat=0,ringan=0,kunci=0,ganti=0,siap=false,mati=false,hangat=false;

const gambar=rd.render.bind(rd);rd.render=(s,c)=>{const t=performance.now();if(lalu&&t-lalu<500)F.push(t-lalu);lalu=t;if(F.length>300)F.shift();
if(!siap&&window.PADAT_N?.()){siap=true;mulai()}
if(!mati){jaga();for(const k of antre){const z=zona.get(k);if(t-(z.kapan||0)<600)continue;z.kapan=t;antre.delete(k);susun(k);break}}
if(!mati&&++putar%10==0)saring(c);
if(!hangat&&zona.size&&!antre.size){hangat=true;rd.compile(s,c)}
if(putar%120==1)for(const a of document.getAnimations())if(!rd.domElement.parentNode.contains(a.effect?.target)&&a.playState=='running'){a.pause();jeda.add(a)}
if(ganti){rd.setPixelRatio(ganti);ganti=0}window.RINGAN?.(c);const a=performance.now();gambar(s,c);cpu=cpu*.95+(performance.now()-a)*.05;
if(t-cek>2000&&F.length>30){cek=t;const U=[...F].sort((a,b)=>a-b),q=x=>U[Math.floor((U.length-1)*x)],med=q(.5);
// resolusi adaptif: turun hanya bila berat, naik lagi bila ringan
berat=med>22?berat+1:0;ringan=med<17.5?ringan+1:0;const baru=berat>=2?Math.max(Math.min(HP?1.25:1,maks),res-.25):res;if(baru!==res){berat=ringan=0;if(baru<res)kunci=t+60000;res=baru;ganti=res}}};
return{angka:()=>({cpu:+cpu.toFixed(1),draw:rd.info.render.calls,digabung:asli.size,tri:rd.info.render.triangles,antre:antre.size}),matikan:v=>{mati=v;if(v)for(const o of asli.keys())if(v){for(const o of jauh)o.layers.set(0);jauh.clear();for(const o of asli.keys())o.matrixAutoUpdate=true}akar.visible=!v;for(const o of asli.keys())o.layers.set(v?0:1);if(!v)for(const k of zona.keys())antre.add(k)}}};
