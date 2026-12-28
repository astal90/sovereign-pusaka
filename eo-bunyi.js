// Muzik dan bunyi asal klien (binaan ujian peribadi). Data: eo-bunyi-data.js, dijana oleh alat/bunyi_klien.py. Dimuat paling akhir.
// Fail dimuat bila diperlukan sahaja; bunyi yang jauh daripada pemain lebih perlahan. Beep sintetik lama diganti dengan bunyi klien yang sepadan.
const BYK={muzik:50,kesan:75},BYF=new Map();
for(const k in BYK)try{const v=localStorage.getItem('sp-'+k);if(v!==null&&v>=0&&v<=100)BYK[k]=+v}catch(e){}
function byKuat(k,v){if(v!==undefined){BYK[k]=v;try{localStorage.setItem('sp-'+k,v)}catch(e){}if(k==='kesan'&&playing)by('klik')}return BYK[k]}
const byMain=()=>[...BYF.values()].reduce((n,L)=>n+L.filter(a=>!a.paused&&!a.ended).length,0);
// satu fail: paling banyak 3 serentak; 90 fail terakhir disimpan dalam ingatan
function byFail(f,v){if(muted||document.hidden||!(v>=.02)||!BYK.kesan)return;let L=BYF.get(f);if(L)BYF.delete(f);else L=[];BYF.set(f,L);let a=L.find(a=>a.paused||a.ended);if(!a){if(L.length>2||byMain()>(FON?10:18))return;a=new Audio('bunyi/'+f+'.mp3');L.push(a)}else a.currentTime=0;
 a.volume=Math.min(1,v*BYK.kesan/100);a.play().catch(()=>{});if(BYF.size>90){const[k,q]=BYF.entries().next().value;BYF.delete(k);for(const a of q){a.pause();a.removeAttribute('src')}}}
const byJarak=o=>!o||o===P?1:Math.max(0,1-dist(o,P)/16)**1.4;
// k: kunci EOBY.ev atau EOBY.ui; o: tempat bunyi; n: bilangan pukulan jika lapisan perlu disebar mengikut pukulan
const byAkhir={};
function by(k,o,v=1,jeda=60,sebar=0){const L=EOBY.ev[EOBY.ui[k]||k];if(!L)return;const t=performance.now();if(t-(byAkhir[k]||-1e9)<jeda)return;byAkhir[k]=t;v*=byJarak(o);if(!(v>=.02))return;L.forEach(([ms,F],i)=>{const f=F[Math.random()*F.length|0],w=ms+(sebar&&i<L.length-1?i*sebar:0);w>0?setTimeout(()=>byFail(f,v),w):byFail(f,v)})}
function bySkil(id,A,t){const s=EOBY.sk[id];if(!s||!A)return;const L=s[0]&&EOBY.ev[s[0]],n=EOKS[id]?.[2]?.n;if(s[0])by(s[0],A,.9,90,n>3&&L?.length>3?1100/n:0);if(s[1])setTimeout(()=>by(s[1],t&&isFinite(t.x)?t:A,.8,90),s[2]||280)}
// ---------- Beep lama: frekuensi mula dan akhir menunjukkan kejadian ----------
const BYB={'1100':'emas','700>1100':'ambil','700>900':'klik','440':'naik','620':'jaya','500>800':'ubat','500>1500':'telur','420>840':'telur','330':'jaya','800':'senjata','900':'jaya','180':'ralat','220':'jaya','520':'jaya','400':'jaya','720':'mesej','420>200':'kuda','240':'kuda','260>560':'kuda'};
beep=function(f,d,ty,v,to){if(!playing)return;const k=BYB[f+'>'+to]||BYB[f];if(k)by(k,null,.8)};
// ---------- Pukulan biasa dan monster ----------
{const a=attack;attack=function(m,s){const r=a(m,s),w=eoWpId();by(EOBY.set[EO_SET[w/1e3|0]]||EOBY.set[0],null,.75);return r}}
const byMon=(m,i,v)=>{const L=EOBY.mon[m.rupa],k=L&&L[i];if(k)by(k,m,v,120)};
{const a=eoMonAI;eoMonAI=function(m,dt){const n=m.an,h=m.byh||0;a(m,dt);if(m.an===1&&n<1)byMon(m,Math.random()*3|0,.7);if(m.hit>h&&!m.dead)byMon(m,3,.55);m.byh=m.hit}}
{const a=monRebah;monRebah=function(m){if(!m.dead)byMon(m,4,.8);return a(m)}}
// ---------- Tapak kaki, tetingkap, mati ----------
const BYT={'gob-decis':'pasir',volcano:'tanah',iceland:'salji',wetland01:'rumput',fenland01:'rumput',island:'pasir',treecity:'rumput'};
const BYW={bag:['beg','begt'],baju:['watak','watakt'],naik:['watak','watakt'],ketua:['misi','misit'],suri:['kedai','tutup'],kompos:['tempa','tutup'],team:['pasukan','pasukant']};
let byO=null,byD=0,byX=null,byY=0,byL=0,byZ=null;
setInterval(()=>{if(!P||!playing)return;if(open!==byO){const w=BYW[open||byO]||['buka','tutup'];by(open?w[0]:w[1],null,.7);byO=open}
 if(!!P.dead!==!!byD){byD=P.dead;if(byD)by((P.cls==='rimbawan'?'matiB':'mati')+(P.sex==='p'?'P':'L'))}
 if(byZ!==z){if(byZ)by('pindah',null,.7);byZ=z;byX=null}
 if(byX!==null&&!P.dead&&!P.jmp){const d=Math.hypot(P.x-byX,P.y-byY);if(d<3&&(byL+=d)>(P.ride?2.6:1.5)){byL=0;P.ride?by('kuda',null,.3,200):by(EOBY.tapak[BYT[z]||'batu'],null,.22,200)}}byX=P.x;byY=P.y},100);
document.addEventListener('click',e=>{if(e.target.closest?.('button,[role=button],[role=tab],[role=checkbox]'))by('klik',null,.5)},true);
// ---------- Muzik ----------
// Kawasan muzik Cronus, Gobi Desert dan Dark Marsh datang daripada jadual klien; lagu bertukar perlahan apabila kawasan berubah.
const BYM={a:null,f:'',v:0,lama:[]};
function byLagu(){if(!playing||!P)return EOBY.mus.masuk[0];const q=EOBY.mus[z];if(!q)return'';const r=q[1].find(r=>P.x>=r[0]&&P.x<r[0]+r[2]&&P.y>=r[1]&&P.y<r[1]+r[3]);return r?r[4]:q[0]}
setInterval(()=>{const on=!muted&&!document.hidden&&BYK.muzik>0,k=BYK.muzik/100*.5,f=on?byLagu():BYM.f;
 if(f!==BYM.calon){BYM.calon=f;BYM.sejak=performance.now()}
 if(f!==BYM.f&&(!BYM.f||performance.now()-BYM.sejak>1500)){if(BYM.a)BYM.lama.push(BYM.a);BYM.f=f;BYM.a=null;if(f){const a=BYM.a=new Audio('bunyi/'+f+'.mp3');a.loop=true;a.volume=0;a.preload='auto'}}
 const a=BYM.a;if(a){if(!on){if(!a.paused)a.pause()}else{if(a.paused)a.play().catch(()=>{});else a.volume=Math.min(k,Math.max(0,a.volume+(k>a.volume?.02:-.05)))}}
 BYM.lama=BYM.lama.filter(q=>{const v=q.volume-.03;if(v>0&&on){q.volume=v;return 1}q.pause();q.removeAttribute('src');return 0})},150);
