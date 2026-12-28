// Nyawa Eudemon (binaan ujian peribadi): luka, kematian dan soul. Dimuat selepas eo-server.js.
// ASAL (teks klien 140785, 143462, 141259): Eudemon yang mati dipanggil dan menyerap soul monster yang dibunuh sehingga ia hidup semula; Eudemon yang bergabung menerima semua kerosakan bagi pihak pemain.
// NILAI KITA (Game Balance > Eudemon): bilangan soul, bahagian kerosakan, pemulihan. HP dan pertahanan ialah atribut sedia ada (petGabung).
// Watak dalam akaun: HP, kematian, soul dan kebangkitan diputuskan oleh server (cu_mon_serang, V7.6). Tanpa akaun, atau sebelum V7.6 dipasang: dikira pada peranti.
const NW={},NWL=[];let nwT=0,nwSibuk=0,nwBar=0;
const nwServer=()=>CUS.on&&!!CUS.w?.np,nwA=q=>CUS.on?NW[q.id]:q.nw,nwSet=(q,v)=>{if(CUS.on){if(v)NW[q.id]=v;else delete NW[q.id]}else if(v)q.nw=v;else delete q.nw};
const nwPenuh=q=>Math.max(1,Math.round(petDaya(q,30,13,[0]))+Math.round(gfS(q,'hp'))),nwMati=q=>!!nwA(q)?.m;
// l: HP yang hilang, x: HP penuh, m: mati, s: soul, t: kali terakhir diserang
function nwLuka(q){const a=nwA(q);if(!a)return 0;const x=a.x||nwPenuh(q);return a.m?x:Math.max(0,a.l-x*bal('pet.regen')*Math.max(0,(Date.now()-a.t)/1e3-bal('pet.rest')))}
const nwBaki=q=>{const a=nwA(q);return a?1-nwLuka(q)/(a.x||nwPenuh(q)):1};
function nwJatuh(q){const p=pets.find(p=>p.d===q),r=p&&rigs.get(p);if(P.merge?.d===q)cuDiam(()=>gantiGabung(null));if(p&&P.merge?.d!==q&&r?.mesh){rigs.delete(p);const k=r.mesh.material=r.mesh.material.clone();k.transparent=true;MONC.mati.push({r,t:0,q:k})}if(p){burst(p.x,p.y,'#9fb8ff',24,40);p.an=0}toast(namaPet(q)+' is dead. Keep it summoned and kill monsters: it absorbs their souls and revives.');beep(160,.6,'sine',.08,60);petbar()}
function nwBangkit(q){const p=pets.find(p=>p.d===q)||P,r=rigs.get(p);if(r&&p!==P&&r.hantu){SC.remove(r.o);rigs.delete(p)}burst(p.x,p.y,'#9ff0c8',40,50);fx.push({ring:1,x:p.x,y:p.y,r:2,c:'#9ff0c8',t:0,l:.8});toast('Your eudemon is revived.');beep(420,.5,'sine',.07,1100);petbar()}
// Kerosakan yang dikira pada peranti (tanpa akaun, atau server yang belum ada V7.6)
function nwKena(q,m){if(nwMati(q))return;if(nwServer()){NWL.push([m.slot,m.gen||0,q.id]);return}const x=nwPenuh(q),def=petDef(q),d=Math.max(1,Math.round((1-gfN(q,'dmg')/1e3)*monSerang(m)*rand(.85,1.15)*60/(60+2*def)*bal('pet.hurt')));if(!bal('pet.hurt'))return;const l=Math.min(x,nwLuka(q)+d),a={l,x,t:Date.now(),m:l>=x?1:0,s:0};nwSet(q,a);nwNombor(q,d);if(a.m)nwJatuh(q)}
const nwNombor=(q,d)=>{const p=P.merge?.d===q?P:pets.find(p=>p.d===q);if(p){num(p,d,'#ffb04a');p.hit=.2}};
function nwSoul(n){for(const p of pets){const a=nwA(p.d);if(!a?.m)continue;a.s+=n;nwSerap(p,a.s);if(a.s>=bal('pet.souls')){nwSet(p.d,bal('pet.back')<1?{l:a.x*(1-bal('pet.back')),x:a.x,t:Date.now(),m:0,s:0}:null);nwBangkit(p.d)}else petbar()}}
const nwSerap=(p,s)=>{const m=P.mati?.at(-1),a=m&&T-m.t<3?m:P;for(let i=0;i<8;i++)fx.push({l:.05*i,t:0,done:()=>fx.push({p:1,x:a.x+(p.x-a.x)*i/8,y:a.y+(p.y-a.y)*i/8,h:40,vx:(p.x-a.x)*.6,vy:(p.y-a.y)*.6,vh:50,c:'#9fc8ff',t:0,l:.7,r:4})});if(s<bal('pet.souls'))sysBaris(namaPet(p.d)+' absorbed a soul ('+s+'/'+bal('pet.souls')+').')};
// Keadaan daripada server: {id: [HP hilang, HP penuh, mati, soul]}; tiada dalam senarai = sihat
function nwTerap(np){if(!np)return;for(const q of P?.pets||[]){const v=np[q.id],a=NW[q.id],mati=!!a?.m;if(!v){if(a){delete NW[q.id];if(mati)nwBangkit(q)}continue}
  const b=NW[q.id]={l:+v[0],x:+v[1],m:v[2]?1:0,s:+v[3],t:v[2]?Date.now():Date.now()-(a&&!a.m&&+v[0]<=a.l?bal('pet.rest')*1e3:0)};
  if(b.m&&!mati&&a!==undefined)nwJatuh(q);else if(b.m&&!mati&&NW.siap)nwJatuh(q);else if(b.m&&mati&&b.s>a.s){const p=pets.find(p=>p.d===q);if(p)nwSerap(p,b.s)}else if(mati&&!b.m)nwBangkit(q)}
 Object.defineProperty(NW,'siap',{value:1,writable:true,configurable:true});petbar()}
{const a=cuTerap;cuTerap=function(w){a(w);if(w&&w.id===CUS.id&&w.np&&playing)nwTerap(w.np)}}
{const a=cuMula;cuMula=function(w){for(const k in NW)delete NW[k];NW.siap=0;NWL.length=0;const s=a(w);for(const k in w.np||{}){const v=w.np[k];NW[k]={l:+v[0],x:+v[1],m:v[2]?1:0,s:+v[3],t:Date.now()}}return s}}
// ---------- Laporan kepada server: siapa yang diserang oleh monster. Server mengira sendiri HP dan kematian ----------
const nwLapor=m=>{if(nwServer()&&m.slot>=0)NWL.push([m.slot,m.gen||0,''])};
async function nwHantar(){if(nwSibuk||!NWL.length||!nwServer()||!playing)return;const K=new Map();for(const v of NWL.splice(0)){if((EO_MONS[v[0]]?.[3]||'cronus')!==z)continue;const k=v[0]+'|'+v[2];K.has(k)?K.get(k)[3]++:K.set(k,[...v,1])}const L=[...K.values()].slice(0,40);if(!L.length)return;nwSibuk=1;
 try{const id=z,r=await cuRpc('cu_mon_serang',{p_watak:CUS.id,p_x:+P.x.toFixed(2),p_y:+P.y.toFixed(2),p_kena:L,...monZon()}),d=r.d;if(!d||id!==z)return;for(const[,k,n]of d.h){const q=P.pets.find(q=>q.id===k);if(q)nwNombor(q,n)}monKeadaan(d.m,0);nwTerap(d.np);if(d.watak)cuTerap(d.watak)}finally{nwSibuk=0}}
