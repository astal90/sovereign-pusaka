// Kesan skill asal klien (binaan ujian peribadi). Data: eo-efek-data.js dan efek/<nama>.js, dijana oleh alat/kesan_skil.py. Dimuat paling akhir.
// Setiap kesan dimuat bila diperlukan dan dilukis oleh kesanAsal (index.html) dengan jam sendiri. Skala sama dengan kesan map Cronus.
// Jam ialah T (saat dalam game), jadi kesan kekal seiring dengan gerakan dan peluru.
// Padanan medan klien: i niat dan s badan mengikut watak; g pada tanah; t pada setiap sasaran yang kena; j mengikut peluru.
const EFD={},EFS={},EFL=[],EFQ=new Map(),efMaks=()=>FON?14:30;
function efTiba(n,D){EFD[n]=D;D.txc={}}
function efMuat(n,c=0){if(EFD[n]||EFS[n]&&!c)return;EFS[n]=1;const s=document.createElement('script');s.src='efek/'+n+'.js';s.onload=()=>s.remove();s.onerror=()=>{s.remove();if(c<3)setTimeout(()=>efMuat(n,c+1),3e3*(c+1))};document.head.append(s)}
const efNama=id=>{const s=EOEF.sk[id],r=new Set();for(const k of'istgj')for(const q of s?.[k]||[])r.add(q[0]);return r};
function efSkilMuat(id){for(const n of efNama(id))efMuat(n)}
// Peluru: kebanyakan model klien menghala ke kanan; EFKIRI menghala ke kiri. EFTEGAK tidak dipusing, cuma dicerminkan.
const EFKIRI={skill266:1,rapidshot_arrow:1,skill105:1},EFTEGAK={blackdragon_attack:1,awakefireball_tra:1,impress_owl:1},
 // modelnya terletak di sebelah kanan titik asal: ia bermula pada pelaku dan menghala ke sasaran
 EFDEPAN={skill263:1,skill266:1,skill347:1,skill095:1,skill098:1,manyshot:1,'20340_up':1,deadshotnor_con:1},efArah=(dx,dy)=>dx||dy?Math.atan2(-dx-dy,dx-dy):0;
// o: {x,y} tempat tetap atau ikut:{x,y} yang bergerak; ke:{x,y} sasaran peluru; h tinggi; lewat ms; ox oy anjakan piksel klien; hidup() bagi kesan berulang
function efMain(n,o){if(EFL.length>=efMaks())return null;const q=o.ikut||o;if(!P||dist(q,P)>22)return null;efMuat(n);const h={n,o,t0:T*1e3+(o.lewat||0),z,k:null};EFL.push(h);return h}
function efLepas(h){if(!h.k)return;h.k.G.visible=false;const L=EFQ.get(h.n)||[];if(L.length<3){L.push(h.k);EFQ.set(h.n,L)}else efBuang(h.k);h.k=null}
function efBuang(k){SC.remove(k.G);k.G.traverse(m=>{if(m.geometry){m.geometry.dispose();m.material.dispose()}})}
function efBina(h){const L=EFQ.get(h.n);if(L?.length)return L.pop();const D=EFD[h.n],e=[h.n,0,0,0,0,1,1,1,0,0,0],p={s:PETA.cronus.s,dl:1,ms:0,masa:()=>p.ms,kesan:{jenis:{[h.n]:D},letak:[e],tx:D.tx,txc:D.txc}},f=kesanAsal({G3:{add:g=>SC.add(g)}},p);p.belah=EFTEGAK[h.n];return{f,G:f.G,e,p}}
efMaju=()=>{const t=T*1e3;for(let i=EFL.length;i--;){const h=EFL[i],o=h.o,d=t-h.t0,L=EOEF.t[h.n];
  if(h.z!==z||d<-5e3||d>(o.hidup?6e4:L?Math.min(L,5)*1e3:3e3)||o.hidup&&!o.hidup()||!EFD[h.n]&&d>2500){efLepas(h);EFL.splice(i,1);continue}
  if(d<0||!EFD[h.n])continue;if(!h.k){h.k=efBina(h);h.k.p.sekali=L>0&&!o.hidup;h.k.G.visible=true;h.t0=t}
  const q=o.ikut||o,e=h.k.e,x=(o.ox||0)/PETA.cronus.s;if(!isFinite(q.x)){h.k.G.visible=false;continue}e[1]=q.x+x*SQ;e[2]=q.y-x*SQ;if(o.ke&&isFinite(o.ke.x)){const a=efArah(o.ke.x-q.x,o.ke.y-q.y);if(EFTEGAK[h.n])e[5]=Math.cos(a)>0?-1:1;else e[4]=a+(EFKIRI[h.n]?Math.PI:0)}e[10]=floorY(q.x,q.y)+(o.h||0);h.k.p.ms=t-h.t0;h.k.f()}};
