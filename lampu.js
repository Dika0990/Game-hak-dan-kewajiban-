// lampu lentera kotak (1, 2, 3 kepala), menyala 18.00–05.59 WIB menurut jam perangkat
window.LAMPU=(()=>{
const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',hourCycle:'h23'});
const nyala=(d=new Date())=>{const j=+fmt.format(d);return j>=18||j<6};
function buat(T,sc){
const badan=new T.MeshLambertMaterial({vertexColors:true}),kaca=new T.MeshBasicMaterial(),cahaya=[],titik=[],cache={};
const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,214,130,.85)');g.addColorStop(.4,'rgba(255,190,90,.3)');g.addColorStop(1,'rgba(255,180,80,0)');q.fillStyle=g;q.fillRect(0,0,64,64);
const tex=new T.CanvasTexture(c),opsi={map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending},halo=new T.SpriteMaterial(opsi),lantai=new T.MeshBasicMaterial(opsi);
const gabung=list=>{const P=[],N=[],C=[];for(const[geo,w,x,y,z,rz]of list){const h=geo.index?geo.toNonIndexed():geo;if(rz)h.rotateZ(rz);h.translate(x,y,z);const cl=new T.Color(w);for(const v of h.attributes.position.array)P.push(v);for(const v of h.attributes.normal.array)N.push(v);for(let i=0;i<h.attributes.position.count;i++)C.push(cl.r,cl.g,cl.b)}const o=new T.BufferGeometry();[['position',P],['normal',N],['color',C]].forEach(([n,a])=>o.setAttribute(n,new T.Float32BufferAttribute(a,3)));return o};
const bentuk=n=>{const B=[],K=[],H=[],A=0x211d1c,A2=0x4a3f3a;
const k=(w,h,d,x,y,z=0,col=A,rz)=>B.push([new T.BoxGeometry(w,h,d),col,x,y,z,rz]);
const prisma=(atas,bawah,h)=>{const p=new T.CylinderGeometry(atas*.707,bawah*.707,h,4);p.rotateY(Math.PI/4);const f=p.toNonIndexed();f.computeVertexNormals();return f};
const lentera=(x,y)=>{K.push([prisma(.66,.5,.62),0xffffff,x,y,0]);H.push([x,y]);
for(const sx of[-1,1])for(const sz of[-1,1])k(.07,.64,.07,x+sx*.29,y,sz*.29,A,-sx*.125);
k(.6,.1,.6,x,y-.36,0,A2);k(.2,.14,.2,x,y-.47);[[.9,.36],[.68,.46],[.48,.56],[.24,.68]].forEach(([w,d],i)=>k(w,i>2?.14:.1,w,x,y+d,0,i%2?A:A2))};
k(.8,.18,.8,0,.09,0,A2);k(.62,.14,.62,0,.25);B.push([prisma(.34,.46,.6),A,0,.62,0]);k(.48,.1,.48,0,.97,0,A2);
if(n==1){k(.2,2.6,.2,0,2.3);k(.46,.14,.46,0,3.6);lentera(0,4.05)}
else if(n==2){k(.22,3.6,.22,0,2.8);k(.42,.16,.42,0,4.66,0,A2);k(2.2,.13,.13,0,4.5);for(const s of[-1,1]){k(.13,.3,.13,s*1.1,4.64);k(.07,.8,.07,s*.38,4.17,0,A,-s*.8);k(.09,.3,.09,s*.95,4.33);lentera(s*.95,3.55)}}
else{k(.2,3,.2,0,2.5);k(.36,.3,.36,0,3.7,0,A2);k(1.9,.13,.13,0,3.7);k(.18,.7,.18,0,4.1);for(const s of[-1,1]){k(.13,.25,.13,s*.9,3.82);lentera(s*.9,4.3)}lentera(0,4.75)}
return{B:gabung(B),K:gabung(K),H}};
return{
pasang(x,z,n,terang){const b=cache[n]||(cache[n]=bentuk(n)),o=new T.Group();o.position.set(x,0,z);o.add(new T.Mesh(b.B,badan),new T.Mesh(b.K,kaca));
for(const[hx,hy]of b.H){const s=new T.Sprite(halo);s.position.set(hx,hy,0);s.scale.set(2.2,2.2,1);o.add(s);cahaya.push(s)}
const l=new T.Mesh(new T.PlaneGeometry(6,6),lantai);l.rotation.x=-Math.PI/2;l.position.y=.09;o.add(l);cahaya.push(l);
if(terang){const p=new T.PointLight(0xffd08a,0,13);p.position.set(0,3.8,.8);o.add(p);titik.push(p)}sc.add(o);this.keadaan=null;this.perbarui()},
perbarui(){const dtk=Date.now()/1000|0;if(this.keadaan!==null&&dtk===this.dtk)return;this.dtk=dtk;const on=nyala(),p0=window.PEMAIN?.position;
if(p0){const j=o=>{const q=(o.isPointLight?o.parent:o.parent||o).position;return Math.hypot(q.x-p0.x,q.z-p0.z)};
if(on){cahaya.forEach(o=>o.visible=j(o)<55);const u=[...titik].sort((a,b)=>j(a)-j(b));u.forEach((p,i)=>{p.intensity=.8;p.visible=i<4})}}if(on===this.keadaan)return;this.keadaan=on;kaca.color.setHex(on?0xffedb5:0x8d867a);cahaya.forEach(o=>o.visible=on);if(!on||!p0)titik.forEach((p,i)=>{p.intensity=.8;p.visible=on&&i<4})}}}
return{buat,nyala}})();
