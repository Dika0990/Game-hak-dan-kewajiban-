// bus sekolah, bus umum, van, dan motor berpengendara
window.KENDARAAN=(jenis,g,w,h,p,warna)=>{(window.KEND=window.KEND||[]).push({g,w:w||2.4,p:p||4.4});const {kotak,selesai}=PEMAHAT(.18),x=(W,H,D,c,X,Y,Z)=>kotak(W,H,D,c,X,Y,Z,g);
const tembus=(W,H,D,X,Y,Z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(W,H,D),new THREE.MeshLambertMaterial({color:0x9fd4ee,transparent:true,opacity:.28,depthWrite:false}));m.position.set(X,Y,Z);g.add(m)};
const K=0x17181c,A=0x8d949c,P=0xf4f4f2,Y=0xffc21f,R=0xe03a2f,KACA=0x263445,z0=p/2;
const roda=(X,Z,r,l)=>{for(const [rad,leb,c] of[[r,l,K],[r*.55,l+.03,0xc9ced4],[r*.18,l+.07,A]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,leb,16),new THREE.MeshLambertMaterial({color:c}));m.rotation.z=Math.PI/2;m.position.set(X,r,Z);g.add(m)}};
const lampu=(y,z,s)=>{for(const d of[-1,1]){x(.34,.26,.08,0xfff3b0,d*w*.33,y,z*s);x(.18,.2,.08,R,d*w*.36,y,-z*s)}};
if(jenis=='motor'){for(const Z of[-.75,.75]){roda(0,Z,.48,.22);x(.3,.1,.7,warna,0,1,Z)}
x(.34,.42,.7,A,0,.62,0);for(let i=0;i<3;i++)x(.4,.05,.5,0x5d646c,0,.52+i*.14,.05);x(.46,.36,.66,warna,0,1.05,.2);x(.34,.16,.8,K,0,1.02,-.42);x(.1,.1,.9,0xc9ced4,.26,.52,-.55);
for(const d of[-.17,.17])x(.08,.85,.08,A,d,.9,.72).rotation.x=-.35;x(.8,.08,.08,K,0,1.38,.52);x(.3,.3,.2,warna,0,1.2,.68);x(.18,.18,.06,0xfff3b0,0,1.2,.8);x(.2,.14,.12,R,0,1.02,-.86);
const u=new THREE.Group(),i=[53,55,57,69][Math.round(w*10+warna)%4];AVATAR3D(null,u,i,THREE.Group);u.scale.setScalar(.72);u.position.set(0,.55,-.2);u.kaki.forEach(k=>k.rotation.x=-1.25);u.tangan.forEach(k=>k.rotation.x=-1);g.add(u);
const h_=PEMAHAT(.45);h_.kotak(1.15,.6,1.1,warna,0,2.6,0,u);h_.selesai()}
else{const bis=jenis!='mobil',skl=jenis=='sekolah',badan=skl?Y:warna;
for(const d of[-w/2,w/2])for(const Z of[-p*.3,p*.3])roda(d,Z,.55,.34);
if(skl){x(w,h*.82,p*.65,Y,0,.55+h*.41,-p*.175);x(w,h*.4,p*.15,Y,0,.55+h*.2,p*.225);x(w,h*.08,p*.15,Y,0,.55+h*.78,p*.225);for(const d of[-1,1])x(.12,h*.36,.12,Y,d*(w/2-.06),.55+h*.57,p*.3-.06);tembus(w*.9,h*.34,.04,0,.55+h*.57,p*.3);x(w*.9,h*.36,p*.2,Y,0,.55+h*.18,p*.39);for(let i=-3;i<4;i++)x(.1,h*.24,.08,K,i*.18,.55+h*.18,p*.49);
for(let i=0;i<5;i++)x(w+.06,h*.24,p*.11,KACA,0,.55+h*.58,-p*.43+i*p*.14);for(const y of[.2,.32])x(w+.08,.08,p*.8,K,0,.55+h*y,-p*.1);
for(const Z of[-p*.25,p*.05])x(w*.45,.16,1,0xd5d8dc,0,.6+h*.82,Z);for(const d of[-1,1]){x(.22,.22,.18,R,d*w*.4,.55+h*.8,p*.31);x(.34,.26,.08,0xfff3b0,d*w*.3,.95,p*.495)}x(w+.1,.26,.22,0x45494f,0,.62,p*.5);x(w+.1,.26,.22,0x45494f,0,.62,-z0)}
else if(bis){x(w,h*.3,p,badan,0,.55+h*.15,0);x(w,h*.08,p,P,0,.55+h*.34,0);x(w*.98,h*.46,p*.74,KACA,0,.55+h*.6,-p*.12);tembus(w*.98,h*.46,p*.24,0,.55+h*.6,p*.37);x(w,h*.13,p,P,0,.55+h*.89,0);x(w*.6,.22,p*.25,0xe4e6e8,0,.66+h*.95,-p*.1);
for(let i=-2;i<=1;i++)x(w,h*.46,.1,0x3a4250,0,.55+h*.6,i*p*.18);x(w*.5,.22,.06,0xffc94d,0,.55+h*.76,z0);for(const d of[-1,1]){x(.1,.1,.4,A,d*w*.55,.55+h*.75,z0);x(.16,.45,.16,K,d*w*.6,.55+h*.65,z0+.15)}lampu(.85,z0+.01,1)}
else{x(w,h*.55,p,badan,0,.5+h*.27,0);x(w*.96,h*.45,p*.86,P,0,.5+h*.77,-.1);x(w,.18,p*.9,P,0,.55+h,-.1);x(w+.02,.08,p,P,0,.5+h*.54,0);
for(let i=0;i<4;i++)x(w+.01,h*.28,p*.16,KACA,0,.5+h*.78,-p*.38+i*p*.2);x(w*.8,h*.3,.08,KACA,0,.5+h*.77,p*.34);x(.3,h*.4,.05,P,0,.5+h*.34,z0).rotation.z=0;x(w+.12,.2,.2,0xd9dde2,0,.6,z0);x(w+.12,.2,.2,0xd9dde2,0,.6,-z0);lampu(1,z0+.01,1)}}
selesai()};
