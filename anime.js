// loading "kamera": latar taman sesuai jam nyata, dari buram ke fokus dengan zoom keluar lalu masuk
window.animasiMasuk=(()=>{
const PROP=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','opacity','fill-opacity','stroke-opacity','display','visibility','filter','stop-color','stop-opacity','transform','transform-origin','transform-box','font-family','font-size','font-weight','text-anchor'];
function potret(){const asli=$('bg'),salin=asli.cloneNode(true),a=[asli,...asli.querySelectorAll('*')],b=[salin,...salin.querySelectorAll('*')];
a.forEach((el,i)=>{const g=getComputedStyle(el);for(const p of PROP){const v=g.getPropertyValue(p);if(v&&!(i==0&&(p=='display'||p=='visibility'))&&!(p=='transform'&&v=='none'))b[i].style.setProperty(p,v)}});
salin.querySelector('#obrol')?.remove();salin.setAttribute('xmlns','http://www.w3.org/2000/svg');salin.setAttribute('width',1280);salin.setAttribute('height',720);
const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(salin));return img.decode().then(()=>img)}
function animasiMasuk(){
const o=document.createElement('div');o.id='muatan';
o.innerHTML=`<style>#muatan{position:absolute;inset:0;z-index:60;overflow:hidden;background:#16224f;transition:opacity .5s}#muatan.usai{opacity:0}#muatan .lensa{position:absolute;inset:0;transform:scale(1.45);will-change:transform}#muatan canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#muatan .buram{will-change:opacity}
#muatan.jalan .lensa{animation:zum 3.6s cubic-bezier(.45,0,.25,1) both}#muatan.jalan .buram{animation:fokus 3.6s ease-in-out both}@keyframes zum{0%{transform:scale(1.45)}55%{transform:scale(1.02)}100%{transform:scale(1.22)}}@keyframes fokus{0%,12%{opacity:1}50%,88%{opacity:0}100%{opacity:.85}}</style><div class="lensa"><canvas width="1280" height="720"></canvas><canvas class="buram" width="480" height="270"></canvas></div>`;
document.getElementById('daftar').parentNode.append(o);musik('muat');
// pakai jam nyata walau pengaturan "Waktu taman" dipilih manual
const pilih=pilihWaktu;pilihWaktu='auto';suasana();const foto=potret();pilihWaktu=pilih;suasana();
let beres=false;const tutup=()=>{if(beres)return;beres=true;o.classList.add('usai');musik(document.querySelector('.p.on').id);setTimeout(()=>o.remove(),550)};
foto.then(img=>{const[tajam,buram]=o.querySelectorAll('canvas');tajam.getContext('2d').drawImage(img,0,0,1280,720);
const kecil=document.createElement('canvas');kecil.width=160;kecil.height=90;kecil.getContext('2d').drawImage(img,0,0,160,90);const q=buram.getContext('2d');q.filter='blur(5px)';q.drawImage(kecil,-12,-7,504,284);
requestAnimationFrame(()=>{o.classList.add('jalan');setTimeout(tutup,3600);setTimeout(()=>o.onclick=tutup,900)})}).catch(tutup)}
return animasiMasuk})();
