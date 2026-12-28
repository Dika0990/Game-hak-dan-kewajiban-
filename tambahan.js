// Pembaruan: pengaturan, koin, nilai terbaik, avatar, Tes Kemampuan
const baca_=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},tulis_=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
// ---------- pengaturan (satu sistem untuk beranda dan 3D) ----------
{const st=baca_('hkSet',{});terang=Math.min(1.25,Math.max(.6,+st.t||1));vol=Math.min(1,Math.max(0,st.v==null?1:+st.v||0))}
const geserT=$('slT'),geserV=$('slV');
atur=function(){s.style.filter=$('m3d').style.filter='';geserT.value=Math.round(terang*100);geserV.value=Math.round(vol*100);$('lt').textContent='☀️ Kecerahan: '+geserT.value+'%';$('lv').textContent=vol?'🔊 Suara: ON':'🔇 Suara: OFF';if(mg)mg.keluar.gain.setTargetAtTime(vol*1.5,ac.currentTime,.015);const v=document.querySelector('video');v.volume=vol;v.muted=mute||!vol;tulis_('hkSet',{t:terang,v:vol})};
// geser dengan jari: tetap tepat saat layar diputar 90°
for(const g of [geserT,geserV]){const set=e=>{const r=g.getBoundingClientRect(),p=tegak?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width,pj=g.offsetWidth,j=Math.min(.45,g.offsetHeight/2/pj),q=Math.min(1,Math.max(0,(p-j/2)/(1-j)));g.value=Math.round(+g.min+q*(g.max-g.min));g.oninput()};
g.onpointerdown=e=>{e.preventDefault();try{g.setPointerCapture(e.pointerId)}catch{}g.dataset.tekan=1;set(e)};g.onpointermove=e=>{if(g.dataset.tekan)set(e)};g.onpointerup=g.onpointercancel=g.onlostpointercapture=()=>{delete g.dataset.tekan};g.addEventListener('touchstart',e=>e.preventDefault(),{passive:false})}
geserT.oninput=()=>{terang=geserT.value/100;atur()};geserV.oninput=()=>{vol=geserV.value/100;atur()};
function bukaSet(dari3D){const p=$('panel');(dari3D?document.body:s).append(p);p.classList.toggle('di3d',!!dari3D);$('tutup').textContent=dari3D?'▶️ Lanjutkan':'⬅️ Kembali';$('waktu').hidden=$('lw').hidden=!!dari3D;$('keluar3d').hidden=!dari3D;$('keluar3d').onclick=()=>{p.hidden=true;document.querySelector('#m3d #keluar').click()};p.hidden=false;atur()}
$('set').onclick=()=>{raih('atur');sfx('klik');bukaSet(false)};
atur();
// ---------- koin & nilai terbaik (menetap) ----------
let rekor=baca_('hkR',{});
koin=Math.max(0,parseInt(baca_('hkK',0))||0);
function simpanKoin(){tulis_('hkK',koin)}
function catat(id,n,ekstra={}){const r=rekor[id]||{kali:0};r.kali++;if(r.n==null||n>r.n)Object.assign(r,{n,tgl:new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})},ekstra);rekor[id]=r;tulis_('hkR',rekor)}
// nilai lama dipindahkan sekali
for(const k in skor)if(!rekor[k])catat(k,skor[k]);
const selesai0=selesai;selesai=function(el,key,ulang){catat(key,skor[key]);selesai0(el,key,ulang);el.querySelector('p').textContent+=' · Nilai terbaik '+rekor[key].n};
const NAMA=[['g','Permainan Memilah'],['kMudah','Kuis Mudah'],['kSedang','Kuis Sedang'],['kSulit','Kuis Sulit'],['tes','Tes Kemampuan']];
hasil=function(){const ada_=NAMA.filter(([k])=>rekor[k]),t=rekor.tes;$('h').innerHTML=`<p><b>Selesai ${ada_.length} dari ${NAMA.length} kegiatan</b> · Rata-rata nilai terbaik ${ada_.length?Math.round(ada_.reduce((a,[k])=>a+rekor[k].n,0)/ada_.length):0} · 🪙 ${koin}</p>
<div class="petak rapor">${NAMA.map(([k,n])=>{const r=rekor[k];return`<p class="${r?'sudah':''}"><b>${n}</b><br>${r?`Nilai ${r.n} ${'⭐'.repeat(r.n>=85?3:r.n>=70?2:1)}<br><small>✅ Selesai · ${r.tgl}</small>`:'<small>Belum dikerjakan</small>'}</p>`}).join('')}</div>${t?`<p><b>Rincian Tes Kemampuan (nilai terbaik)</b><br>${t.tgl} · Benar ${t.benar} · Salah ${t.salah} · Dikerjakan ${t.kali} kali<br>Hadiah: ${HADIAH.filter(h=>t.hadiah?.[h[0]]).map(h=>h[2]).join(', ')||'-'}</p>`:''}`};
// ---------- Tes Kemampuan ----------
// [jenis, soal, pilihan, kunci]  p=pilihan ganda, b=benar/salah, m=pilih semua, u=urutkan
const p_=(q,o)=>['p',q,o,0],b_=(q,k)=>['b',q,['Benar','Salah'],k?0:1],m_=(q,benar,salah)=>['m',q,[...benar,...salah],benar.length],u_=(q,l)=>['u',q,l,0];
const BANK=[
p_('Dina ingin menonton TV, tetapi PR-nya belum selesai. Keputusan terbaik adalah …',['Menyelesaikan PR, lalu menonton','Menonton sampai mengantuk','Meminta kakak mengerjakan PR','Menonton sambil mengabaikan PR']),
p_('Kelas selalu kotor walaupun ada jadwal piket. Cara terbaik mengatasinya adalah …',['Semua petugas piket menjalankan tugas sesuai jadwal','Hanya ketua kelas yang menyapu','Menunggu petugas sekolah','Menghapus jadwal piket']),
p_('Roni bermain bola sejak siang dan lupa membantu ibu. Apa yang terjadi?',['Roni mengambil haknya tetapi melupakan kewajibannya','Roni menjalankan kewajibannya','Ibu kehilangan kewajiban','Hak dan kewajiban Roni seimbang']),
p_('Sari berhak mendapat ketenangan saat belajar. Kewajiban teman sekelasnya adalah …',['Tidak membuat gaduh','Mengerjakan tugas Sari','Keluar dari kelas','Meminjamkan semua bukunya']),
p_('Di perosotan hanya boleh satu anak meluncur. Lima anak ingin bermain. Sebaiknya …',['Antre bergiliran agar semua mendapat hak bermain','Yang paling besar bermain terus','Meluncur bersamaan','Tidak ada yang boleh bermain']),
p_('Adik sakit dan butuh istirahat, tetapi kamu ingin memutar musik keras. Sebaiknya …',['Mengecilkan suara atau menundanya','Memutar lebih keras','Menyuruh adik pindah','Membangunkan adik']),
p_('Buku perpustakaan yang kamu pinjam robek sedikit. Sikap bertanggung jawab adalah …',['Melapor kepada petugas dengan jujur','Menyembunyikannya di rak','Menyalahkan teman','Tidak mengembalikannya']),
p_('Mengapa membuang sampah pada tempatnya termasuk kewajiban?',['Agar semua orang bisa menikmati lingkungan bersih','Agar tong sampah cepat penuh','Karena hanya disuruh guru','Supaya mendapat uang jajan']),
p_('Saat diskusi, pendapatmu berbeda dengan teman. Sikap yang tepat adalah …',['Mendengarkan lalu menyampaikan pendapat dengan sopan','Memotong pembicaraannya','Diam dan marah','Memaksa teman setuju']),
p_('Tanaman di halaman sekolah layu pada musim panas. Tindakan yang paling tepat adalah …',['Membuat jadwal menyiram bersama','Membiarkannya','Mencabut semua tanaman','Menunggu hujan saja']),
p_('Ayah memberi uang saku. Contoh tanggung jawabmu atas uang itu adalah …',['Menggunakannya dengan hemat','Menghabiskannya sekaligus','Meminta lagi setiap jam','Membuang kembaliannya']),
p_('Budi datang terlambat lalu ketinggalan penjelasan guru. Agar haknya mendapat pelajaran terpenuhi, Budi perlu …',['Bangun dan berangkat lebih awal','Meminta pelajaran diulang setiap hari','Tidur di kelas','Tidak masuk sekolah']),
p_('Di rumah, Lala mendapat kamar yang nyaman. Kewajiban yang paling sesuai adalah …',['Menjaga kebersihan dan kerapian kamar','Mengunci kamar dari orang tua','Mencoret dinding','Menumpuk pakaian kotor']),
p_('Dua temanmu berebut ayunan. Penyelesaian yang adil adalah …',['Bergantian dengan waktu yang disepakati','Diberikan kepada yang menangis','Ayunan dirusak','Yang datang terakhir bermain dulu']),
p_('Jika semua anak hanya menuntut hak tanpa melakukan kewajiban, maka …',['Hak orang lain bisa terganggu','Semua tugas selesai sendiri','Lingkungan makin tertib','Tidak ada yang berubah']),
b_('Anak boleh menunda semua kewajiban selama sedang menikmati haknya.',false),b_('Guru dan murid sama-sama memiliki hak dan kewajiban.',true),b_('Mendengarkan teman berbicara membantu teman mendapatkan haknya.',true),b_('Hak bermain berarti boleh bermain kapan saja, termasuk saat pelajaran.',false),b_('Menjaga fasilitas taman hanya kewajiban petugas kebersihan.',false),
m_('Pilih SEMUA yang merupakan hak anak.',['Mendapat pendidikan','Mendapat makanan bergizi'],['Menyapu kelas','Menaati tata tertib']),
m_('Pilih SEMUA kewajiban murid di sekolah.',['Datang tepat waktu','Melaksanakan piket'],['Mendapat pelajaran','Meminjam buku']),
m_('Taman sedang ramai. Pilih SEMUA sikap yang menjaga hak orang lain.',['Antre saat bermain','Membuang sampah di tong','Berbagi tempat duduk'],['Memonopoli ayunan']),
m_('Pilih SEMUA kewajiban yang bisa kamu lakukan di rumah.',['Merapikan tempat tidur','Membantu menata meja'],['Disayangi keluarga','Dirawat saat sakit']),
m_('Temanmu jatuh. Pilih SEMUA tindakan yang tepat.',['Menolongnya berdiri','Memberi tahu guru'],['Menertawakannya','Pergi diam-diam']),
u_('Urutkan kegiatan agar hak dan kewajiban seimbang.',['Pulang sekolah dan makan','Mengerjakan PR','Merapikan buku','Bermain']),
u_('Urutkan cara piket kelas yang baik.',['Melihat jadwal piket','Menyiapkan sapu','Menyapu lantai','Membuang sampah ke tong']),
u_('Urutkan sikap saat ingin menyampaikan pendapat.',['Menyimak teman','Mengangkat tangan','Menunggu dipersilakan','Berbicara dengan sopan']),
u_('Urutkan setelah selesai bermain di rumah.',['Berhenti bermain','Mengumpulkan mainan','Menyimpan mainan di kotak','Mencuci tangan']),
u_('Urutkan saat meminjam buku perpustakaan.',['Memilih buku','Mencatat pinjaman','Membaca dengan hati-hati','Mengembalikan tepat waktu'])];
const HADIAH=[['tes1',0,'Peserta Ujian',20],['tes70',70,'Nilai Baik',30],['tes85',85,'Nilai Sangat Baik',50],['tes100',100,'Nilai Sempurna',100]];
AC.push(['tes1','🎒','Peserta Ujian','Selesaikan Tes Kemampuan. Hadiah 20 koin.'],['tes70','🎯','Nilai Baik','Nilai tes 70 atau lebih. Hadiah 30 koin.'],['tes85','🏆','Nilai Sangat Baik','Nilai tes 85 atau lebih. Hadiah 50 koin, avatar Raja dan Ratu.'],['tes100','🎓','Nilai Sempurna','Nilai tes 100. Hadiah 100 koin dan 3 avatar langka.']);
const pulihkan=()=>{for(const id in rekor.tes?.hadiah||{})punya[id]=1};pulihkan();
let sesi=null;
L.tes=L.kuis;
function halTes(){const t=rekor.tes;sesi=null;$('ts').innerHTML=`<div class="judul">${ik('🎓')}Tes Kemampuan</div><p>15 soal acak dari ${BANK.length} soal: pilihan ganda, benar/salah, pilih semua, dan mengurutkan.<br>Hadiah koin tiap tingkat hanya diberikan satu kali.</p>${t?`<p>Nilai terbaikmu: <b>${t.n}</b></p>`:''}<div class="opsi"><button id="mulaiTes">📝 Mulai Tes</button></div>`;$('mulaiTes').onclick=mulaiTes}
function mulaiTes(){const lalu=baca_('hkT',[]),ambil_=(j,n)=>{const a=acak(BANK.map((x,i)=>i).filter(i=>BANK[i][0]==j));return a.sort((x,y)=>lalu.includes(x)-lalu.includes(y)).slice(0,n)};
const id=acak([...ambil_('p',8),...ambil_('b',2),...ambil_('m',2),...ambil_('u',3)]);tulis_('hkT',id);sfx('lanjut');
sesi={i:0,benar:0,soal:id.map(i=>{const[j,q,o,k]=BANK[i];const urutan=acak(o.map((_,n)=>n));return{j,q,o,k,urutan}})};soalTes()}
function soalTes(){const{i,soal}=sesi,x=soal[i],el=$('ts'),pilih=[];
el.innerHTML=`<p>Soal ${i+1} dari ${soal.length} · ${{p:'Pilihan ganda',b:'Benar atau salah',m:'Pilih semua jawaban yang tepat',u:'Ketuk sesuai urutan'}[x.j]}</p><b></b><div class="jawab"></div><div class="nav"><button id="ulangi">↩️ Ulangi pilihan</button><button id="kirim" disabled>Jawab ➡️</button></div>`;el.querySelector('b').textContent=x.q;const w=el.querySelector('.jawab');
const gambar=()=>{[...w.children].forEach(b=>{const n=+b.dataset.n,p=pilih.indexOf(n);b.classList.toggle('dipilih',p>=0);b.querySelector('i').textContent=x.j=='u'&&p>=0?p+1:''});$('kirim').disabled=x.j=='u'?pilih.length<x.o.length:!pilih.length};
x.urutan.forEach(n=>{const b=document.createElement('button');b.dataset.n=n;b.innerHTML='<i></i><span></span>';b.querySelector('span').textContent=x.o[n];b.onclick=()=>{sfx('klik');const p=pilih.indexOf(n);if(p>=0)pilih.splice(p,1);else{if(x.j=='p'||x.j=='b')pilih.length=0;pilih.push(n)}gambar()};w.append(b)});
$('ulangi').onclick=()=>{pilih.length=0;gambar()};
$('kirim').onclick=()=>{const ok=x.j=='u'?pilih.every((n,p)=>n==p):x.j=='m'?pilih.length==x.k&&pilih.every(n=>n<x.k):pilih[0]==x.k;if(ok)sesi.benar++;sfx('lanjut');if(++sesi.i<sesi.soal.length)soalTes();else akhirTes()}}
function akhirTes(){const total=sesi.soal.length,benar=sesi.benar,n=Math.round(benar/total*100),baru=[];sesi=null;
catat('tes',n,{benar,salah:total-benar});const t=rekor.tes;t.hadiah??={};
for(const[id,min,nama,hadiah]of HADIAH)if(n>=min&&!t.hadiah[id]){t.hadiah[id]=1;koin+=hadiah;baru.push(`${nama} (+${hadiah} koin)`);raih(id)}
tulis_('hkR',rekor);simpanKoin();pulihkan();
$('ts').innerHTML=`<div class="judul">${ik(n>=70?'🏆':'📚')}Nilai ${n}</div><p>Benar <b>${benar}</b> · Salah <b>${total-benar}</b> · Nilai terbaik <b>${t.n}</b></p><p>${baru.length?'🎁 Hadiah baru: '+baru.join(', '):'Tidak ada hadiah baru kali ini.'}</p><p>${n>=85?'Luar biasa!':n>=70?'Bagus, pertahankan!':'Ayo pelajari lagi materinya, lalu coba lagi.'}</p><div class="opsi"><button id="lagiTes">🔁 Ulangi tes</button><button onclick="go('hasil')">📊 Hasil Belajar</button></div>`;$('lagiTes').onclick=mulaiTes}
const go0=go;go=function(p){go0(p);if(p=='tes')halTes()};
{const b=document.createElement('button');b.innerHTML=ic('<rect x="55" y="8" width="90" height="108" rx="10" fill="#fff"/><path d="M72 36l8 8 14-16M72 70l8 8 14-16M106 40h24M106 74h24M72 98h58" fill="none" stroke="#1c7ed6" stroke-width="7"/>')+'<span>TES KEMAMPUAN</span>';b.onclick=()=>{sfx('klik');go('tes')};$('menu').insertBefore(b,$('menu').children[5])}
// ---------- avatar: tiap avatar berbeda + karakter berperan ----------
AV.forEach((a,i)=>{a[2]=i%8;a[4]=(i%8+3*Math.floor(i/8))%10});
[['Badut'],['Ninja'],['Dokter'],['Perawat'],['Mekanik'],['Koki'],['Polisi'],['Pemadam'],['Petani'],['Astronaut','nonton'],['Putri','baca'],['Pangeran','sampah'],['Raja','tes85'],['Ratu','tes85'],['Profesor','tes100'],['Ksatria','tes100'],['Peri','tes100']].forEach(([nama,kunci],i)=>AV.push([i%4,i%3,[0,1,3,4,5,7][i%6],(i*5)%6,0,i%6,kunci,nama.toLowerCase()]));
const muka0=muka;
const K_='stroke="#23345c" stroke-width="4"',mahkota_=(h,c='#ffd43b')=>`<path d="M-48-105l-4-${h} 28 22 24-${h-8} 24 ${h-8} 28-22-4 ${h}z" fill="${c}" ${K_}/>`,baju_=c=>`<path d="M-62 65q4-55 62-55t62 55z" fill="${c}"/>`,jubah_=c=>`<path d="M-95 65q10-60 55-58l-8 58zM95 65q-10-60-55-58l8 58z" fill="${c}" ${K_}/>`,topi_=(c,y=-112)=>`<path d="M-66 ${y+12}q4-50 66-50t66 50z" fill="${c}" ${K_}/>`;
const PERAN={badut:`<circle cy="-32" r="14" fill="#e03131"/><g fill="#e03131"><circle cx="-70" cy="-88" r="24"/></g><circle cx="70" cy="-88" r="24" fill="#228be6"/><circle cy="-132" r="28" fill="#40c057"/><path d="M0 28l-38-18v38zM0 28l38-18v38z" fill="#ffd43b" ${K_}/>`,
ninja:`${baju_('#23345c')}<path d="M-68-34h136v30q-68 42-136 0z" fill="#23345c"/><path d="M-68-88h136v20H-68zM60-84l40-20-6 34z" fill="#e03131"/>`,
dokter:`${baju_('#fff')}<path d="M-30 14q0 40 30 40t30-40" fill="none" ${K_}/><circle cy="54" r="10" fill="#868e96"/><circle cy="-100" r="17" fill="#ced4da" ${K_}/>`,
perawat:`${baju_('#96f2d7')}<path d="M-44-100l8-38h72l8 38z" fill="#fff" ${K_}/><path d="M-6-132h12v10h10v12H6v10H-6v-10h-10v-12h10z" fill="#e03131"/>`,
mekanik:`${baju_('#364fc7')}<path d="M-30 25h60v25h-60z" fill="#fab005"/>${topi_('#fab005',-100)}<path d="M66 58l24-44m-8-6a14 14 0 1018 10" stroke="#868e96" stroke-width="10" fill="none"/>`,
koki:`${baju_('#fff')}<path d="M-40-98v-34a28 28 0 0118-34 26 26 0 0144 0 28 28 0 0118 34v34z" fill="#fff" ${K_}/><circle cx="-10" cy="34" r="5"/><circle cx="-10" cy="52" r="5"/>`,
polisi:`${baju_('#6b4f2a')}${topi_('#343a40',-100)}<circle cy="-128" r="12" fill="#ffd43b"/><path d="M26 26l8 14 14 2-10 10 2 14-14-7-14 7 2-14-10-10 14-2z" fill="#ffd43b"/>`,
pemadam:`${baju_('#343a40')}<path d="M-62 40h124v12H-62z" fill="#ffd43b"/>${topi_('#e03131',-98)}<path d="M-14-148h28v26h-28z" fill="#ffd43b"/>`,
petani:`${baju_('#5c940d')}<path d="M-100-92L0-168l100 76z" fill="#e9c46a" ${K_}/>`,
astronaut:`${baju_('#f1f3f5')}<circle cy="-52" r="94" fill="#a5d8ff" opacity=".25" ${K_}/><path d="M-20 34h40v22h-40z" fill="#228be6"/>`,
putri:`${baju_('#f783ac')}${mahkota_(26)}<circle cy="28" r="9" fill="#fff"/>`,pangeran:`${jubah_('#1c7ed6')}${mahkota_(22)}<path d="M-8 14h16v50H-8z" fill="#ffd43b"/>`,
raja:`${jubah_('#862e9c')}${mahkota_(48)}<path d="M-40-26q40 90 80 0-40 24-80 0z" fill="#f1f3f5" ${K_}/>`,ratu:`${jubah_('#c92a2a')}${mahkota_(56)}<path d="M-34 14q34 40 68 0" fill="none" stroke="#ffd43b" stroke-width="7"/><circle cy="36" r="8" fill="#e03131"/>`,
profesor:`${baju_('#364fc7')}<path d="M-82-112L0-148l82 36L0-80z" fill="#23345c"/><path d="M70-108v44" stroke="#ffd43b" stroke-width="6"/><path d="M0 24l7 14 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2z" fill="#ffd43b"/>`,
ksatria:`${jubah_('#c92a2a')}${baju_('#fab005')}${topi_('#ffd43b',-96)}<path d="M0-146q40-24 52 6-30-10-48 12z" fill="#e03131" ${K_}/>`,
peri:`<g fill="#d0bfff" opacity=".9" ${K_}><ellipse cx="-86" cy="6" rx="18" ry="50"/><ellipse cx="86" cy="6" rx="18" ry="50"/></g>${mahkota_(24,'#63e6be')}<path d="M62 62l26-52" stroke="#8a4b20" stroke-width="7"/><circle cx="90" cy="6" r="13" fill="#ffd43b"/>`};
muka=a=>{const p=PERAN[a[7]],i=AV.indexOf(a),corak=p?'':['',`<path d="M-40 40h80M-52 56h104" stroke="#fff" stroke-width="7"/>`,`<path d="M-24 15v50M24 15v50" stroke="#23345c" stroke-width="9"/>`,`<path d="M-20 14L0 40l20-26" fill="#fff"/>`,`<circle cx="-24" cy="44" r="7" fill="#fff"/><circle cx="22" cy="34" r="7" fill="#fff"/><circle cx="6" cy="56" r="7" fill="#fff"/>`][Math.floor(Math.max(i,0)/2)%5];return muka0(a).replace('</svg>',corak+(p||'')+'</svg>')};
galeri();

