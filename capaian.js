(()=>{
// pencapaian & title tambahan
const stat=(()=>{try{return JSON.parse(localStorage.getItem('hkStat'))||{}}catch{return{}}})();
const S=k=>stat[k]||0,naikkan=(k,n=1)=>stat[k]=S(k)+n;
const BARU=[];const tambahAC=(k,icon,batas,daftar)=>daftar.forEach(([nama,n],i)=>BARU.push([k+n,icon,nama,batas.replace('#',n),()=>S(k)>=n]));
tambahAC('jarak','👟','Berjalan # meter.',[['Langkah Pertama',50],['Kaki Angin',500],['Pengelana Kota',2000],['Sang Pengembara',6000],['Penakluk Cakrawala',15000]]);
tambahAC('detik','⏳','Berpetualang selama # detik.',[['Betah di Taman',60],['Lupa Pulang',600],['Penjaga Waktu',1800],['Abadi di Kota',3600]]);
tambahAC('lompat','🐸','Melompat # kali.',[['Katak Kecil',10],['Kanguru Kota',75],['Peluru Langit',200],['Anti Gravitasi',500]]);
tambahAC('zebra','🦓','Menginjak zebra cross # kali.',[['Penyeberang Santun',1],['Sahabat Zebra',10],['Raja Zebra Cross',50]]);
tambahAC('trotoar','🚶','Berjalan di trotoar # detik.',[['Warga Tertib',10],['Teladan Jalan Raya',120],['Duta Pedestrian',600]]);
tambahAC('bus','🚌','Naik bus # kali.',[['Penumpang Baru',1],['Langganan Bus',5],['Kondektur Kehormatan',20]]);
tambahAC('malam','🌙','Berpetualang malam hari # detik.',[['Kucing Malam',30],['Ksatria Rembulan',600]]);
tambahAC('pagi','🌅','Berpetualang pagi hari # detik.',[['Bangun Bersama Ayam',30],['Pemburu Fajar',600]]);
tambahAC('koin','🪙','Memiliki # koin.',[['Celengan Kecil',25],['Saudagar Muda',150],['Sultan Taman',500]]);
AC.push(...BARU.map(a=>a.slice(0,4)));
const jml=()=>Object.keys(punya).length;
for(const[n,l,syarat,ids]of[['Kaki Angin','Mudah','jarak500'],['Katak Lincah','Mudah','lompat75'],['Si Tertib','Mudah','trotoar120'],['Penyeberang Bijak','Sedang','zebra10'],['Anak Malam','Sedang','malam600'],['Pemburu Fajar','Sedang','pagi600'],['Penguasa Trayek','Sedang','bus5'],['Saudagar Muda','Sedang','koin150'],['Sang Pengembara','Sulit','jarak6000'],['Peluru Langit','Sulit','lompat200'],['Raja Zebra','Sulit','zebra50'],['Ksatria Rembulan','Sulit','malam600 bus1'],['Sultan Taman','Langka','koin500'],['Penjaga Waktu','Langka','detik1800'],['Bayangan Kilat','Langka','jarak6000 lompat200'],['Kaisar Jalanan','Sangat Langka','zebra50 bus20 trotoar600'],['Naga Cakrawala','Sangat Langka','jarak15000'],['Dewa Lompatan','Sangat Langka','lompat500'],['Penguasa Abadi','Super Langka','detik3600 koin500'],['Mitos NEWDIKA','Super Langka','jarak15000 lompat500 zebra50']].map(([n,l,k])=>[n,l,'Raih: '+k.split(' ').map(x=>BARU.find(a=>a[0]==x)[2]).join(', ')+'.',k.split(' ')]))TITLE.push([n,l,syarat,ada(...ids)]);
for(const[n,l,m]of[['Kolektor Muda','Sedang',15],['Pemburu Lencana','Sulit',40],['Maharaja Lencana','Super Langka',60]])TITLE.push([n,l,'Kumpulkan '+m+' pencapaian.',()=>jml()>=m]);
let lp=null,diZ=false,diB=false,lt=0,antre=0;
setInterval(()=>{const m=document.getElementById('m3d'),K=window.CEK;if(!m||m.hidden||!K){lp=null;return}
naikkan('detik');const j=new Date().getHours();if(j>=18||j<5)naikkan('malam');else if(j<10)naikkan('pagi');
const p=K.posisi(),naik=!!K.uji.naik();if(naik&&!diB)naikkan('bus');diB=naik;
if(lp&&!naik){const d=Math.hypot(p.x-lp.x,p.z-lp.z);if(d<40)naikkan('jarak',Math.round(d))}lp={x:p.x,z:p.z};
if(!naik&&d0(p))naikkan('trotoar');const z=K.uji.ZB.some(Z=>Math.abs(p.x-Z.x)<Z.hx&&Math.abs(p.z-Z.z)<Z.hz);if(z&&!diZ&&!naik)naikkan('zebra');diZ=z;
stat.lompat=Math.max(S('lompat'),lompatan);stat.koin=Math.max(S('koin'),koin);
try{localStorage.setItem('hkStat',JSON.stringify(stat))}catch{}
const a=BARU.find(a=>!punya[a[0]]&&a[4]());if(a)raih(a[0])},1000);
const d0=p=>window.TROTOAR(p.x,p.z)>0;
const dk=(p,x,z,r)=>Math.hypot(p.x-x,p.z-z)<r;let diam=0,lama=null;
const UNIK=[['u_air','🌅','Sapaan Air Terjun','Temukan air terjun pegunungan.','Unik',p=>dk(p,-126,40,14)],
['u_jbt','🚶','Titian Gunung','Seberangi jembatan sungai pegunungan.','Unik',p=>dk(p,-100,50,4)],
['u_langit','🌙','Menatap Angkasa','Mendongak tinggi ke langit.','Unik',()=>window.MATA?.pitch<-1],
['u_telaga','🐸','Penjaga Telaga','Kunjungi telaga di ujung sungai gunung.','Langka',p=>dk(p,-92,75,13)],
['u_tapa','⏳','Pertapa Air Terjun','Diam 60 detik di dekat air terjun.','Sangat Langka',p=>dk(p,-126,40,16)&&diam>=60]];
AC.push(...UNIK.map(a=>a.slice(0,4)));
setInterval(()=>{const m=document.getElementById('m3d'),K=window.CEK;if(!m||m.hidden||!K)return;const p=K.posisi();diam=lama&&dk(p,lama.x,lama.z,.3)?diam+1:0;lama={x:p.x,z:p.z};const u=UNIK.find(a=>!punya[a[0]]&&a[5](p));if(u)raih(u[0])},1000);
const TK=['Biasa','Unik','Langka','Sangat Langka'],RK={};
UNIK.forEach(a=>RK[a[0]]=TK.indexOf(a[4]));
for(const a of BARU){const g=a[0].replace(/\d+$/,''),L=BARU.filter(b=>b[0].replace(/\d+$/,'')==g),i=L.indexOf(a);RK[a[0]]=i==0?0:i==L.length-1?(L.length>2?3:2):i==L.length-2&&L.length>3?2:1}
Object.assign(RK,{kupu:1,burung:1,kenal:1,harapan:2,harapan3:3,juara:2,sulit:2,teliti:2,keliling:2,m_jelajah:2,nonton:1,baca:1});
for(const a of AC){const t=RK[a[0]]||0;RK[a[0]]=t;a[3]='['+TK[t]+'] '+a[3]}
AC.sort((a,b)=>RK[a[0]]-RK[b[0]]);
})();
