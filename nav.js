// navigasi (kompas + waypoint) dan pemulihan sesi dunia 3D. Utara = -z, timur = +x, 1 unit = 1 m.
(()=>{const baca=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},tulis=(k,v)=>{try{v?localStorage.setItem(k,JSON.stringify(v)):localStorage.removeItem(k)}catch{}};
const N=window.NAV={wp:baca('hkWP'),
tandai(x,z){N.wp={x,z};tulis('hkWP',N.wp)},hapus(){N.wp=null;tulis('hkWP',null)},
pasang(T,sc,el,pesan){const c=document.createElement('canvas');c.width=1440;c.height=104;c.id='kompas';
c.style.cssText='position:absolute;left:50%;top:4px;transform:translateX(-50%);width:min(500px,52%);height:auto;pointer-events:none;z-index:5';el.append(c);const g=c.getContext('2d');
const m=new T.Group(),bahan=new T.MeshBasicMaterial({color:0xffd43b,transparent:true,opacity:.65,fog:false});
const tiang=new T.Mesh(new T.CylinderGeometry(.18,.18,14,6),bahan);tiang.position.y=7;const ujung=new T.Mesh(new T.OctahedronGeometry(1),bahan);ujung.position.y=15;m.add(tiang,ujung);sc.add(m);
let t0=0,dulu='';const ARAH=['N','NE','E','SE','S','SW','W','NW'];
return{gambar(ms,yaw,pos,area){const w=N.wp,luar=area=='taman'&&pos.x>-180;m.visible=!!w&&luar;
if(m.visible){m.position.set(w.x,0,w.z);const d=Math.hypot(w.x-pos.x,w.z-pos.z);ujung.scale.setScalar(Math.max(.7,Math.min(4,d/40)));ujung.rotation.y=ms/600}
if(ms-t0<33)return;t0=ms;const h=((-yaw*180/Math.PI)%360+360)%360;let d=null,b=0;
if(w&&luar){d=Math.hypot(w.x-pos.x,w.z-pos.z);b=Math.atan2(w.x-pos.x,pos.z-w.z)*180/Math.PI;if(d<4){N.hapus();pesan('DESTINATION REACHED');return}}
const kunci=h.toFixed(1)+(d===null?'':Math.round(d)+','+b.toFixed(0));if(kunci==dulu)return;dulu=kunci;
g.clearRect(0,0,1440,104);g.fillStyle='#0006';g.fillRect(0,0,1440,56);g.textAlign='center';g.fillStyle='#fff';
for(let a=Math.ceil((h-90)/5)*5;a<=h+90;a+=5){const x=720+(a-h)*8,v=(a%360+360)%360;g.fillRect(x-1,0,3,v%15?8:15);if(v%15==0){g.font=v%45?'600 26px sans-serif':'900 34px sans-serif';g.fillText(v%45?v:ARAH[v/45],x,47)}}
g.fillStyle='#ffd43b';g.beginPath();g.moveTo(708,56);g.lineTo(732,56);g.lineTo(720,44);g.fill();
if(d!==null){const s=((b-h+540)%360)-180,x=720+Math.max(-88,Math.min(88,s))*8;g.beginPath();g.moveTo(x,74);g.lineTo(x-12,56);g.lineTo(x+12,56);g.fill();
g.font='900 28px sans-serif';g.lineWidth=5;g.strokeStyle='#000';const t=d<1000?Math.round(d)+' m':(d/1000).toFixed(1)+' km',tx=Math.max(55,Math.min(1385,x));g.strokeText(t,tx,101);g.fillText(t,tx,101)}}}}};
// sesi: disimpan berkala dan saat keluar; dipulihkan bila Android mematikan tab
const K='hkSesi';
const simpan=()=>{const m=document.getElementById('m3d');if(typeof G3!='undefined'&&G3?.ambil&&!m.hidden)tulis(K,{t:Date.now(),misi:window.MISI_AKHIR,lagu:typeof pemutar!='undefined'&&pemutar?pemutar.currentTime:0,s:G3.ambil()})};
setInterval(simpan,2000);addEventListener('pagehide',simpan);document.addEventListener('visibilitychange',()=>{if(document.hidden)simpan()});
addEventListener('click',e=>{if(e.target.closest?.('#keluar'))tulis(K,null)},true);
addEventListener('load',()=>setTimeout(()=>{const o=baca(K);if(!o||Date.now()-o.t>6*3600e3||!namaku)return;
document.getElementById('start')?.remove();document.getElementById('daftar').hidden=true;go('mini');mulai3D(o.misi);G3?.muat?.(o.s);
addEventListener('pointerup',()=>{au();musik(kini);if(typeof pemutar!='undefined'&&pemutar&&o.lagu)pemutar.currentTime=o.lagu},{once:true})},100));
})();