// simpan otomatis: kalau halaman dimuat ulang (mis. setelah ditelepon), identitas dan kemajuan kembali
(()=>{const K='hkAuto';
const simpanOto=()=>{try{if(namaku)localStorage.setItem(K,JSON.stringify({t:Date.now(),k:keKode(data())}))}catch{}};
setInterval(simpanOto,3000);addEventListener('pagehide',simpanOto);document.addEventListener('visibilitychange',()=>{if(document.hidden)simpanOto()});
addEventListener('load',()=>{try{const o=JSON.parse(localStorage.getItem(K));if(!o||Date.now()-o.t>6*3600e3)return;muat(o.k);if(!namaku)return;$('daftar').hidden=true;
$('start')?.addEventListener('click',()=>{$('daftar').hidden=true})}catch{}})})();

// opsi kecerahan dihapus, volume menjadi tombol ON/OFF, musik dunia 3D dipelankan
$('lt').hidden=$('slT').hidden=$('slV').hidden=true;terang=1;vol=vol?1:0;
$('lv').style.cssText='cursor:pointer;border:3px solid #23345c;border-radius:16px;padding:12px;background:#fff';
$('lv').onclick=()=>{vol=vol?0:1;atur()};
KERAS.jelajah=.08;
for(const i of['lt','slT'])$(i)?.style.setProperty('display','none','important');$('slV')?.style.setProperty('display','none','important');
const gelap=$('m3d');if(gelap)gelap.style.filter='';