setInterval(nwHantar,500);
// ---------- Eudemon membalas sendiri: sasaran pemain dahulu, kemudian monster terdekat yang menyerang pemain atau Eudemonnya ----------
const monLawanSaya=m=>m.agg===2&&!m.dead&&(!CUS.on||!m.sasar||m.sasar===CUS.id);
function petLawan(p){if(P.dead||nwMati(p.d))return null;if(P.target&&dist(P,P.target)<7)return P.target;let b=null,n=99;for(const m of mobs)if(m.slot>=0&&monLawanSaya(m)&&dist(m,P)<9){const d=dist(m,p)-(m.aim===p?2:0);if(d<n){n=d;b=m}}return b}
// Eudemon yang mati mengikut pemain sebagai bayang; bahan model dikongsi, jadi hanya salinannya yang diubah
function nwRupa(r,q){if(!r.mesh)return;const m=nwMati(q);if(m&&!r.hantu){r.hantu=r.mesh.material;const k=r.mesh.material=r.hantu.clone();k.transparent=true;k.opacity=.38;k.depthWrite=false;k.color?.setRGB(.6,.8,1);r.mesh.castShadow=false}else if(!m&&r.hantu){r.mesh.material=r.hantu;r.hantu=0;r.mesh.castShadow=true}}
{const a=merge;merge=function(d){d=d?.k?d:pets.find(p=>!nwMati(p.d))?.d||pets[0]?.d;if(d&&P.merge?.d!==d&&nwMati(d)){toast('Please revive your eudemon first.');return}return a(d)}}
{const a=labelPet;labelPet=function(){for(const q of pets)if(P.merge?.d!==q.d&&nwMati(q.d))tagPet(q.x,q.y,q.d.k,stage(q.d),0,namaPet(q.d)+' ('+BHS.t('Soul')+' '+(nwA(q.d).s||0)+'/'+bal('pet.souls')+')',0);const L=pets;pets=L.filter(q=>!nwMati(q.d));try{a()}finally{pets=L}}}
// Bar HP pada kad Eudemon bergerak semasa ia pulih; baki yang sudah sembuh dibuang
setInterval(()=>{if(!playing||!P)return;let ada=0;for(const q of P.pets){const a=nwA(q);if(!a)continue;ada=1;if(!a.m&&nwLuka(q)<=0)nwSet(q,null)}if(ada||nwBar)petbar();nwBar=ada},1e3);
// ---------- EXP sendiri: Eudemon mendapat EXP ikut kerosakan yang dibuatnya pada monster yang mati (bahagian EXP pemain kekal seperti dahulu) ----------
const nwDapat=(q,x)=>{if(q&&x>0)sysBaris(namaPet(q)+' gained '+Math.round(x).toLocaleString('en-US')+' EXP.')};
function nwExp(q,x){if(!(x>0)||nwMati(q)||q.lv>=P.lv+2)return;petXp(q,x);nwDapat(q,x)}
const nwNaik=q=>{const p=pets.find(p=>p.d===q)||(P.merge?.d===q?P:null);if(p){burst(p.x,p.y,'#ffe07a',24,40);fx.push({ring:1,x:p.x,y:p.y,r:2,c:'#ffe07a',t:0,l:.8})}sysBaris(namaPet(q)+' reached level '+q.lv+'.')};
{const a=petXp;petXp=function(q,x){const l=q.lv;a(q,x);if(q.lv>l)nwNaik(q)}}
{const a=cuTerap;cuTerap=function(w){const L=new Map((P?.pets||[]).map(q=>[q.id,q.lv])),s=playing&&w&&w.id===CUS.id;a(w);if(s)for(const q of P.pets)if(q.lv>L.get(q.id)&&(P.on||[]).concat(pets.map(p=>p.d.id)).includes(q.id))nwNaik(q)}}
