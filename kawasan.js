// kawasan layanan publik (x 167..200): Kantor Polisi, Balai Kota, Pemadam Kebakaran
window.KAWASAN=({T,root,B,bentuk,halang,BANGKU})=>{
const PUTIH=0xeef0f2,BIRU=0x2b5c9e,MERAH=0xc93a2e,KREM=0xe6d7b8,GENTENG=0xc4622d,KACA=0x3f6079,ABU=0x9aa0a6,HITAM=0x23262b,HIJAU=0x7fae4c,KAYU=0x8a5a33;
const tulis=(t,bg,fg,w,x,y,z)=>{const c=document.createElement('canvas');c.width=512;c.height=80;const q=c.getContext('2d');q.fillStyle=bg;q.fillRect(0,0,512,80);q.fillStyle=fg;q.font='bold 46px sans-serif';q.textAlign='center';q.fillText(t,256,56,490);const m=new T.Mesh(new T.PlaneGeometry(w,w*80/512),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));m.position.set(x,y,z);m.rotation.y=-Math.PI/2;root.add(m)};
const jendela=(x,y,z,n,jarak,bingkai=0xffffff)=>{for(let i=0;i<n;i++){const q=z+(i-(n-1)/2)*jarak;B(.12,2,1.8,bingkai,x,y,q);B(.16,1.7,1.5,KACA,x,y,q);B(.2,1.7,.1,bingkai,x,y,q);B(.2,.1,1.5,bingkai,x,y+.2,q)}};
const pohon=(x,z)=>{B(.45,2,.45,KAYU,x,1,z,true);bentuk('p',1.6,1.5,1.6,HIJAU,x,3,z);bentuk('p',1,1,1,0x93c25a,x-.4,4.1,z+.3)};
const semak=(x,z)=>bentuk('p',.55,.5,.55,HIJAU,x,.45,z);
const lampu=(x,z)=>{B(.18,4.6,.18,0x5b6068,x,2.3,z,true);B(.8,.14,.14,0x5b6068,x-.35,4.6,z);B(.5,.22,.4,0xfff1b8,x-.75,4.5,z)};
const bendera=(x,z)=>{B(1,.4,1,0xd6d2c8,x,.2,z,true);B(.16,8,.16,0xdde1e4,x,4,z);B(.06,.7,2,0xd32f2f,x,7.6,z+1.05);B(.06,.7,2,0xffffff,x,6.9,z+1.05)};
const bangku=(x,z)=>{B(.8,.15,2.4,KAYU,x,.65,z,true);B(.15,.6,2.4,KAYU,x+.4,1.1,z);for(const s of[-1,1])B(.7,.6,.15,HITAM,x,.3,z+s)};
const orang=(x,z,baju,topi)=>{for(const s of[-.15,.15])B(.25,.8,.22,HITAM,x,.4,z+s);B(.4,.8,.62,baju,x,1.2,z);B(.45,.45,.45,0xe0ac82,x,1.85,z);B(.52,.18,.52,topi||0x2b1d14,x,2.14,z)};
const roda=(x,z,dx,dz)=>{for(const a of[-dx,dx])for(const b of[-dz,dz])B(.75,.75,.35,HITAM,x+a,.4,z+b)};
// kendaraan parkir, panjang searah sumbu x
const polisi=(x,z)=>{B(4.4,.8,2.2,BIRU,x,.85,z,true);B(1.8,.85,2.24,PUTIH,x+.2,.85,z);B(2.2,.75,2,PUTIH,x+.3,1.6,z);B(2.25,.45,2.04,KACA,x+.3,1.65,z);B(.5,.25,.7,0xe03131,x+.3,2.1,z-.4);B(.5,.25,.7,0x1c7ed6,x+.3,2.1,z+.4);roda(x,z,1.4,1)};
const damkar=(x,z)=>{B(7.4,1.7,2.9,MERAH,x,1.4,z,true);B(2.2,1.3,2.9,MERAH,x-2.6,2.9,z);B(.1,.9,2.6,KACA,x-3.72,2.95,z);B(7.45,.25,2.95,PUTIH,x,1.55,z);for(const s of[-.7,.7])B(5.4,.15,.15,0xd0d4d8,x+.9,2.75,z+s);for(let i=-1.6;i<3.6;i+=.6)B(.12,.12,1.4,0xd0d4d8,x+i,2.75,z);B(.6,.3,1.8,0xff6b6b,x-2.6,3.7,z);B(.3,.4,2.8,0xd0d4d8,x-3.8,.8,z);roda(x,z,2.4,1.35)};
const air=(x,z)=>{B(3.4,.6,3.4,0xd6d2c8,x,.3,z,true);B(2.9,.1,2.9,0x4cc3ee,x,.62,z);B(.5,1.3,.5,0xd6d2c8,x,1.2,z);B(1.3,.18,1.3,0xd6d2c8,x,1.9,z);bentuk('p',.4,.6,.4,0xbfe9ff,x,2.4,z)};
const bunga=(x,z)=>{B(2.2,.5,5,0x5f8f3e,x,.25,z,true);for(let i=0;i<14;i++)bentuk('p',.24,.24,.24,[0xf783ac,0xffd43b,0xffffff,0xe8590c][i%4],x+(i%2?.5:-.5),.65,z-2.1+i*.32)};
// alas & pagar belakang
B(34,.1,116,0xd3cfc4,184,.04,70);B(5,.04,116,HIJAU,197.5,.1,70);for(let z=16;z<=124;z+=9)pohon(198,z);
// ---- KANTOR POLISI (utara) ----
B(12,9,24,PUTIH,189,4.5,32,true);B(13,10.6,7,BIRU,188.5,5.3,32,true);
for(const y of[4.6,9.1]){B(12.5,.6,24.5,BIRU,189,y,32)}B(13.4,.5,7.4,ABU,188.5,10.85,32);B(11,.2,7,ABU,189,9.45,23);B(11,.2,7,ABU,189,9.45,41);
for(const y of[2.5,6.9])for(const z of[24,40])jendela(182.95,y,z,3,2.4);jendela(181.95,6.6,32,2,2.4);
B(.15,3,3.2,KACA,181.95,1.5,32);B(2,.3,7,BIRU,181,3.3,32);for(const s of[-3,3])B(.5,3.2,.5,BIRU,180.4,1.6,32+s);
B(.2,1.8,1.8,PUTIH,181.9,9.2,32);B(.25,1.2,1.2,BIRU,181.85,9.2,32);B(.3,.55,.55,0xf2c037,181.8,9.2,32);
tulis('KANTOR POLISI','#24508c','#fff',9,180,4.1,32);
for(const z of[16,48]){B(14,1.4,.4,KREM,175,.7,z,true)}
for(const s of[-1,1])for(let i=5;i<=15;i+=1.2){B(.12,1.3,.12,HITAM,168.4,.75,32+s*i)}for(const s of[-1,1])B(.1,.1,10,HITAM,168.4,1.3,32+s*10);
B(2.6,2.8,2.6,PUTIH,171,1.4,38.5,true);B(2.7,1,2.7,KACA,171,1.9,38.5);B(3.1,.35,3.1,BIRU,171,2.95,38.5);
polisi(176,21);polisi(176,43);bendera(171,19);
B(2,.4,.6,PUTIH,172,.9,25);B(.6,.7,.4,BIRU,172.2,1,25);for(const a of[-.8,.8])B(.7,.7,.25,HITAM,172+a,.4,25);
orang(173,29,0x1f3a5f,0x14263f);orang(174,35,0x1f3a5f,0x14263f);for(const z of[27,37])for(let i=0;i<3;i++)semak(181.3,z+(z<32?-i:i)*1.3);
// ---- BALAI KOTA (tengah) ----
B(12,10,28,KREM,189,5,70,true);B(13,.6,29,0xf4ecd8,189,10.2,70);B(12.6,.4,28.6,0xf4ecd8,189,5.2,70);
for(let i=0;i<7;i++)B(12.4-i*1.7,.6,28.4-i*2.2,i%2?0xb5562a:GENTENG,189,10.8+i*.6,70);
for(const y of[2.6,7.4])for(const s of[-1,1])jendela(182.95,y,70+s*9.4,3,2.7,0xf4ecd8);
B(2.6,1.8,11,0xf4ecd8,182,8.8,70);for(let i=0;i<5;i++)B(1.2,.7,10-i*2,i%2?KREM:0xf4ecd8,182,10+i*.7,70);
for(const s of[-4.6,-1.7,1.7,4.6])bentuk('s',.45,7.9,.45,0xfaf5e8,181,4,70+s);
B(.15,1.7,1.7,0xffffff,181.35,11,70);B(.2,.65,.14,HITAM,181.3,11.25,70);B(.2,.14,.5,HITAM,181.3,11,70.2);
B(.15,3.6,2.4,KAYU,182.95,1.8,70);for(let i=0;i<3;i++)B(1,.25*(3-i),11-i*.4,0xd6d2c8,178.6+i,.125*(3-i),70);
tulis('BALAI KOTA','#f4ecd8','#3a2f22',8,180.65,8.8,70);
bendera(172,70);for(const s of[-1,1]){air(174,70+s*9);bunga(170,70+s*11);bangku(177.5,70+s*11);pohon(180,70+s*15);
B(1.2,1,1.2,0xd6d2c8,179,.5,70+s*7,true);bentuk('p',.6,.75,.6,0xc9c4b8,179,1.7,70+s*7);bentuk('p',.4,.4,.4,0xc9c4b8,178.7,2.6,70+s*7)}
orang(175,66,0x343a50);orang(176,73.5,0xe8a23a);
// ---- PEMADAM KEBAKARAN (selatan) ----
B(12,10,24,MERAH,189,5,108,true);B(12.6,.5,24.6,PUTIH,189,5.4,108);B(12.8,.6,24.8,PUTIH,189,10.2,108);B(11.6,.2,23.6,ABU,189,10.6,108);
jendela(182.95,7.7,108,6,3.6);for(const z of[102,114]){B(.14,4.4,8.4,PUTIH,182.95,2.2,z);B(.2,4,7.8,HITAM,182.93,2,z);B(.26,.9,7.8,0xa82e24,182.91,3.6,z)}
tulis('PEMADAM KEBAKARAN','#b3271d','#fff',15,182.3,5.4,108);
B(4.4,6,4.4,MERAH,191,13.5,114);B(5,.4,5,PUTIH,191,16.5,114);for(const a of[-1.9,1.9])for(const b of[-1.9,1.9])B(.5,2.2,.5,MERAH,191+a,17.8,114+b);B(5,.5,5,PUTIH,191,19.1,114);bentuk('c',.8,1,.8,MERAH,190.3,20,114);bentuk('c',.8,1,.8,MERAH,191.7,20,114);
for(const z of[101,105])B(2,.7,2,0xc8ccd0,190,11,z);
damkar(177,102);damkar(177,114);
for(const[z]of[[97],[108],[119]])orang(171,z,0x2f3338,0xf2c037);
B(.6,1,.6,0xe03131,169,.5,93,true);bentuk('p',.4,.3,.4,0xe03131,169,1.15,93);
// hiasan pemisah & tepi jalan
for(const z of[51,89]){pohon(175,z);pohon(184,z);pohon(191,z);bangku(170,z);semak(172.5,z-.8);semak(172.5,z+.8)}
for(const z of[15,50,90,125])lampu(168.3,z);B(.8,1.2,.8,0x6c757d,169,.6,57,true);
};
