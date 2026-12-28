// efek suara lompat dan langkah kaki, dibuat sendiri lewat kode (tanpa file audio)
function putar(buf,keras,laju=1){const c=au(),s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.playbackRate.value=laju;g.gain.value=keras;s.connect(g).connect(mg);s.start()}
let bufLompat,bufLangkah,langkahAkhir=0;
function buat(c,dtk,f){const b=c.createBuffer(1,c.sampleRate*dtk|0,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=f(i/c.sampleRate,i/d.length);return b}
// lompat: nada naik 260 -> 620 Hz yang memudar
function buatLompat(c){let fase=0;return buat(c,.22,(t,u)=>{fase+=6.2832*(260+360*Math.sqrt(u))/c.sampleRate;return(Math.sin(fase)+.25*Math.sin(2*fase))*.7*Math.min(1,t/.008)*(1-u)**2})}
// langkah: hentakan tumit rendah + gesekan sepatu
function buatLangkah(c){let p=0;return buat(c,.09,(t,u)=>{p+=(Math.random()*2-1-p)*.25;return Math.sin(6.2832*95*t)*Math.exp(-t*70)*.8+p*(1-u)**4*.9})}
function suaraLompat(){if(mute)return;try{const c=au();bufLompat=bufLompat||buatLompat(c);putar(bufLompat,.35)}catch{}}
let kakiKiri=false;
function suaraLangkah(lari){const n=performance.now();if(mute||n-langkahAkhir<(lari?240:340))return;langkahAkhir=n;try{const c=au();bufLangkah=bufLangkah||buatLangkah(c);kakiKiri=!kakiKiri;putar(bufLangkah,lari?.32:.24,(kakiKiri?.92:1.08)+Math.random()*.08)}catch{}}

// musik & suara berhenti saat game ditinggalkan (Home / pindah aplikasi / layar mati), lanjut saat kembali
function jedaSuara(){try{if(typeof pemutar!='undefined')pemutar?.pause();if(typeof ac!='undefined')ac?.suspend();document.querySelectorAll('video').forEach(v=>v.pause())}catch{}}
function lanjutSuara(){try{if(typeof ac!='undefined')ac?.resume();if(typeof kini!='undefined'&&kini)musik(kini)}catch{}}
document.addEventListener('visibilitychange',()=>document.hidden?jedaSuara():lanjutSuara());
addEventListener('pagehide',jedaSuara);addEventListener('pageshow',e=>{if(e.persisted)lanjutSuara()});