const efTanda=new Map();
function efKena(id,m,w=0){const L=EOEF.sk[id]?.t;if(!L)return 0;const t=T*1e3,k=efTanda.get(m);if(k&&k[0]===id&&t-k[1]<450)return 1;efTanda.set(m,[id,t]);if(efTanda.size>80)efTanda.delete(efTanda.keys().next().value);for(const q of L)efMain(q[0],{ikut:m,lewat:w});return 1}
// kesan yang kekal pada zon: kesan tanah, jika tiada kesan badan, jika tiada kesan niat
const efZon=id=>{const s=EOEF.sk[id]||{};return s.g||s.s||s.i},efAda=id=>!!efZon(id);
// kesan tanah skill zon dan makhluk panggilan: zon berulang selagi hidup() benar, makhluk panggilan sekali sahaja
function efTapak(id,q,hidup){for(const e of(EOKS[id]?.[1]==='zon'?efZon(id):EOEF.sk[id]?.g)||[])efMain(e[0],{ikut:q,hidup,ox:e[1]})}
// A pelaku, t sasaran atau titik. Kesan tanah jatuh pada sasaran bagi skill yang dituju, dan pada pelaku bagi yang mengelilinginya.
function efSkil(id,A,t){const s=EOEF.sk[id],j=EOKS[id]?.[1],o=EOKS[id]?.[2]||{};if(!s||!A)return;const ke=t&&t!==A&&isFinite(t.x);
 for(const k of'is')for(const q of j==='zon'&&s[k]===efZon(id)?[]:s[k]||[])efMain(q[0],{ikut:A,ox:q[1],ke:EFDEPAN[q[0]]&&ke?{x:t.x,y:t.y}:null});
 if(['kuat','suis','sorok','taunt','dash','totem'].includes(j)||j==='zon'&&!o.pc)efKena(id,A,s.w||0);
 if(j==='zon'||j==='totem')return;
 const c=ke&&(o.di||['satu','kombo','proj','hujan','rantai','pedang'].includes(j))?t:A;for(const q of s.g||[]){const d=ke&&EFDEPAN[q[0]],v=d?A:c;efMain(q[0],{x:v.x,y:v.y,ox:d?0:q[1],ke:d?{x:t.x,y:t.y}:null})}}
{const a=bySkil;bySkil=function(id,A,t){a(id,A,t);efSkil(id,A,t)}}
// peluru: kesan asal jika klien ada; anak panah busur kekal; peluru lain yang tiada kesan asal tidak dilukis
efPeluru=b=>{const s=EOEF.sk[b.sid];if(!s)return null;const o=new T3.Group();if(!s.j)return P.cls==='rimbawan'?null:(b.asal=1,{o,asal:1});b.asal=1;for(const q of s.j)efMain(q[0],{ikut:b,h:.55,hidup:()=>!b.off&&shots.includes(b),ke:b.m});return{o,asal:1}};
skv=()=>{};for(const k in SKFX)if(k.startsWith('eo_'))SKFX[k].buff=0;
// skill dalam bar pemain dimuat awal supaya kesan pertama tidak lewat
let efBar='';setInterval(()=>{if(!playing||!P||document.hidden)return;const k=P.cls+slotKini();if(k===efBar)return;efBar=k;for(const i of slotKini())if(i>=0)efSkilMuat(CLS[P.cls].sk[i][5].id)},2000);
