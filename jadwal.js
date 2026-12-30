// jadwal.js: satu sumber jadwal sekolah (jam HP, Senin–Sabtu)
window.JADWAL=(()=>{
const kini=()=>window.JADWAL_UJI?new Date(window.JADWAL_UJI):new Date();
const menit=()=>{const d=kini();return d.getHours()*60+d.getMinutes()};
const fase=()=>{const m=menit();if(!kini().getDay()||m<360||m>=840)return'tutup';return m<420?'berangkat':m<540?'belajar':m<570?'istirahat':m<720?'belajar':m<780?'pulang':'rapat'};
const buka=()=>fase()!='tutup';
const NAMA={berangkat:'Jam berangkat',belajar:'Jam pelajaran',istirahat:'Jam istirahat',pulang:'Jam pulang',rapat:'Guru di ruang guru',tutup:'Sekolah tutup'};
const sapa=masuk=>{const f=fase(),m=menit();
if(!kini().getDay())return'Hari Minggu sekolah libur, Nak.';
if(f=='tutup')return m<360?'Sekolah belum buka. Datang jam 06.00, ya.':m<900?'Guru sudah pulang. Pintu sekolah dikunci.':'Sudah sore, Nak. Ayo pulang.';
if(!masuk)return f=='pulang'||f=='rapat'?'Hati-hati di jalan, ya, Nak.':'Mau ke mana, Nak? Jangan lupa kembali.';
return{berangkat:'Selamat pagi! Ayo masuk, Nak.',belajar:'Pelajaran sudah dimulai. Cepat ke kelas!',istirahat:'Sedang istirahat. Jajan yang bersih, ya.',pulang:'Sekolah sudah selesai. Bus ada di halte.',rapat:'Murid sudah pulang. Guru masih di ruang guru.'}[f]};
const DALAM=/^(sekolah|lorong|guru|wc|kelas\d)$/;
const halaman=(T,G,B,tulisan)=>{
for(const x of[39,45])B(.15,.02,14,0xffffff,x,.09,-15);for(const z of[-22,-8])B(6,.02,.15,0xffffff,42,.09,z);
// kantin, wastafel, parkir sepeda
for(const x of[55.5,60.5])for(const z of[-33.5,-30.5])B(.2,2.6,.2,0x6b4226,x,1.3,z,true);B(6,.25,4,0xe8590c,58,2.7,-32);B(5,1,.8,0xc98d52,58,.5,-31,true);for(let i=0;i<5;i++)B(.4,.35,.4,[0xffd43b,0xff6b6b,0x51cf66][i%3],56+i,1.2,-31);
B(.7,.9,3,0xdfe6ee,66,.45,-20,true);for(const z of[-21,-20,-19]){B(.12,.5,.12,0x8d949c,66.2,1.15,z);B(.45,.06,.4,0x74c0fc,65.9,.92,z)}
for(let x=20;x<=25;x+=1.2){B(.1,.55,1.3,0x3a3f47,x,.4,-3);for(const z of[-3.6,-2.4])B(.12,.6,.6,0x17181c,x,.35,z);B(.4,.08,.08,0xe03131,x,.8,-2.5)}
const nama=(t,x,y,z,l=3)=>{const o=tulisan(l);o.s.position.set(x,y,z);o.isi(t);return o};
nama('KANTIN',58,3.4,-30);nama('CUCI TANGAN',65,2.4,-20);nama('PARKIR SEPEDA',22.5,2,-3);nama('LAPANGAN UPACARA',42,2.6,-22,4);
// papan jadwal
const k=document.createElement('canvas');k.width=512;k.height=320;const q=k.getContext('2d');q.fillStyle='#1f4d38';q.fillRect(0,0,512,320);q.fillStyle='#fff';q.textAlign='center';q.font='bold 32px sans-serif';
['JADWAL SEKOLAH','06.00–07.00  Berangkat','07.00–09.00  Pelajaran','09.00–09.30  Istirahat','09.30–12.00  Pelajaran','12.00–13.00  Pulang','14.00  Sekolah dikunci','Minggu libur'].forEach((t,i)=>q.fillText(t,256,40+i*37));
const p=new T.Mesh(new T.PlaneGeometry(4.2,2.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(k)}));p.position.set(51,2.3,-1.6);G.add(p);for(const x of[49.2,52.8])B(.15,2,.15,0x6b4226,x,1,-1.7,true);
const st=nama('',51,4,-1.6,3.6),pintu=nama('',42,3.6,-28,4.2);
return()=>{st.isi(NAMA[fase()]);pintu.isi(buka()?'PINTU TERBUKA':'🔒 SEKOLAH TERKUNCI')}};
return{fase,menit,buka,sapa,halaman,DALAM,kini}})();
