// Eudemon Compose (binaan ujian peribadi): kadar tumbuh, atribut permulaan, bintang, Luck, reborn dan tab komposisi. Berasingan daripada Forge peralatan.
// Syarat level, bangsa, evolusi, had dan mesej datang dari teks klien EO (StrRes.ini). Klien TIDAK menyimpan formula kenaikan, peluang atau kos:
// semuanya nilai ujian dalam eo-balance.js. Data baharu disimpan dalam q.eo; q.s (bintang lama, 0 hingga 5) dikekalkan supaya game awam masih membacanya.
const ATR=['HP','Min P-Atk','Max P-Atk','P-Def','Min M-Atk','Max M-Atk','M-Def'],ATR_L=[13,2.34,2.86,1.3,2.34,2.86,1.3],ATR_M=[30,5.4,6.6,3,5.4,6.6,3],SEMUA_A=[0,1,2,3,4,5,6],utamaA=q=>euUtama(q.k),subA=q=>SEMUA_A.filter(i=>!utamaA(q).includes(i));
const KTAB={main:'Main Attribute',sub:'Sub-Attribute',init:'Initial',batu:'Luck',luck:'Compose Luck',star:'Star'};
// ---------- Data pet ----------
const _pSah=new WeakSet(),purata=l=>l.reduce((a,v)=>a+v,0)/l.length,bundar=v=>Math.round(v*10)/10;
function benih(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// g dan i ialah mata bagi setiap atribut (100 mata = kuasa satu bintang). Sebaran dalam pasangan sahaja, jadi kuasa pet lama tidak berubah.
function sebar(m,r,n){const a=(r()*2-1)*n,b=(r()*2-1)*n,c=(r()*2-1)*n;return[m,m-a,m+a,m-c,m-b,m+b,m+c].map(bundar)}
const luckMula=r=>Math.round(bal('luck.min')+(bal('luck.max')-bal('luck.min'))*r());
function petEo(q){let e=q.eo;if(e&&e.s===q.s&&_pSah.has(e))return e;const s=Math.min(BINTANG,Math.max(0,+q.s||0)),N=v=>Number.isFinite(v);
 if(!e||!Array.isArray(e.g)||e.g.length!==7||!e.g.every(N)||!Array.isArray(e.i)||e.i.length!==7||!e.i.every(N)){const r=benih(q.id);e=q.eo={g:sebar(s*100,r,20),i:sebar(s*100,r,30),l:luckMula(r),r:0,m:0,p:0,d:{}}}
 else{for(const k of['l','r','m','p'])if(!N(e[k])||e[k]<0)e[k]=0;if(!e.d||typeof e.d!=='object')e.d={};if(N(e.s)&&s>e.s){const t=(s-e.s)*100;e.g=e.g.map(v=>bundar(v+t));e.i=e.i.map(v=>bundar(v+t))}} // bintang bertambah di game awam
 q.s=s;e.s=s;_pSah.add(e);return e}
// Star Points = purata kadar tumbuh + mata reborn (teks klien 200315: 100 mata = 1 bintang, 100 reborn = 1 bintang)
const petTitik=q=>{const e=petEo(q);return Math.max(0,purata(e.g))+e.r*bal('cmp.reborn')},UXO='1071980';
const petLama=q=>{const e=petEo(q);e.s=q.s=Math.min(BINTANG,Math.floor(petTitik(q)+1e-6)/100)};
petBintang=q=>Math.floor(petTitik(q)/10+1e-6)/10;
bintang=q=>Math.floor(petTitik(q)/100+1e-6);
const petGR=(q,i)=>euBentuk(q.k)[i]*ATR_L[i]*(1+BINTANG_KUASA*petEo(q).g[i]/100),petMula=(q,i)=>euBentuk(q.k)[i]*ATR_M[i]*(1+BINTANG_KUASA*petEo(q).i[i]/100);
// Bentuk spesies (euBentuk) datang dari had kadar tumbuh klien; cara ia dipakai di sini ialah peraturan kita.
// Kuasa = (atribut permulaan + kadar tumbuh x level) x spesies x evolusi x map
function petDaya(q,asas,lv,idx,m=z){const e=petEo(q),f=l=>1+BINTANG_KUASA*purata(idx.map(i=>l[i]))/100;return(asas*f(e.i)+q.lv*lv*f(e.g))*purata(idx.map(i=>euBentuk(q.k)[i]))*(1+.35*(q.ev||0))*(petKuat(q,m)?UNSUR_KUAT:1)}
petPow=q=>{const s=bal('pet.magic');a=petDaya(q,6,2.6,[1,2]),b=petDaya(q,6,2.6,[4,5]);return Math.max(a,b)+Math.min(a,b)*s};
const petGabung=q=>({atk:petPow(q)*.8,def:petDaya(q,3,1.3,[3,6]),hp:petDaya(q,30,13,[0])});
function petLahir(q){const r=()=>eoRawak(),m=r()*bal('pet.roll');q.eo={g:sebar(m,r,20),i:sebar(m,r,30),l:luckMula(r),r:0,m:0,p:0,d:{},s:0};q.s=0;_pSah.add(q.eo);petLama(q);return q}
const petPantas=q=>q.lv<petEo(q).p?bal('cmp.regain'):1;
const petHari=q=>{const e=petEo(q),h=eoHari();if(e.d.h!==h)e.d={h,s:0,b:0};return e.d};
// ---------- Syarat: satu senarai untuk paparan dan untuk transaksi ----------
const universal=(a,b)=>b.k===UXO&&a.k!==UXO&&!!bal('cmp.univ');
const samaUnsur=(a,b)=>a.u===b.u||!!bal('cmp.thunder')&&(a.u==='petir'||b.u==='petir');
const kpLalu=(r,f)=>r?.then?r.then(f):f(r); // jawapan server ialah Promise
const kiniGabung=q=>P.merge?.d===q;
function syaratUtama(t,a,sup){const e=petEo(a),s=petBintang(a),L=[],t1=(x,ok)=>L.push([x,!!ok]);
 if(t==='star'){t1('Level '+KOMPOS_LV+' or higher',a.lv>=KOMPOS_LV);t1('Below '+BINTANG+' stars',s<BINTANG);return L}
 if(t==='batu'){t1('Luck '+bal('luck.from')+' to '+(bal('luck.super')-1)+' (now '+e.l+')',e.l>=bal('luck.from')&&e.l<bal('luck.super'));t1('Not merged with you',!kiniGabung(a));return L}
 const tinggi=s>=bal('cmp.high'),lv=t!=='main'?bal('cmp.special'):sup?bal('cmp.superLv'):tinggi?bal('cmp.mainHigh'):bal('cmp.main');
 t1('Main: level '+lv+'+'+(t==='main'&&tinggi&&!sup?' (high quality)':''),a.lv>=lv);
 if(bal('cmp.ev'))t1('Main: evolved '+(bal('cmp.ev')>1?'twice':'once'),(a.ev||0)>=bal('cmp.ev'));if(t==='main')t1('Main: has a main attribute',utamaA(a).length);
 if(t==='luck'){t1('Main: evolved and reborn',(a.ev||0)>0&&e.r>0);t1('Main: Luck below '+bal('luck.top'),e.l<bal('luck.top'))}
 if(sup){t1('Main: '+bal('cmp.superStar')+'+ stars',s>=bal('cmp.superStar'));t1('Today: '+petHari(a).s+' of '+bal('cmp.superDay')+' used',petHari(a).s<bal('cmp.superDay'))}
 if(e.r>=bal('cmp.maxReborn'))t1('Main: below '+bal('cmp.maxReborn')+' rebirths',0);if(t==='main'&&s>=bal('cmp.maxStar'))t1('Main: below '+bal('cmp.maxStar')+' stars',0);if(kiniGabung(a))t1('Main: not merged with you',0);return L}
function syaratMinor(t,a,b,sup){const L=[],t1=(x,ok)=>L.push([x,b?!!ok:null]),e=b&&petEo(b),A=a&&petEo(a),un=a?a.u==='petir'&&bal('cmp.thunder')?'any':EN.unsur[a.u]+(bal('cmp.thunder')&&a.u!=='petir'?' or Thunder':''):'same as main';
 if(t==='batu')return L;
 t1('Minor: '+(a?EN.pet[a.k]:'same kind')+', '+un,b&&b!==a&&(universal(a,b)||b.k===a.k&&(t==='star'?(a.u===b.u||a.u==='petir'||b.u==='petir'):samaUnsur(a,b))));if(a&&bal('cmp.univ')&&a.k!==UXO)L.at(-1)[0]+=', or Universal XO';const lv=t==='star'?KOMPOS_LV:sup?bal('cmp.superLv'):bal('cmp.minor');t1('Minor: level '+lv+'+',b&&b.lv>=lv);if(t!=='star'&&bal('cmp.ev'))t1('Minor: evolved '+(bal('cmp.ev')>1?'twice':'once'),b&&(b.ev||0)>=bal('cmp.ev'));
 if(t==='sub')t1('Minor: one sub-attribute higher',b&&subA(a).some(i=>e.g[i]>A.g[i]));if(t==='init')t1('Minor: one initial attribute higher',b&&ATR.some((_,i)=>e.i[i]>A.i[i]));if(t==='luck')t1('Minor: higher Luck'+(a?' than '+A.l:''),b&&e.l>A.l);
 if(sup)t1('Minor: '+bal('cmp.superStar')+'+ stars',b&&petBintang(b)>=bal('cmp.superStar'));
 t1('Minor: resting',b&&!P.on.includes(b.id)&&!kiniGabung(b));if(b&&kstAda(b.id))t1('Minor: not a Knight',0);return L}
// ---------- Kiraan ----------
const peluangKompos=(a,aid)=>aid==='clover'?1:Math.min(1,bal('cmp.chance')+petEo(a).m*bal('cmp.mark'));
const titikKompos=(a,b,aid,sup,roll)=>(bal('cmp.base')+bal('cmp.share')*petTitik(b))*(aid==='clover'?bal('cmp.rollMax'):roll)*(aid==='akar'?bal('cmp.root'):1)*(sup?bal('cmp.superMul'):1)*(1+petEo(a).l*bal('luck.gain'));
// Pertumbuhan mengikut atribut utama spesies: atribut utama mendapat bahagian cmp.focus kali lebih besar. Purata kenaikan tetap n mata.
const tumbuh=(q,n)=>{const u=utamaA(q),w=bal('cmp.focus'),s=n*7/(7+(w-1)*u.length);return petEo(q).g.map((v,i)=>bundar(v+s*(u.includes(i)?w:1)))};
const batuLuck=a=>petEo(a).l<bal('luck.violet')?VS:SVS;
const lahirSemula=(q,n=1)=>{const e=petEo(q);e.p=Math.max(e.p,q.lv);q.lv=1;q.xp=0;e.r=Math.min(bal('cmp.maxReborn'),e.r+n)};
const petRingkas=q=>{const e=petEo(q);return{lv:q.lv,b:petTitik(q),r:e.r,l:e.l,g:ATR.map((_,i)=>petGR(q,i)),i:ATR.map((_,i)=>petMula(q,i)),k:petPow(q)}};
// Satu transaksi: sahkan syarat, ambil bahan, tukar pet. Ralat apa pun mengembalikan pet, bahan dan emas seperti asal.
function eoKompos(t,aId,bId,aid,sup,tok){let h=null,A=null;sup=t==='main'&&sup;
 const r=eoTx('Eudemon '+(sup?'Super':KTAB[t])+' composing',tok,e=>{eoJika(KTAB[t],'Unknown composing');const a=P.pets.find(q=>q.id===aId),b=t==='batu'?null:P.pets.find(q=>q.id===bId);eoJika(a,'Choose the main eudemon first');eoJika(b||t==='batu','Choose the minor eudemon first');
  for(const[m,ok]of[...syaratUtama(t,a,sup),...syaratMinor(t,a,b,sup)])eoJika(ok,'Requirement not met. '+m);
  const x=petEo(a),dulu=petRingkas(a),emas=t==='star'||t==='batu'?0:bal('cmp.gold');eoJika(P.gold>=emas,'Not enough gold');P.gold-=emas;let ok=1,msg='';A=a;
  if(t==='main'||t==='star'){eoJika(!aid||aid==='akar'||aid==='clover'&&t==='main','This material cannot be used here');if(aid==='akar'){eoJika(P.it.akar>0,'No Root Wood left');P.it.akar--}if(aid==='clover')eoGuna(e,CLOVER)}
  const buang=()=>{P.pets.splice(P.pets.indexOf(b),1);P.on=P.on.filter(i=>i!==b.id)};
  if(t==='star'){const n=Math.min(BINTANG*100-petTitik(a),(aid==='akar'?KOMPOS_AKAR:KOMPOS_TAMBAH)*100);x.g=x.g.map(v=>bundar(v+n));x.i=x.i.map(v=>bundar(v+n));buang();msg=enPet(a)+' is now ★'+perpuluhan(purata(x.g)/100)}
  else if(t==='batu'){const id=batuLuck(a);eoGuna(e,id);ok=eoRawak()<bal(id===VS?'luck.vc':'luck.sc');if(ok){x.l=Math.min(bal('luck.top'),x.l+bal('luck.step'));msg='Luck increased to '+x.l}else{x.p=Math.max(x.p,a.lv);a.lv=1;a.xp=0;msg='Failed. '+enPet(a)+' went back to level 1.'}}
  else if(eoRawak()>=peluangKompos(a,aid)&&t==='main'){ok=0;for(const q of[a,b]){lahirSemula(q);petEo(q).m++}msg='The composing failed, but both eudemons were reborn and gained 1 mark.'}
  else{const roll=bal('cmp.rollMin')+(bal('cmp.rollMax')-bal('cmp.rollMin'))*eoRawak(),y=petEo(b),gerak=(l,m,idx)=>l.map((v,i)=>idx.includes(i)&&m[i]>v?bundar(v+(m[i]-v)*bal('cmp.move')):v);
   if(t==='main'){const n=Math.min(titikKompos(a,b,aid,sup,roll),bal('cmp.maxStar')*100-petTitik(a));x.g=tumbuh(a,n);x.m=0;if(sup)petHari(a).s++;msg="The eudemon's star points increased by "+Math.round(n)}
   if(t==='sub'){x.g=gerak(x.g,y.g,subA(a));msg='The sub-attributes are higher now'}if(t==='init'){x.i=gerak(x.i,y.i,[0,1,2,3,4,5,6]);msg='The initial attributes are higher now'}
   if(t==='luck'){x.l=Math.min(bal('luck.top'),x.l+Math.max(1,Math.round((y.l-x.l)*bal('cmp.move'))));msg='Luck increased to '+x.l}
   buang();lahirSemula(a)}
  petLama(a);if(!ok&&b&&P.pets.includes(b))petLama(b);h=[dulu,petRingkas(a)];return[ok?1:0,msg]});
 if(r.ok){syncPets();petbar();skillbar();burst(P.x,P.y,UNSUR[A.u].c,40,50);r.h=h}return r}
function eoSuperRebirth(aId,tok){let h=null;const r=eoTx('Eudemon Super Rebirth',tok,e=>{const a=P.pets.find(q=>q.id===aId);eoJika(a,'Choose the main eudemon first');const x=petEo(a),d=petHari(a),n=bal('cmp.rbTimes'),dulu=petRingkas(a);eoJika(!kiniGabung(a),'Separate from this eudemon first');eoJika(petBintang(a)>=bal('cmp.rbStar'),'Your eudemon needs to reach '+bal('cmp.rbStar')+' stars');eoJika(d.b<bal('cmp.rbDay'),'Super Rebirth was already used today');eoJika(x.r+n<=bal('cmp.maxReborn'),'The available reborn times of your eudemon are less than '+n);eoJika(e.ep>=bal('cmp.rbEP'),'You need '+bal('cmp.rbEP')+' EP');e.ep-=bal('cmp.rbEP');d.b++;const t=Math.min(n*bal('cmp.rbPoint'),bal('cmp.maxStar')*100-petTitik(a));x.g=tumbuh(a,t);lahirSemula(a,n);petLama(a);h=[dulu,petRingkas(a)];return[1,'Reborn '+n+' times. Star points increased by '+Math.round(petTitik(a)-dulu.b)]});if(r.ok){syncPets();petbar();r.h=h}return r}
// kompos() lama: tab Star, dipanggil oleh kod lain dan ujian
kompos=(q,o,akar)=>{const r=eoKompos('star',q?.id,o?.id,akar?'akar':'',0);return r.ok&&r.m[0]?1:0};
// ---------- Paparan ----------
const gr1=v=>v.toFixed(2);
function jadualAtr(o,A,B,mula){const t=uiEl('div','ktb',o),r=(a,b,c,k='')=>{const d=uiEl('div',k,t);uiEl('span','',d,a);uiEl('b','',d,b);uiEl('b','',d,c)};r(mula?'Initial':'Growth rate','Main','Minor','kth');ATR.forEach((n,i)=>{const f=mula?petMula:petGR,a=f(A,i),b=B&&f(B,i);r(n,gr1(a),B?gr1(b):'',(B&&b>a?'tg ':'')+(utamaA(A).includes(i)?'ut':'sb'))});return t}
function hasilKompos(r,A){if(!r.h)return;const[a,b]=r.h,o=[];kesanBintang(a.b,b.b);const t=(n,x,y,f=v=>v)=>{if(f(x)!==f(y))o.push(n+': '+f(x)+' → '+f(y))};t('Stars',a.b,b.b,v=>perpuluhan(Math.floor(v/10+1e-6)/10));t('Level',a.lv,b.lv);t('Reborn',a.r,b.r);t('Luck',a.l,b.l);ATR.forEach((n,i)=>t(n+' growth',a.g[i],b.g[i],gr1));ATR.forEach((n,i)=>t(n+' initial',a.i[i],b.i[i],gr1));const p=petEo(A).p;
 butirTengah('p:'+A.k+':'+stage(A),r.m[0]?'Composing complete':'Composing failed',r.m[0]?'#9ff0b0':'#ff9a86',[r.m[1]+'.'.repeat(r.m[1].endsWith('.')?0:1),...o,A.lv<p?'It gains '+perpuluhan(bal('cmp.regain'))+'x EXP until it is back at level '+p+'.':''],[])}
// Naik bintang: warna ikut julat starupinfo.ini klien (21 hingga 30 hijau, 31 hingga 40 kuning, 41 hingga 50 merah, 51 ke atas ungu)
const warnaBintang=s=>s>=51?'#d58af2':s>=41?'#ff8a72':s>=31?'#ffe07a':s>=21?'#7fe59a':'';
function kesanBintang(a,b){const s=Math.floor(b/100);if(s<=Math.floor(a/100))return;const c=warnaBintang(s)||'#fff0c0';fx.push({ring:1,x:P.x,y:P.y,r:s>20?4:3,c,t:0,l:s>20?1.3:.9});burst(P.x,P.y,c,s>20?70:30);beep(520,.5,'sine',.07,1560)}
function butirTengah(...a){butir(...a);const pn=$('panel'),b=$('butir'),v=Math.min(pn.clientHeight||1e4,innerHeight);b.style.inset='0 0 auto';b.style.top=Math.max(4,pn.scrollTop+(v-b.offsetHeight)/2)+'px'}
let kpT='main',kpAid='',kpSup=0;
komposUI=function(baru){open='kompos';if(baru){kpA=kpB=null;kpAid='';kpSup=0}
 const pn=$('panel'),ada=pn.classList.contains('kompos'),lama=ada?pn.scrollTop:0,{d,di,btn,teks}=tetingkap('kompos','kompos',1122,1402);pn.scrollTop=lama;const e=eo(),tk=eoTk();
 const cari=i=>P.pets.find(q=>q.id===i),A=cari(kpA);if(!A)kpA=kpB=null;let B=kpT==='batu'?null:cari(kpB);if(B===A)B=null;if(!B)kpB=null;if(kpT!=='main')kpSup=0;
 const punya={akar:P.it.akar||0,clover:e.it[CLOVER]||0};if(kpAid&&(!punya[kpAid]||kpT==='star'&&kpAid==='clover'||!['main','star'].includes(kpT)))kpAid='';
 btn(994,118,82,82,'Close',shut);
 for(const[x,y,w,h,k]of[[90,262,480,68,'main'],[581,262,457,68,'sub'],[96,343,231,56,'init'],[339,343,221,56,'batu'],[572,343,242,56,'luck'],[825,343,212,56,'star']]){const b=btn(x,y,w,h,KTAB[k],()=>{kpT=k;kpB=null;komposUI()},'ktab'+(k===kpT?' on':''));b.textContent=KTAB[k];b.setAttribute('aria-pressed',k===kpT)}
 // kiri: pet utama dan jadual atribut
 if(A){const x=petEo(A),b=btn(100,444,382,120,'Change the main eudemon',()=>{kpA=kpB=null;komposUI()},'sl kma'),c=uiEl('canvas','',b);c.width=c.height=192;ikonKe(c,'p:'+A.k+':'+stage(A));const n=uiEl('span','',b);uiEl('b','',n,enPet(A)).style.color=UNSUR[A.u].c;uiEl('small','',n,'★'+perpuluhan(petBintang(A))+'  Lv '+A.lv);uiEl('small','',n,'Reborn '+x.r+'  Luck '+x.l+(x.m?'  Mark '+x.m:''));jadualAtr(di(uiEl('div','',d),104,570,374,272),A,B,kpT==='init')}
 else teks(120,560,342,160,'Choose the main eudemon below','kpt');
 // kanan: syarat dan jangkaan
 const kn=di(uiEl('div','ksr',d),530,482,508,kpT==='main'?316:376),baris=(s,ok)=>uiEl('div',ok===null||ok===undefined?'':ok?'ok':'tk',kn,s);const SA=A?syaratUtama(kpT,A,kpSup):[],SB=syaratMinor(kpT,A,B,kpSup),siap=A&&(B||kpT==='batu')&&[...SA,...SB].every(v=>v[1]);
 if(!A)baris({main:'Raises the growth rate. The main attributes of the eudemon grow the most.',sub:'Raises sub-attributes where the minor is higher.',init:'Raises initial attributes where the minor is higher.',batu:'A Violet Stone may raise Luck. If it fails, the eudemon goes back to level 1.',luck:'Raises Luck with a minor eudemon that has more Luck.',star:'Quick composing from level '+KOMPOS_LV+', up to '+BINTANG+' stars. The level stays the same.'}[kpT]).className='kin';
 for(const[s,ok]of[...SA,...SB])baris(s,ok);
 if(A){let j='';if(kpT==='main'&&B)j='Star Points +'+Math.round(titikKompos(A,B,kpAid,kpSup,bal('cmp.rollMin')))+(kpAid==='clover'?'':' to +'+Math.round(titikKompos(A,B,kpAid,kpSup,bal('cmp.rollMax'))))+', success '+Math.round(peluangKompos(A,kpAid)*100)+'%';if(kpT==='star')j='★'+perpuluhan(petBintang(A))+'  →  ★'+perpuluhan(Math.min(BINTANG,petBintang(A)+(kpAid==='akar'?KOMPOS_AKAR:KOMPOS_TAMBAH)));if(kpT==='batu')j='Success '+Math.round(bal(batuLuck(A)===VS?'luck.vc':'luck.sc')*100)+'%, Luck +'+bal('luck.step');if(j)baris(j).className='kjk';if(!['batu','star'].includes(kpT)&&bal('cmp.gold'))baris('Cost: '+enNo(bal('cmp.gold'))+' gold',P.gold>=bal('cmp.gold'));if(kpT==='main'&&petBintang(A)>=bal('cmp.rbStar')){const b=uiEl('button','ksb',kn,'Super Rebirth: '+bal('cmp.rbEP')+' EP');b.onclick=()=>butirTengah('p:'+A.k+':'+stage(A),'Super Rebirth?',UNSUR[A.u].c,[enPet(A)+' gains '+bal('cmp.rbTimes')+' rebirths and '+bal('cmp.rbTimes')*(bal('cmp.rbPoint')+bal('cmp.reborn'))+' Star Points, and goes back to level 1.','Cost: '+bal('cmp.rbEP')+' EP. You have '+enNo(e.ep)+'. Once a day.'],[['Yes, rebirth',()=>kpLalu(eoSuperRebirth(A.id,tk),r=>{if(open!=='kompos')return r.m&&toast(r.ok?r.m[1]:r.m);komposUI();r.ok?hasilKompos(r,A):r.m&&toast(r.m)})]])}}
 if(kpT==='main'){const s=btn(856,802,184,52,'Super Composing',()=>{kpSup=kpSup?0:1;komposUI()},'ksn');s.setAttribute('aria-pressed',!!kpSup);uiEl('i','',s,kpSup?'✓':'');uiEl('span','',s,'Super')}
 // jalur tengah: pet kedua dan bahan
 teks(98,884,676,74,kpT==='batu'?'Stone: '+(A?EOI[batuLuck(A)][0]:'Violet Stone'):B?'Minor: '+enPet(B)+' '+EN.unsur[B.u]+' ★'+perpuluhan(petBintang(B))+' (Lv '+B.lv+')':'Minor: ','kgn');
 const guna=()=>{const L=kpT==='star'?['akar']:['akar','clover'],s=['',...L.filter(k=>punya[k]>0)];if(s.length<2)return toast(kpT==='star'?'No Root Wood left. Buy it from Mother Suri or defeat monsters.':'No Root Wood or Eudemon Clover left. Clovers are sold in the Mall for EP or gold.');kpAid=s[(s.indexOf(kpAid)+1)%s.length];komposUI()};
 if(['main','star'].includes(kpT)){const k=kpAid||(kpT==='star'?'akar':'clover'),b=btn(785,886,72,72,'Composing material',guna,'sl akr'+(kpAid?' on':'')),c=uiEl('canvas','',b);c.width=c.height=128;ikonKe(c,k==='akar'?'akar':eoIkon(CLOVER));uiEl('span','n',b,punya[k]);btn(867,900,184,46,'Change material',guna,'kak'+(kpAid?' on':'')).textContent=kpAid?(kpAid==='akar'?'Root Wood ✓':'Clover ✓'):'No material'}
 if(kpT==='batu'){const id=A?batuLuck(A):VS,b=btn(785,886,72,72,EOI[id][0],()=>mallUI('Stones'),'sl akr on'),c=uiEl('canvas','',b);c.width=c.height=128;ikonKe(c,eoIkon(id));uiEl('span','n',b,e.it[id]||0);btn(867,900,184,46,'Open the Mall',()=>mallUI('Stones'),'kak').textContent='Get stones'}
 // bawah: senarai pilihan. Yang belum layak kekal kelihatan, dengan sebabnya
 const l=di(uiEl('div','klt',d),84,990,960,238),layak=q=>A?syaratMinor(kpT,A,q,kpSup).every(v=>v[1]):syaratUtama(kpT,q,kpSup).every(v=>v[1]),C=P.pets.filter(q=>q!==A&&(!A||q.k===A.k||universal(A,q))).map(q=>[q,layak(q)]).sort((a,b)=>b[1]-a[1]||(A?petBintang(a[0])-petBintang(b[0])||a[0].lv-b[0].lv:petBintang(b[0])-petBintang(a[0])||b[0].lv-a[0].lv));
 if(!(A&&kpT==='batu'))for(const[q,ok]of C){const b=uiEl('button','kpp'+(q.id===kpB?' on':'')+(ok?'':' tl'),l);b.title=enPet(q)+' '+EN.unsur[q.u]+' level '+q.lv;b.onclick=()=>{const t=l.scrollTop;if(A)kpB=q.id===kpB?null:q.id;else kpA=q.id;komposUI();if(A)pn.querySelector('.klt').scrollTop=t};const c=uiEl('canvas','',b);c.width=c.height=112;ikonKe(c,'p:'+q.k+':'+stage(q));uiEl('b','',b,enPet(q)).style.color=UNSUR[q.u].c;uiEl('small','',b,EN.unsur[q.u]+' Lv'+q.lv);uiEl('small','',b,'★'+perpuluhan(petBintang(q))+' R'+petEo(q).r+' L'+petEo(q).l)}
 if(!l.children.length)uiEl('p','',l,A&&kpT==='batu'?'Luck composing with a stone needs no minor eudemon.':A?'You have no other '+EN.pet[A.k]+' to use as the minor eudemon.':'You have no eudemon yet. Hatch an egg first.');
 btn(410,1258,302,80,'Compose',()=>{if(!siap){const g=[...SA,...SB].find(v=>v[1]===false);return toast(!A?'Choose the main eudemon first':!B&&kpT!=='batu'?'Choose the minor eudemon first':'Requirement not met. '+(g?.[0]||''))}
  const w=[];if(B)w.push(enPet(B)+' '+EN.unsur[B.u]+' (Lv '+B.lv+', ★'+perpuluhan(petBintang(B))+') will be gone for good if it succeeds.');if(B&&petTitik(B)>100)w.push('The Star Point of the minor eudemon is over 100.');if(B&&petTitik(B)>petTitik(A))w.push('The minor eudemon is higher in quality than the main one.');if(kpT==='batu')w.push('If it fails, '+enPet(A)+' goes back to level 1.');else if(kpT!=='star')w.push(enPet(A)+' will be level 1 again and its attributes will be adjusted. Reborn +1.');
  if(kpAid)w.push('Uses 1 '+(kpAid==='akar'?'Root Wood':'Eudemon Clover')+'.');if(kpT==='batu')w.push('Uses 1 '+EOI[batuLuck(A)][0]+'.');
  butirTengah(B?'p:'+B.k+':'+stage(B):eoIkon(batuLuck(A)),'Compose now?',UNSUR[A.u].c,w,[['Yes, compose',()=>kpLalu(eoKompos(kpT,A.id,B?.id,kpAid,kpSup,tk),r=>{if(!r.ok&&!r.m)return;if(r.ok&&!P.pets.some(q=>q.id===kpB))kpB=null;beep(r.ok&&r.m[0]?400:180,.6,r.ok&&r.m[0]?'sine':'square',.07,r.ok&&r.m[0]?1400:90);if(open!=='kompos')return toast(r.ok?r.m[1]:r.m);komposUI();r.ok?hasilKompos(r,A):toast(r.m)})]])})};
// Kad Detail Eudemon: baris tambahan
let petButir=q=>{const e=petEo(q);return['Reborn '+e.r+', Luck '+e.l+', Star Points '+Math.round(petTitik(q))+(e.m?', Mark '+e.m:'')+'.','Growth per level: HP '+gr1(petGR(q,0))+', P-Atk '+gr1(petGR(q,1))+' - '+gr1(petGR(q,2))+', P-Def '+gr1(petGR(q,3))+', M-Atk '+gr1(petGR(q,4))+' - '+gr1(petGR(q,5))+', M-Def '+gr1(petGR(q,6))+'.','Initial: HP '+gr1(petMula(q,0))+', P-Atk '+gr1(petMula(q,1))+' - '+gr1(petMula(q,2))+', P-Def '+gr1(petMula(q,3))+', M-Atk '+gr1(petMula(q,4))+' - '+gr1(petMula(q,5))+', M-Def '+gr1(petMula(q,6))+'.',q.lv<e.p?'Regaining power: '+perpuluhan(bal('cmp.regain'))+'x EXP until level '+e.p+'.':'']};
balMula();
