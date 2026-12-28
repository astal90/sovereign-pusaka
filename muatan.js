// Skrin memuatkan Cronus Ujian: status sebenar dan bar. Dipakai semasa game dibuka dan semasa watak masuk ke dunia. Teks Inggeris; BM datang dari kamus.
const MUATAN=(()=>{const e=document.getElementById('muatan'),S=e.querySelector('.s'),P=e.querySelector('.p'),B=e.querySelector('i'),M=e.querySelector('.m'),A=e.querySelector('.a');let q=0,buka=true,skrip=0;
 const tahan=v=>{if(buka){v.stopImmediatePropagation();if(v.type==='keydown'&&v.key!=='F5'&&v.key!=='F11'&&v.target.tagName!=='BUTTON')v.preventDefault()}};for(const k of['keydown','keyup'])addEventListener(k,tahan,true);
 // Bar tidak pernah berundur dalam satu pusingan. n ialah 0 hingga 1 daripada kerja yang benar-benar siap.
 const maju=n=>{q=Math.max(q,Math.min(1,n));B.style.width=(q*100).toFixed(1)+'%';P.textContent=Math.floor(q*100)+'%'};
 const muat=v=>{if(v.target.tagName==='SCRIPT'&&v.target.src)maju(++skrip/+e.dataset.n)};document.addEventListener('load',muat,true);
 return{get buka(){return buka},mula(s){buka=true;q=0;e.hidden=false;e.classList.remove('hilang');M.textContent='';A.hidden=true;S.textContent=s;maju(0)},teks(s){S.textContent=s},maju,
  // Mesej dengan butang; f dipanggil apabila ditekan.
  gagal(m,b,f){M.textContent=m;A.textContent=b;A.hidden=false;A.onclick=()=>{A.hidden=true;M.textContent='';f()}},
  tutup(){if(!buka)return;buka=false;document.removeEventListener('load',muat,true);e.classList.add('hilang');setTimeout(()=>{if(!buka)e.hidden=true},260)}}})();
// Dunia dijeda sehingga gambar peta di skrin, badan dan gerakan watak siap, supaya monster tidak menyerang pemain yang belum masuk.
let jeda=false,bingkai=0;
// aman(nama, f): jalankan satu langkah. Ralat dicatat dalam RALAT (nama, mesej, berapa kali) dan tidak menghentikan game.
// Langkah yang gagal 60 kali ditunjukkan sekali di skrin supaya gambarnya boleh dihantar kepada kami.
const RALAT=new Map();let ralatTunjuk=false;
function aman(n,f){try{return f()}catch(e){const r=RALAT.get(n)||{b:0,m:String(e?.message||e).slice(0,120)};r.b++;RALAT.set(n,r);if(r.b===1)console.error('langkah '+n+':',e);
 if(r.b===60&&!ralatTunjuk){ralatTunjuk=true;try{toast('Display error ('+n+'): '+r.m)}catch(e){}}}}
const ralatTeks=()=>[...RALAT].map(([n,r])=>n+': '+r.m).slice(0,2).join(' | ');
function duniaSiap(){if(!Z3)return[0,1];let n=0,d=0;if(Z3.bg)for(const q of Z3.bg){if(q.j||Math.abs(q.u-cam3.clone().sub(Z3.C).dot(CR))>CAM.right+Z3.tw/2||Math.abs(q.v-cam3.clone().sub(Z3.C).dot(CU))>CAM.top+Z3.th/2)continue;n++;if(q.l>1)d++}
 const o=look(),id=eoBadanId(o),s=o.ew&&EO_SET[o.ew/1e3|0];if(id){n++;if(EOBD[id]?.siap)d++}if(s){n++;if(EOAN[s]===2)d++}return[d,n]}
function masukDunia(){jeda=true;MUATAN.mula('Loading your character and the map');const b0=bingkai;let akhir=-1,t0=performance.now();const tamat=()=>{if(!jeda)return;jeda=false;MUATAN.tutup()},semak=()=>{if(!jeda)return;const[d,n]=duniaSiap(),t=performance.now();MUATAN.maju(n?.15+.85*d/n:.5);if(d!==akhir){akhir=d;t0=t}if(d>=n&&bingkai-b0>4){MUATAN.maju(1);setTimeout(tamat,120);return}if(t-t0>15e3){t0=t;const x=ralatTeks();MUATAN.gagal(x?'Display error: '+x:'The connection is slow. The map is still loading.','Enter now',tamat)}setTimeout(semak,80)};semak()}
