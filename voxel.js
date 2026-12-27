// bentuk bulat diganti susunan balok (gaya voxel)
function VOXEL(THREE){
const gabung=list=>{const g=new THREE.BufferGeometry(),a={position:3,normal:3,uv:2},gs=list.map(([w,h,d,x=0,y=0,z=0])=>new THREE.BoxGeometry(w,h,d).translate(x,y,z).toNonIndexed());for(const k in a)g.setAttribute(k,new THREE.Float32BufferAttribute(gs.flatMap(b=>Array.from(b.attributes[k].array)),a[k]));return g};
const bola=r=>{if(r<1)return new THREE.BoxGeometry(r*1.75,r*1.75,r*1.75);const a=r*1.9,b=r*1.25;return gabung([[a,b,b],[b,a,b],[b,b,a]])};
const kerucut=(a,b,h,n=4)=>gabung([...Array(n)].map((_,i)=>{const s=2*Math.max(.08,b+(a-b)*(i+.5)/n);return[s*.9,h/n,s*.9,0,-h/2+(i+.5)*h/n]}));
return Object.assign({},THREE,{
SphereGeometry:function(r,w,h,p0,p1,t0,t1){return t1&&t1<3?gabung([[r*1.85,r*.6,r*1.85,0,r*.65]]):bola(r)},
CylinderGeometry:function(a,b,h,...s){if(Math.max(a,b)>6)return new THREE.CylinderGeometry(a,b,h,...s);if(Math.abs(a-b)>Math.max(a,b)*.35)return kerucut(a,b,h);const d=(a+b)*.9;return new THREE.BoxGeometry(d,h,d)},
ConeGeometry:function(r,h,seg){if(seg==4){const s=r*1.414;return gabung([...Array(5)].map((_,i)=>[s*(1-i/5),h/5,s*(1-i/5),0,-h/2+(i+.5)*h/5])).rotateY(-Math.PI/4)}return kerucut(0,r,h)},
TorusGeometry:function(r,t){const s=t*2;return gabung([[r*2,s,s,0,r],[r*2,s,s,0,-r],[s,r*2-s,s,r],[s,r*2-s,s,-r]])}})}