// kartu papan informasi
window.PAPAN_INFO=()=>{document.getElementById('papanInfo')?.remove();const d=document.createElement('div');d.id='papanInfo';
d.style.cssText='position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;background:#10261ccc;font-family:inherit;padding:10px';
const baris=[['⬆️','Utara','Pusat kota','#1c7ed6'],['⏺️','Tengah','Taman & alun-alun','#2f9e44'],['➡️','Timur','Kanal & perahu wisata','#0c8599'],['⬇️','Selatan','Pasar & stasiun','#e8590c']];
d.innerHTML='<div style="width:min(560px,96vw);max-height:94vh;overflow:auto;background:#1f4d36;border:6px solid #d9b878;border-radius:18px;padding:12px;color:#23345c;box-shadow:0 10px 30px #0008"><div style="text-align:center;color:#fff4dc;font-size:22px;font-weight:800;margin-bottom:8px">Selamat datang di NEWDIKA</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+baris.map(([i,a,t,w])=>'<div style="background:#fff8e8;border-radius:12px;padding:8px 10px;border-left:8px solid '+w+'"><div style="font-size:13px;color:'+w+';font-weight:800">'+i+' '+a+'</div><div style="font-size:15px;font-weight:700">'+t+'</div></div>').join('')+'</div><div style="color:#fff4dc;text-align:center;font-size:13px;margin:8px 0">Menyeberanglah di zebra cross, ya!</div><button style="display:block;margin:auto;font:inherit;font-weight:800;padding:8px 28px;border:3px solid #23345c;border-radius:30px;background:#ffd43b;color:#23345c">Tutup</button></div>';
d.querySelector('button').onclick=()=>d.remove();(document.fullscreenElement||document.body).appendChild(d)};
