// model kendaraan sesuai gambar acuan
(()=>{const lama=window.KENDARAAN,T=window.THREE,mat={};
const m=(c,o)=>mat[c+(o||'')]||(mat[c+(o||'')]=new T.MeshLambertMaterial(o?{color:c,transparent:true,opacity:o}:{color:c}));
window.KENDARAAN=(jenis,g,...sisa)=>{
const d={taksi:[0xf6b81a,0xf6b81a],sport:[0xe0342f,0xe0342f],sedan:[0x8da04a,0x8da04a],biru:[0x2476d2,0x2476d2],suv:[0xd9481f,0xf2e6c4],pickup:[0x2f8f86,0xf2e6c4],polisi:[0x2b6f9e,0xf4f5f7],ambulans:[0xf4f5f7,0xf4f5f7],box:[0xe0442a,0xe0442a],motor88:1,skuter:1}[jenis];
if(!d)return lama(jenis,g,...sisa);
const B=(w,h,l,c,x,y,z,o)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,l),m(c,o));q.position.set(x,y,z);g.add(q);return q};
const roda=(x,z,r,t)=>{for(const[rr,tt,c]of[[r,t,0x1d1e22],[r*.55,t+.04,0xb9bec6]]){const q=new T.Mesh(new T.CylinderGeometry(rr,rr,tt,12),m(c));q.rotation.z=Math.PI/2;q.position.set(x,r,z);g.add(q)}};
const tulis=(t,c,x,y,z,w,ry)=>{const k=document.createElement('canvas');k.width=256;k.height=64;const q=k.getContext('2d');q.fillStyle=c;q.font='900 40px sans-serif';q.textAlign='center';q.fillText(t,128,46);const o=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true}));o.position.set(x,y,z);o.rotation.y=ry;g.add(o)};
if(d==1){const s=jenis=='skuter',C=s?0xf4c832:0xf6dfa6;for(const z of[-.8,.8])roda(0,z,.45,.22);
B(.36,.3,1.2,s?C:0x6c7f92,0,.62,0);B(.42,.4,.55,s?C:0x8fa3b5,0,.75,-.45);B(.4,.16,.75,s?0x8a4a2a:0x2d3440,0,1.02,-.35);
const f=B(.14,1,.14,0x9aa3ad,0,.9,.72);f.rotation.x=-.3;B(.8,.08,.08,0x23252b,0,1.42,.56);B(.3,.3,.12,0xfff6cf,0,1.25,.72);
if(s){B(.55,.85,.14,0xf7ecc8,0,.85,.55);B(.5,.4,.45,C,0,1.2,-.95);B(.52,.06,.47,0x222222,0,1.2,-.95)}else{B(.44,.28,.6,C,0,1.05,.2);B(.46,.07,.62,0xd9574a,0,1.05,.2);for(const u of[-.23,.23]){B(.04,.34,.4,0xf2b83a,u,.82,-.55);tulis('88','#1b1b1b',u*1.14,.82,-.55,.9,u>0?1.57:-1.57)}B(.16,.16,1,0x7d8794,.24,.45,-.5)}
return}
const[C,A]=d,W=2.3,besar=jenis=='ambulans'||jenis=='box';
for(const x of[-1.1,1.1])for(const z of[-1.35,1.35])roda(x,z,.48,.34);
B(W,.75,4.3,C,0,.92,0);B(W+.06,.22,.3,0x33363d,0,.65,2.18);B(W+.06,.22,.3,0x33363d,0,.65,-2.18);B(1.1,.3,.06,0x33363d,0,1,2.17);
for(const x of[-.85,.85]){B(.4,.24,.06,0xfff3bf,x,1.05,2.18);B(.35,.22,.06,0xff4d3d,x,1.05,-2.18)}
const kabin=(z,l,atap,h=.85)=>{for(const x of[-1.04,1.04])for(const v of[-l/2,0,l/2])B(.1,h,.12,C,x,1.3+h/2,z+v);B(2.2,.14,l+.15,atap,0,1.34+h,z);
for(const x of[-1.04,1.04])B(.04,h,l,0x9fd4ee,x,1.3+h/2,z,.35);for(const v of[-l/2,l/2])B(2,h,.04,0x9fd4ee,0,1.3+h/2,z+v,.35)};
if(besar){kabin(1.25,1.1,C);const amb=jenis=='ambulans',c=amb?C:0xf29a1f;B(2.4,1.9,2.75,c,0,2.2,-.8);
for(const x of[-1.22,1.22]){const ry=x>0?1.57:-1.57;if(amb){B(.02,.2,2.75,0xd92b2b,x,1.75,-.8);B(.03,.7,.22,0xd92b2b,x,2.35,-1.3);B(.03,.22,.7,0xd92b2b,x,2.35,-1.3)}tulis(amb?'AMBULANCE':'DELIVERY',amb?'#d92b2b':'#ffffff',x*1.02,2.75,-.6,2.4,ry)}
if(amb){B(.6,.2,.3,0xe0342f,-.32,2.35,1.3);B(.6,.2,.3,0x2e6fe0,.32,2.35,1.3)}}
else if(jenis=='pickup'){kabin(.5,1.3,A);for(const x of[-1.08,1.08])B(.14,.55,1.9,C,x,1.55,-1.15);B(2.3,.55,.14,C,0,1.55,-2.08)}
else if(jenis=='suv')kabin(-.45,2.6,A,.95);
else{kabin(-.3,1.9,A);
if(jenis=='sport'){for(const x of[-.32,.32])B(.24,.03,1.5,0x23262d,x,1.31,1.35);B(.7,.18,.7,0xb9bec6,0,1.38,1.25);B(2.3,.1,.35,C,0,1.55,-2)}
if(jenis=='taksi'){B(.9,.34,.4,0xfff6d8,0,2.45,-.3);tulis('TAXI','#222222',0,2.45,-.085,.9,0);for(let i=0;i<8;i++)for(const x of[-1.16,1.16])B(.02,.16,.16,0x222222,x,i%2?.98:1.14,-.6+i*.16)}
if(jenis=='polisi'){for(const x of[-1.17,1.17]){B(.02,.6,1.7,A,x,.95,-.3);tulis('POLICE','#1c2c55',x*1.02,.92,-.3,1.6,x>0?1.57:-1.57)}B(.55,.2,.3,0xe0342f,-.3,2.4,-.3);B(.55,.2,.3,0x2e6fe0,.3,2.4,-.3)}}
};})();
