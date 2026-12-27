// label dunia: hanya berputar di sumbu Y, hilang bila jauh
window.PAPAN_Y=(T,map)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.05}));m.userData.label=1;const p=new T.Vector3(),c=new T.Vector3(),s=new T.Vector3(),nol=new T.Vector3(),q=new T.Quaternion(),U=new T.Vector3(0,1,0);
m.onBeforeRender=(r,sc,cam)=>{p.setFromMatrixPosition(m.matrixWorld);s.setFromMatrixScale(m.matrixWorld);c.setFromMatrixPosition(cam.matrixWorld);const dx=c.x-p.x,dz=c.z-p.z;q.setFromAxisAngle(U,Math.atan2(dx,dz));m.matrixWorld.compose(p,q,Math.hypot(dx,dz)>45?nol:s)};return m};

// gaya papan penanda: bingkai bulat, huruf Baloo 2
document.fonts?.load("800 68px 'Baloo 2'");
window.PAPAN_GAYA=(k,t,warna,isi,huruf)=>{const g=k.getContext('2d'),R=(i,r,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(i+r,i);g.arcTo(512-i,i,512-i,128-i,r);g.arcTo(512-i,128-i,i,128-i,r);g.arcTo(i,128-i,i,i,r);g.arcTo(i,i,512-i,i,r);g.fill()};
g.clearRect(0,0,512,128);R(0,36,'#23345c');R(8,30,warna);R(18,22,isi);g.textAlign='center';g.textBaseline='middle';let f=68;do g.font=`800 ${f}px 'Baloo 2',sans-serif`;while(g.measureText(t).width>450&&(f-=4)>24);g.fillStyle=huruf;g.fillText(t,256,70)};
