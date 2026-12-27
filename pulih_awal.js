// log error + pemulihan bila dunia 3D gagal dibuka
window.LOG=[];const catatLog=(k,m)=>{LOG.push({w:new Date().toISOString(),k,m:String(m).slice(0,300)});if(LOG.length>200)LOG.shift()};
addEventListener('error',e=>e.target.tagName?catatLog('aset','Gagal memuat '+(e.target.src||e.target.tagName).slice(-60)):catatLog('js',e.message+' @'+(e.filename||'').split('/').pop()+':'+e.lineno),true);
addEventListener('unhandledrejection',e=>catatLog('promise',e.reason));
addEventListener('webglcontextlost',e=>catatLog('webgl','Konteks WebGL hilang'),true);
for(const k of['error','warn']){const a=console[k].bind(console);console[k]=(...x)=>{catatLog(k,x.join(' '));a(...x)}}
