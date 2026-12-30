// Versi 1.2.1 — pelajaran harian: 2 sesi, 30 koin per sesi
window.PELAJARAN=(()=>{
// format: soal|benar|salah|salah
const PG=`Hak siswa di sekolah adalah|mendapat pelajaran|membolos|mengganggu teman
Kewajiban siswa di kelas adalah|mendengarkan guru|bermain sendiri|tidur
Sebelum berpendapat di kelas, sebaiknya|mengacungkan tangan|berteriak|memotong guru
Datang ke sekolah tepat waktu termasuk|kewajiban|hak|hadiah
Mendapat kasih sayang orang tua adalah|hak anak|kewajiban anak|hukuman
Membantu orang tua di rumah adalah|kewajiban|larangan|pilihan tetangga
Setelah bermain, mainan sebaiknya|dirapikan|dibiarkan|dibuang
Sampah harus dibuang ke|tempat sampah|selokan|kolong meja
Saat teman beribadah, kita harus|menjaga ketenangan|bernyanyi keras|mengejeknya
Berobat saat sakit adalah|hak anak|kesalahan|kewajiban dokter saja
Saat piket kelas, kita harus|ikut membersihkan|pulang diam-diam|menyuruh teman
Meminjam barang teman harus|minta izin|diambil saja|disembunyikan
Barang pinjaman harus|dikembalikan dengan baik|disimpan selamanya|dirusak
Di jalan raya, pejalan kaki berjalan di|trotoar|tengah jalan|jalur sepeda motor
Menyeberang yang aman lewat|zebra cross|tikungan|sela mobil berhenti
Lampu merah berarti kendaraan harus|berhenti|melaju|membunyikan klakson
Teman berbeda agama harus kita|hormati|jauhi|ejek
Saat upacara bendera, kita harus|tertib dan khidmat|mengobrol|berlari
Belajar di rumah adalah|kewajiban pelajar|hak orang lain|hukuman
Beristirahat yang cukup adalah|hak anak|pelanggaran|tugas piket
Memakai seragam sesuai aturan adalah|kewajiban|hak istimewa|permainan
Merawat tanaman sekolah dilakukan oleh|semua warga sekolah|tukang kebun saja|tamu saja
Jika berbuat salah kepada teman, kita|meminta maaf|pura-pura lupa|menyalahkannya
Jika teman jatuh, kita sebaiknya|menolongnya|menertawakannya|meninggalkannya
Hak bermain harus diimbangi dengan|tahu waktu|lupa belajar|merusak mainan
Menggunakan fasilitas sekolah harus|dijaga bersama|dicoret-coret|dibawa pulang
Saat antre, kita harus|menunggu giliran|menyerobot|mendorong
Saat ulangan, kita harus|jujur|menyontek|memberi jawaban ke teman
Air keran setelah dipakai harus|ditutup|dibiarkan mengalir|dilepas
Lampu ruangan kosong sebaiknya|dimatikan|dinyalakan terus|dipecahkan
Mendapat nama adalah|hak anak|kewajiban anak|tugas sekolah
Saat orang lain berbicara, kita|menyimak|memotong|pergi sambil berteriak
Buku perpustakaan harus|dikembalikan tepat waktu|dirobek|disimpan di rumah
Ketua kelas dipilih dengan cara|musyawarah atau pemungutan suara|memaksa|menunjuk diri sendiri
Hasil musyawarah harus|dilaksanakan bersama|diabaikan|ditentang dengan marah
Mendapat lingkungan bersih adalah|hak setiap warga|hak orang dewasa saja|hak guru saja
Contoh kewajiban terhadap tetangga|tidak membuat gaduh|menyetel musik keras|membuang sampah di halamannya
Ketika guru memberi PR, kita|mengerjakannya sendiri|menyalin milik teman|melupakannya
Teman yang diejek sebaiknya|dibela dan dilaporkan ke guru|ikut diejek|dibiarkan
Setelah memakai toilet, kita harus|menyiram dan cuci tangan|langsung pergi|mencoret dinding
Hak selalu harus seimbang dengan|kewajiban|hukuman|keinginan
Menyampaikan pendapat adalah|hak|larangan|kesalahan`.split('\n').map(x=>x.split('|'));
// format: judul|bacaan|soal|benar|salah|salah (3 soal)
const CR=`Piket Pagi|Hari Senin, Dina mendapat tugas piket. Ia datang lebih awal, menyapu kelas, lalu menghapus papan tulis. Raka yang juga piket malah bermain di halaman.|Apa yang Dina lakukan?|Melaksanakan kewajiban piket|Bermain di halaman|Membolos|Sikap Raka sebaiknya|ikut membersihkan kelas|terus bermain|pulang|Manfaat piket adalah|kelas bersih dan nyaman|kelas jadi kotor|teman jadi marah
Buku Pinjaman|Budi meminjam buku perpustakaan. Tanpa sengaja satu halamannya sobek. Ia segera memberi tahu petugas dan meminta maaf.|Sikap Budi menunjukkan|jujur dan bertanggung jawab|takut belajar|tidak peduli|Kewajiban peminjam buku|merawat buku|mencoret buku|menyimpannya terus|Jika buku selesai dibaca|dikembalikan|dibuang|dijual
Giliran Ayunan|Di taman, Sari ingin bermain ayunan. Ayunan masih dipakai Tono. Sari menunggu, dan setelah beberapa menit Tono memberikan gilirannya.|Sikap Sari adalah|sabar menunggu giliran|menyerobot|menangis keras|Tono menghargai|hak Sari untuk bermain|keinginannya sendiri saja|aturan lalu lintas|Ayunan sebaiknya dipakai|bergantian|sendirian terus|sambil didorong kasar
Suara Saat Belajar|Malam hari, Andi belajar untuk ulangan. Adiknya menyetel televisi sangat keras. Ibu meminta adik mengecilkan suaranya.|Hak Andi adalah|belajar dengan tenang|menonton paling keras|tidak belajar|Kewajiban adik|menghargai kakaknya belajar|menambah suara|merebut buku|Andi sebaiknya meminta dengan|sopan|bentakan|tendangan
Kerja Bakti|Warga kampung Lani bergotong royong membersihkan selokan. Lani membantu mengumpulkan daun kering. Setelah hujan, jalan tidak tergenang.|Kegiatan itu disebut|gotong royong|perlombaan|jual beli|Peran Lani|membantu sesuai kemampuan|hanya menonton|mengotori selokan|Hak warga yang terpenuhi|lingkungan bersih|jalan banjir|bebas membuang sampah
Pemilihan Ketua|Kelas 3 memilih ketua. Ada dua calon. Semua siswa memberi suara. Calon yang didukung Eko kalah, tetapi Eko tetap membantu ketua baru.|Setiap siswa berhak|memberikan suara|memaksa teman|mengulang terus|Sikap Eko|menerima hasil dengan baik|marah|tidak mau sekolah|Ketua baru wajib|menjalankan tugasnya|menyuruh seenaknya|libur
Di Zebra Cross|Pulang sekolah, Rani menyeberang lewat zebra cross setelah menoleh kanan dan kiri. Sebuah motor berhenti memberinya jalan.|Rani menyeberang dengan|aman dan tertib|sambil berlari sembarangan|mata tertutup|Pengendara motor menghargai|hak pejalan kaki|hak parkir|teman sekelasnya saja|Sebelum menyeberang kita|melihat kanan dan kiri|bermain ponsel|berjongkok
Teman Baru|Made baru pindah sekolah. Logat bicaranya berbeda. Beberapa anak tertawa, tetapi Nia mengajaknya duduk dan bermain bersama.|Sikap Nia|menghargai perbedaan|mengucilkan|mengejek|Made berhak|diperlakukan baik|ditertawakan|duduk sendirian terus|Anak yang tertawa sebaiknya|meminta maaf|mengulanginya|mengajak orang lain tertawa
Keran Bocor|Setelah cuci tangan, Fajar melihat keran sekolah masih menetes. Ia menutupnya rapat, tetapi tetap bocor, lalu ia melapor kepada penjaga sekolah.|Fajar peduli pada|penghematan air|lomba lari|nilai temannya|Tindakan setelah tetap bocor|melapor kepada penjaga|memukul keran|diam saja|Air bersih harus|digunakan secukupnya|dibuang|dipakai bermain terus
Tugas Kelompok|Kelompok Tia membuat poster. Tia menggambar, Bayu mewarnai, dan Sinta menulis. Poster selesai tepat waktu.|Kewajiban anggota kelompok|mengerjakan bagiannya|menunggu jadi|mengganggu|Poster selesai karena|bekerja sama|satu orang tidur|bertengkar|Setiap anggota berhak|menyampaikan ide|dilarang bicara|mengambil semua pujian
Antre di Kantin|Kantin sedang ramai. Doni ingin cepat, tetapi ia tetap berdiri di belakang antrean. Ibu kantin melayani satu per satu.|Sikap Doni|tertib|curang|kasar|Orang yang datang lebih dulu berhak|dilayani lebih dulu|diserobot|disuruh pulang|Jika ada yang menyerobot, kita|menegur dengan sopan|mendorongnya|ikut menyerobot
Waktu Bermain|Sepulang sekolah, Ayu bermain satu jam. Saat ibu memanggil, ia berhenti, mandi, lalu mengerjakan PR.|Hak yang Ayu nikmati|bermain|bekerja mencari uang|memerintah ibu|Kewajiban Ayu setelahnya|mengerjakan PR|bermain sampai malam|membantah|Ayu dapat|mengatur waktu|membuang waktu|melupakan tugas
Sakit Perut|Saat pelajaran, Rio sakit perut. Ia mengangkat tangan dan memberi tahu guru. Guru mengantarnya ke UKS untuk diperiksa.|Rio berhak mendapat|perawatan kesehatan|hukuman|tugas tambahan|Cara Rio memberi tahu|mengangkat tangan|berteriak|lari keluar|Teman sebaiknya|mendoakan dan tidak mengejek|menertawakan|mengambil bekalnya
Dompet Temuan|Citra menemukan dompet di halaman sekolah. Ia tidak membukanya untuk jajan, melainkan menyerahkannya kepada guru.|Sikap Citra|jujur|boros|sombong|Pemilik dompet berhak|menerima barangnya kembali|kehilangan uangnya|memarahi Citra|Barang temuan sebaiknya|diserahkan kepada guru|disimpan diam-diam|dibuang`.split('\n').map(x=>x.split('|'));
const baca=k=>{try{return localStorage.getItem(k)}catch{return null}},simpan=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const json=(k,d)=>{try{return JSON.parse(baca(k))||d}catch{return d}};
function status(){const n=new Date(),m=n.getHours()*60+n.getMinutes(),lama=+baca('hkPelWaktu')||0;
 if(n.getTime()<lama-120000)return{tolak:'Jam HP terdeteksi dimundurkan. Pakai waktu yang benar.'};
 simpan('hkPelWaktu',Math.max(lama,n.getTime()));
 if(m<420)return{tolak:'Kelas dibuka pukul 07.00.'};
 if(m>=720)return{tolak:'Sekolah sudah selesai. Datang lagi besok pukul 07.00.'};
 if(m>=540&&m<570)return{tolak:'Waktu istirahat. Sesi siang mulai pukul 09.30.'};
 const sesi=m<540?1:2,hari=n.getFullYear()+'-'+(n.getMonth()+1)+'-'+n.getDate(),kunci=hari+'|'+sesi;
 if(json('hkPelKlaim',[]).includes(kunci))return{tolak:sesi==1?'Pelajaran pagi sudah selesai. Sesi siang mulai 09.30.':'Pelajaran hari ini sudah selesai.'};
 const p=json('hkPel',{}),i=p.k==kunci?p.i:0;
 return{sesi,kunci,i,nomor:Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5),telat:p.k!=kunci&&m>(sesi==1?450:600)}}
function buka(el,selesai){const s=status();if(s.tolak)return s.tolak;if(el.querySelector('#pel'))return;
 const d=document.createElement('div');d.id='pel';d.style.cssText='position:absolute;inset:0;z-index:40;background:#1b2a4acc;display:flex;overflow:auto;touch-action:pan-y;padding:10px';el.append(d);
 let soal,bacaan;if(s.sesi==1)soal=[0,1,2].map(j=>PG[(s.nomor*3+j)%PG.length]);
 else{const c=CR[s.nomor%CR.length];bacaan=c.slice(0,2);soal=[0,1,2].map(j=>c.slice(2+j*4,6+j*4))}
 const kartu=h=>{d.innerHTML=`<div style="margin:auto;width:min(520px,100%);background:#fffdf3;color:#23345c;border-radius:16px;padding:12px 16px;text-align:center;font-size:15px">${h}</div>`;return d.firstChild};
 const tombol=(induk,teks,f,tunda)=>{const b=document.createElement('button');b.textContent=teks;b.style.cssText='display:block;width:100%;margin:6px 0 0;padding:7px;font-size:14px;min-height:36px';b.disabled=tunda>0;if(tunda)setTimeout(()=>b.disabled=false,tunda);b.onclick=f;induk.append(b);return b};
 const tanya=i=>{if(i>=3)return tamat();const [q,...op]=soal[i],r=(s.nomor+i)%3,urut=op.map((_,j)=>op[(j+r)%3]);
  const k=kartu(`<small>${s.sesi==1?'Sesi pagi':'Sesi siang'} · Soal ${i+1}/3</small><p style="margin:6px 0"><b>${q}</b></p>`);
  const bs=urut.map(o=>tombol(k,o,()=>{bs.forEach(b=>b.disabled=true);const benar=o==op[0];simpan('hkPel',JSON.stringify({k:s.kunci,i:i+1}));
   const h=document.createElement('p');h.textContent=benar?'✅ Benar!':'❌ Belum tepat. Jawabannya: '+op[0];k.append(h);tombol(k,'Lanjut',()=>tanya(i+1))},3000));
  tombol(k,'↩️ Keluar',()=>d.remove())};
 const tamat=()=>{const t=status();if(t.kunci!=s.kunci){kartu('Waktu sesi sudah habis.');return tombol(d.firstChild,'Tutup',()=>d.remove())}
  simpan('hkPelKlaim',JSON.stringify([...json('hkPelKlaim',[]),s.kunci].slice(-60)));selesai(30);
  tombol(kartu('<h3>🎉 Pelajaran selesai!</h3><p>Kamu mendapat +30 koin.</p>'),'Oke',()=>d.remove())};
 if(bacaan&&!s.i){const k=kartu(`<small>Sesi siang · Bacalah dengan teliti</small><h3 style="margin:6px 0">📖 ${bacaan[0]}</h3><p>${bacaan[1]}</p>`);tombol(k,'Saya sudah membaca',()=>tanya(0),8000);tombol(k,'↩️ Keluar',()=>d.remove())}else tanya(s.i)}
return{status,buka,PG,CR}})();
// Nomor versi di layar mengikuti manifest.json
document.addEventListener('DOMContentLoaded',()=>fetch('manifest.json',{cache:'no-store'}).then(r=>r.json()).then(m=>document.querySelectorAll('.versi-game').forEach(e=>e.textContent='v '+m.version)).catch(()=>{}));
