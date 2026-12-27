// loading dunia 3D: avatar terpilih beraksi (2 jurus + 1 tema, kombinasinya beda tiap karakter)
window.LOADING3D=(i,misi,lanjut)=>{
if(document.getElementById('masuk3d'))return;
const T=THREE,TEMA=[[0x0b1550,0x22d3ee,0x8b5cf6],[0x3b0764,0xf472b6,0xfbbf24],[0x052e2b,0x34d399,0xa3e635],[0x450a0a,0xfb923c,0xfacc15],[0x0f172a,0x60a5fa,0xf8fafc],[0x2e1065,0xc084fc,0x22d3ee],[0x431407,0xfde047,0xf43f5e],[0x042f49,0x38bdf8,0x4ade80],[0x18181b,0xef4444,0xf59e0b]];
const[bg,c1,c2]=TEMA[(i>>3)%9],hex=c=>'#'+c.toString(16).padStart(6,'0');
const o=document.createElement('div');o.id='masuk3d';
o.style.cssText=`position:absolute;inset:0;z-index:200;overflow:hidden;background:radial-gradient(circle at 50% 55%,${hex(c1)}66,${hex(bg)} 68%),${hex(bg)};transition:opacity .5s`;
o.innerHTML=`<style>#masuk3d *{position:absolute}#masuk3d .sinar{left:-50%;top:-95%;width:200%;height:300%;background:repeating-conic-gradient(${hex(c2)}22 0 5deg,transparent 0 15deg);animation:putar3d 9s linear infinite}@keyframes putar3d{to{transform:rotate(1turn)}}</style><div class="sinar"></div><canvas style="inset:0;width:100%;height:100%;object-fit:cover"></canvas><div style="left:0;right:0;bottom:9%;text-align:center;font:800 46px 'Baloo 2',sans-serif;color:#fff;text-shadow:0 4px 0 #0008"></div><div style="left:25%;width:50%;bottom:5%;height:18px;border-radius:9px;background:#fff3"><i style="inset:0;border-radius:9px;background:${hex(c2)};transform-origin:left;transform:scaleX(0)"></i></div>`;
o.querySelector('div:nth-of-type(2)').textContent=misi;const isi=o.querySelector('i');
document.getElementById('daftar').parentNode.append(o);musik('muat');
let r;try{r=new T.WebGLRenderer({canvas:o.querySelector('canvas'),alpha:true,antialias:false})}catch{o.remove();return lanjut()}r.setSize(960,540,false);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(42,16/9,.1,80);sc.add(new T.HemisphereLight(0xffffff,0x445577,.9));const d=new T.DirectionalLight(0xffffff,.6);d.position.set(3,5,6);sc.add(d);
const poros=new T.Group(),badan=new T.Group(),g=new T.Group();sc.add(poros);poros.add(badan);badan.add(g);AVATAR3D(null,g,i,T.Group);g.position.y=-1.3;
const terang=(c,op=1)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
const cincin=[0,1,2].map(n=>{const m=new T.Mesh(new T.TorusGeometry(2+n*.5,.04,8,n==1?6:48),terang(n==1?c2:c1,.8));m.position.z=-1.5-n;sc.add(m);return m});
const lantai=new T.Mesh(new T.RingGeometry(.7,1.2,40),terang(c2));lantai.rotation.x=-Math.PI/2;sc.add(lantai);
const kotak=new T.BoxGeometry(.06,.06,1),bahan=[terang(c1),terang(c2)],bintang=[...Array(70)].map((_,n)=>{const m=new T.Mesh(kotak,bahan[n%2]),a=n*2.4,j=2.5+n%9*.6;m.position.set(Math.cos(a)*j,Math.sin(a)*j,-n%30);sc.add(m);return m});
// tiap jurus: t=0..1; a,b=lengan kiri kanan, k,l=kaki
const S=Math.sin,P=Math.PI,TAU=P*2,[a,b]=g.tangan,[k,l]=g.kaki;
const JURUS=[
t=>{poros.position.y+=S(t*P)*1.5;poros.rotation.x=-t*TAU;a.rotation.x=b.rotation.x=-2.6*S(t*P);k.rotation.x=l.rotation.x=-1.6*S(t*P)},
t=>{poros.rotation.y=t*TAU*3;a.rotation.z=-1.55;b.rotation.z=1.55;poros.position.y+=S(t*P)*.8},
t=>{const s=S(t*P);poros.rotation.y=t*TAU;l.rotation.x=-1.9*s;poros.rotation.z=.35*s;a.rotation.x=-1*s;b.rotation.x=1*s},
t=>{const s=S(t*P*6);a.rotation.x=-1.6*Math.max(0,s)-.3;b.rotation.x=-1.6*Math.max(0,-s)-.3;poros.rotation.y=s*.35;k.rotation.x=.4;l.rotation.x=-.4},
t=>{const s=S(t*P);poros.position.y+=s*1.3;poros.rotation.x=s*.9;b.rotation.x=-3*s;a.rotation.x=.4*s;k.rotation.x=.3*s},
t=>{const s=S(t*P);poros.rotation.z=s*P;poros.rotation.y=t*TAU*2;poros.position.y+=s*.5;a.rotation.z=-2.6*s;b.rotation.z=2.6*s;k.rotation.z=-.7*s;l.rotation.z=.7*s},
t=>{const s=S(t*P*8);poros.position.x=S(t*TAU)*1.6;poros.rotation.y=Math.cos(t*TAU)*1.3;badan.rotation.x=.45;k.rotation.x=s*1.1;l.rotation.x=-s*1.1;a.rotation.x=b.rotation.x=1.4},
t=>{const naik=t<.65?S(t/.65*P/2)*1.8:1.8*Math.max(0,1-(t-.65)/.12);poros.position.y+=naik;a.rotation.x=b.rotation.x=t<.65?-3:-.6;poros.rotation.y=t<.65?t*TAU/.65:0;if(t>.77){lantai.scale.setScalar(1+(t-.77)*14);badan.scale.y=.85+(t-.77)*.65}}];
const urut=[JURUS[i%8],JURUS[(i%8+1+(i>>3)%7)%8]],LAMA=4200;let t0,jadi=false;
const akhiri=()=>{if(jadi)return;jadi=true;isi.style.transform='scaleX(1)';sc.traverse(x=>{x.geometry?.dispose();x.material?.dispose?.()});try{r.dispose();r.forceContextLoss()}catch(e){console.warn(e.message)}o.querySelector('canvas').remove();
const bangun=sisa=>{try{lanjut();o.style.opacity=0;setTimeout(()=>o.remove(),500);musik('mini')}catch(err){console.error(err);const el=document.getElementById('m3d');el.hidden=true;el.innerHTML='';document.getElementById('bg').style.display='';
if(sisa)return setTimeout(()=>bangun(sisa-1),700);o.innerHTML='<button style="position:absolute;left:25%;top:40%;width:50%;font-size:44px">Dunia 3D gagal dibuka. Ketuk untuk kembali</button>';o.onclick=()=>o.remove()}};setTimeout(()=>bangun(2),300)};
const gerak=ms=>{if(jadi)return;t0??=ms;const w=(ms-t0)/LAMA;if(w>=1)return akhiri();
[poros,badan,a,b,k,l].forEach(x=>x.rotation.set(0,0,0));poros.position.set(0,0,0);badan.scale.set(1,1,1);lantai.scale.setScalar(1+.12*S(ms/150));
// masuk, jurus 1, jurus 2, pose pamungkas
if(w<.12){const u=w/.12;poros.position.y=(1-u*u)*4;poros.rotation.y=(1-u)*TAU}else if(w<.48)urut[0]((w-.12)/.36);else if(w<.84)urut[1]((w-.48)/.36);else{const u=Math.min(1,(w-.84)/.08);b.rotation.x=-2.9*u;a.rotation.z=-.8*u;poros.rotation.y=-.35*u;k.rotation.z=-.15*u;l.rotation.z=.15*u}
lantai.position.y=-1.35;const zum=w>.84?(w-.84)*9:0;cam.position.set(S(w*TAU)*1.6,.7,7.2-Math.min(1.4,zum));cam.lookAt(0,.15,0);
cincin.forEach((m,n)=>{m.rotation.z=ms/(n==1?-500:900);m.scale.setScalar(1+.06*S(ms/200+n*2))});
bintang.forEach((m,n)=>{m.position.z=((ms*.02+n*7.3)%36)-30});
isi.style.transform=`scaleX(${w})`;r.render(sc,cam);requestAnimationFrame(gerak)};
requestAnimationFrame(gerak)};
