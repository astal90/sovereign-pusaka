// Pertarungan class Chronicles (binaan ujian peribadi): skill, kesan, badan ikut baju besi, gerakan ikut senjata dan pilihan class.
// Dimuat selepas skrip utama dan tetingkap, sebelum online.js. Data: eo-kelas.js. Kekuatan skill ialah nilai ujian sementara dalam Game Balance > Skills.
// ---------- Badan ikut baju besi ----------
WEAP.eo=()=>[]; // senjata EO ialah mesh sendiri
const EOBD={};
function eoBadanTiba(id,H){const q=EOBD[id];if(!q||q.siap)return;const X=q.X;H.eo=1;H.X=X;H.bones=EO_BADAN.tulang[X];q.siap={H,g:heroDecode(H),m:new T3.MeshStandardMaterial({map:q.t,roughness:.8,alphaTest:.4,side:T3.DoubleSide})};
 for(const r of rigs.values())if(r.bdTunggu===id)r.kk='';for(const f of q.f.splice(0))f()}
// Digit pertama id badan: 1 lelaki, 2 perempuan, 7 dan 8 rangka Star Guardian sendiri.
const eoBdX=id=>({2:'F',7:'S',8:'T'})[String(id)[0]]||'M';
function eoBadanMuat(id,f){let q=EOBD[id];if(!q){const X=eoBdX(id);q=EOBD[id]={X,f:[],n:0};const muat=()=>{const s=document.createElement('script');s.src='badan/'+id+'.js';s.onload=()=>s.remove();s.onerror=()=>{s.remove();if(q.n++<4)setTimeout(muat,3e3*q.n)};document.head.append(s)};q.t=new T3.TextureLoader().load('badan/'+id+'.webp');q.t.flipY=false;q.t.encoding=T3.sRGBEncoding;q.t.anisotropy=4;muat()}if(q.siap)return q.siap;if(f)q.f.push(f);return null}
const eoBadanId=o=>o.bd&&typeof EO_BADAN!=='undefined'?EO_BADAN.peta[o.sex==='p'?'F':'M'][o.bd]||'':'';
let eoBadan=o=>{const id=eoBadanId(o);return id?eoBadanMuat(id):null};
{const a=eoLook;eoLook=()=>{const r=a(),i=P?.it?.eo&&eo().eq.armor;if(i)r.bd=Math.floor(i.id/10)*10;else if(EO_RUPA_ASAS[P.cls])r.bd=EO_RUPA_ASAS[P.cls];return r}}
// Star Guardian ada rangka sendiri, jadi badan asasnya ialah baju permulaannya. Baju Archer paling rendah dalam klien perlu Lv 15 (138000), jadi sebelum itu jubah itu ditunjukkan sebagai rupa sahaja: tiada barang, tiada statistik.
const EO_RUPA_ASAS={starguardian:336300,rimbawan:138000};
{const a=heroBody;heroBody=function(o){const r=a(o),id=eoBadanId(o);if(id&&!EOBD[id]?.siap)r.bdTunggu=id;return r}}
// ---------- Rupa kesan ikut warna class ----------
for(const k in EOKL){const c=[EOKL[k][8],EOKL[k][9]];SKFX['eo_'+k+'_a']={c,rune:0,aura:.6,wave:1,pil:0,pt:['spin'],sh:2,d:.9};SKFX['eo_'+k+'_x']={c,rune:1.3,aura:1.2,wave:2,pil:1,pt:['spin','ember'],sh:7,d:1.6};SKFX['eo_'+k+'_b']={c,rune:1,aura:.7,wave:1,pil:1,pt:['rise','star'],sh:0,d:1.4,buff:1};EF3['eo_'+k+'_a']=EF3.tebas;EF3['eo_'+k+'_x']=EF3.ribut||EF3.hentak;EF3['eo_'+k+'_b']=EF3.angin}
// ---------- Senarai skill dan petak F1 hingga F4 ----------
// P.sk ikut turutan CLS[..].sk: {id, lv, xp, s}. lv 0 = belum dipelajari. s = petak pilihan pemain (1 hingga 4). Petak yang tidak dipilih kekal kosong.
// Tahap, EXP, level watak dan kos MP bagi setiap tahap datang dari klien (EOK[..][9]).
const skTahap=(o,lv)=>o.tk?.[Math.max(1,lv)-1]||[0,0,0,0,0,0],skMaks=s=>s[5].tk?.length||1;
function skTk(o,lv){const r=skTahap(o,lv),a=skTahap(o,1),k=r[0]&&a[0]?r[0]/a[0]:1;return{k,pc:o.pc*k,fl:r[1]>5?r[1]:0,mp:o.xp?0:r[2],p:r[3]>0&&r[3]<100?r[3]/100:o.p,exp:o.tf?Math.round(r[4]*bal('skill.tfExp')):r[4],lv:o.tf?tfLv(r[5]):r[5]}}
// Thousand Faces: klien tiada level dan EXP skill, jadi nilai ujian kita didarab dengan Game Balance. Server memakai kiraan yang sama.
const tfLv=v=>v?Math.max(1,Math.min(140,Math.round(v*bal('skill.tfLv')))):0,skLv=s=>s[5].tf?tfLv(s[1]):s[1];
// tg: nilai buff bagi setiap tahap skill
const skO=(o,lv)=>o.tg?{...o,...Object.fromEntries(Object.entries(o.tg).map(([k,a])=>[k,a[Math.max(0,Math.min(a.length,lv)-1)]]))}:o;
const skQ=i=>skTk(CLS[P.cls].sk[i][5],P.sk[i]?.lv||1),skMp=i=>skQ(i).mp;
const skAktif=s=>!['pasif','tiada','nyawa'].includes(s[4]);
function skSusun(cls,sk,lama){const L=CLS[cls].sk,m=new Map((Array.isArray(sk)?sk:[]).filter(q=>q&&q.id).map(q=>[q.id,q]));return L.map(s=>{const q=m.get(s[5].id);return{id:s[5].id,lv:Math.min(skMaks(s),Math.max(0,q?.lv|0)),xp:Math.max(0,+q?.xp||0),...(q?.s>0&&q.s<=N_SK?{s:q.s|0}:{})}})}
const slotBaru=()=>Array(N_SK).fill(-1);let slotK='',slotV=slotBaru();
function slotKini(){const L=CLS[P.cls].sk,k=P.cls+'|'+P.sk.map(q=>(q.s||0)+(q.lv?'':'x')).join('');if(k===slotK)return slotV;slotK=k;const v=slotBaru(),buka=i=>P.sk[i].lv>0&&skAktif(L[i]);P.sk.forEach((q,i)=>{if(q.s&&buka(i)&&v[q.s-1]<0)v[q.s-1]=i});return slotV=v}
// Sekali sahaja untuk watak lama: skill yang dahulu terbuka mengikut level kekal dipelajari, dan petak yang dahulu diisi sendiri kekal di tempatnya.
function skLama(cls,plv,sk){const L=CLS[cls].sk,v=[-1,-1,-1,-1],buka=i=>plv>=L[i][1]&&skAktif(L[i]);sk.forEach((q,i)=>{q.lv=plv>=L[i][1]?Math.min(skMaks(L[i]),Math.max(1,q.lv)):0;if(q.s&&buka(i)&&v[q.s-1]<0)v[q.s-1]=i});
 const sisa=L.map((_,i)=>i).filter(i=>buka(i)&&!v.includes(i)).reverse(),ambil=f=>{const i=sisa.findIndex(f);return i<0?-1:sisa.splice(i,1)[0]};
 if(v[3]<0)v[3]=ambil(i=>L[i][5].xp);const serang=i=>!L[i][5].xp&&['aoe','satu','kombo','proj','hujan','zon','rantai','pedang'].includes(L[i][4]);for(const f of[serang,i=>!L[i][5].xp,()=>true])for(let n=0;n<4;n++)if(v[n]<0)v[n]=ambil(f);sk.forEach(q=>{delete q.s});v.forEach((i,n)=>{if(i>=0)sk[i].s=n+1});return sk}
// Petak dikira 1 hingga N_SK; petak terakhir ialah klik kanan tetikus. Satu skill satu petak atas; petak 1 hingga 9 boleh mengulang skill yang sama.
function slotTulis(i,n){for(const q of P.sk)if(q.s===n)delete q.s;P.sk[i].s=n}
function slotKosong(n){for(const q of P.sk)if(q.s===n+1)delete q.s}
function slotPasang(i,n){slotTulis(i,n);const v=slotKini();if(n-1!==KANAN)sel=n-1;save();skillbar();return v}
function slotBuang(i){delete P.sk[i].s;save();skillbar()}
const slotSk=n=>{const i=slotKini()[n];return i<0?null:CLS[P.cls].sk[i]};
choose=function(n,senyap){const s=slotSk(n);if(!s){if(!senyap)toast('This slot is empty. Drag a skill here from the Skill window.');return 0}if(n!==KANAN)sel=n;BTN.forEach((b,k)=>k<KANAN&&b.e.classList.toggle('sel',k===sel));return 1};
cast=function(c){const m=mobAt(c);let t=m;if(m)P.target=m;else{const d=dist(c,P),q=Math.min(1,7.5/d);t={x:P.x+(c.x-P.x)*q,y:P.y+(c.y-P.y)*q}}if(m&&dist(m,P)>8){toast('Target is too far away');return}const v=slotKini(),i=v[KANAN]>=0?v[KANAN]:v[sel];if(!P.jmp&&i>=0){P.path=[];skill(i,t)}};
// ---------- Ikon skill asal ----------
const skAtlas=new Image();skAtlas.src='ui/eo-skil.webp';
function skIkon(c,n){const f=()=>{const g=c.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(skAtlas,n%12*64,(n/12|0)*64,37,37,0,0,c.width,c.height);g.restore()};skAtlas.complete&&skAtlas.naturalWidth?f():skAtlas.addEventListener('load',f,{once:true})}
{const a=icon;icon=function(g,i,p){if(i>=N_SK)return a(g,i,p);const s=slotSk(i);g.clearRect(0,0,112,112);if(s)skIkon(g.canvas,s[5].ik)};const b=ikonKe;ikonKe=function(c,k){k.startsWith('s:')?skIkon(c,+k.slice(2)):b(c,k)}}
// ---------- Kuasa skill ----------
// Jumlah peratus asal T: 200% pertama dikira penuh, bahagian selebihnya didarab skill.over. Kuasa tetap (contoh 70 magic damage) memakai skala stat yang sama seperti peralatan.
function skKuasa(o,i,pc=o.pc){const q=skTk(o,P.sk[i]?.lv),T=pc*q.k/100,b=bal('skill.over');return{m:(T<=2?T:2+(T-2)*b)*bal(o.xp?'skill.xp':'skill.mul'),f:q.fl*EO_CFG.skala}}
// EXP skill terkumpul sehingga cukup untuk tahap seterusnya; pemain sendiri menekan Upgrade. Kadar EXP setiap guna ialah nilai ujian kita (skill.exp).
skillXp=function(i,n){const s=CLS[P.cls].sk[i],q=P.sk[i];if(!q?.lv||q.lv>=skMaks(s))return;const m=skTk(s[5],q.lv).exp;if(q.xp>=m)return;n*=bal('skill.exp');q.xp=Math.min(m,q.xp+n);if(CUS.on)CUS.skx[q.id]=(CUS.skx[q.id]||0)+n;if(q.xp>=m)toast(s[0]+' can be upgraded. Open the Skill window.')};
const skNaikSyarat=i=>{const s=CLS[P.cls].sk[i],q=P.sk[i];if(!q.lv)return P.lv<skLv(s)?'Requires level '+skLv(s):'';if(q.lv>=skMaks(s))return'This skill has the highest level';const t=skTk(s[5],q.lv);return P.lv<t.lv?'Requires level '+t.lv:q.xp<t.exp?'Not enough skill EXP':''};
let skBelajar=async i=>{const s=CLS[P.cls].sk[i],q=P.sk[i],m=skNaikSyarat(i);if(m)return{ok:0,m};q.lv++;q.xp=0;save();return{ok:1,m:s[0]+(q.lv>1?' reached level '+q.lv:' learned')}};
skBelajar=cuPilih(skBelajar,async i=>{const m=skNaikSyarat(i);if(m)return{ok:0,m};if(!cuV7())return CU_LAMA7;if(Object.keys(CUS.skx).length)await cuSimpan(true);const r=await cuTx('skill',{id:P.sk[i].id});return r.ok?{ok:r.m[0],m:r.m[1]}:r});
async function skTekan(i){const r=await skBelajar(i);if(r.m)(r.ok?hasil:toast)(r.m);if(r.ok){beep(620,.35,'sine',.07,1500);skillbar();if(open==='skill')skillUI()}}
const skCd=(s)=>s[3]*bal('skill.cd');
const skDalam=(x,y,r)=>mobs.filter(q=>!q.dead&&Math.hypot(q.x-x,q.y-y)<=r+.4);
function skPukul(q,d,o,stun){const i=q.slot>=0&&CUS.on?CLS[P.cls].sk.findIndex(s=>s[5].id===o.id):-1;if(i>=0){const K=skKuasa(o,i),p=stats().atk*K.m+K.f;HITK=['s',o.id,p>0?Math.min(20,d/p):1]}hurt(q,d,o.col);HITK=null;if(!efKena(o.id,q))burst(q.x,q.y,SKFX[o.e].c[0],4,40);if(stun&&!q.dead&&q.k!=='raja')q.stun=Math.max(q.stun||0,stun)}
// Kesan skill kini daripada klien (eo-efek.js). Gelang kita hanya menandakan kawasan atau makhluk yang klien tiada kesannya.
const skGelang=(o,x,y,r)=>{if(!efAda(o.id))fx.push({ring:1,x,y,r,c:o.col,t:0,l:.5})};
const skLepas=()=>EO_LEPAS[P.cls]||.25,skNanti=(s,f)=>fx.push({l:s,t:0,done:f});
// Buff yang sedang aktif: P.bf = {id: {t, o}}. P.buff kekal sebagai aura sahaja.
function skBuff(o,t,ik){P.bf||={};P.bf[o.id]={t,o,ik,n:o.elakN||0};P.buff={e:'eo_'+P.cls+'_b',c:o.col};P.buffT=Math.max(P.buffT>0?P.buffT:0,Math.min(t,6))}
const skHidup=k=>P.bf&&Object.values(P.bf).filter(b=>b.t>0&&b.o[k]!==undefined).map(b=>b.o[k])||[];
{const a=stats;stats=function(){const s=a();if(!P.bf&&!P.suis)return s;for(const v of skHidup('atk'))s.atk*=v;for(const v of skHidup('spd'))s.spd*=v;for(const v of skHidup('hpx'))s.hp*=1+v;if(P.suis?.o.atk)s.atk*=P.suis.o.atk;return s}}
{const a=hurt;hurt=function(m,d,c){const k=skHidup('krit')[0];if(k&&Math.random()<.12)d*=1+k;return a(m,d,c)}}
{const a=harm;harm=function(d,sihir){if(P.dead||P.sorok)return;for(const v of skHidup('elak'))if(Math.random()<v){num(P,'Miss','#cfe4ff');return}
 for(const k in P.bf||{}){const b=P.bf[k];if(b.t>0&&b.n>0){b.n--;num(P,'Miss','#cfe4ff');return}}
 for(const v of skHidup('kurang'))d*=1-v;if(P.selamat>T)d*=1-(P.selamatK||0);
 for(const q of P.tot||[])if(q.o.dr)d*=1-q.o.dr;if(P.per>0){const x=Math.min(P.per,d);P.per-=x;d-=x;num(P,'Shield -'+Math.round(x),'#9fd8ff');if(P.per<=0)burst(P.x,P.y,'#9fd8ff',20);if(d<1)return}
 a(d,sihir);if(P.dead&&(P.tot||[]).some(q=>q.o.hidup)){P.tot=P.tot.filter(q=>!q.o.hidup);P.dead=0;P.deadT=0;deadUI(0);P.hp=stats().hp*.2;burst(P.x,P.y,'#8ff0a8',40);toast('Wizard Of Death revived you')}
 if(P.dead){const i=CLS[P.cls].sk.findIndex((s,i)=>s[4]==='nyawa'&&P.sk[i].lv&&!(P.cds[i]>0));if(i>=0){const s=CLS[P.cls].sk[i],n=Math.min(4,P.sk[i].lv-1);P.cds[i]=skCd(s);P.dead=0;P.deadT=0;deadUI(0);P.hp=stats().hp*[.2,.35,.5,.7,1][n];P.selamat=T+9;P.selamatK=[.3,.5,.6,.7,.8][n];burst(P.x,P.y,s[5].col,40);toast(s[0]+' kept you alive')}}}}
{const a=die;die=function(m){a(m);(P.mati||=[]).push({x:m.x,y:m.y,t:T});if(P.mati.length>20)P.mati.shift();const L=CLS[P.cls].sk;if(L.some((s,i)=>s[5].xp&&P.sk[i].lv)&&!(P.xm>=100)){P.xm=Math.min(100,(P.xm||0)+bal('skill.xpKill')*(m.k==='raja'?5:m.el?3:1));if(P.xm>=100)toast('XP is full. Your XP skill is ready!')}}}
// ---------- Skill ----------
// Thousand Faces menyamar: senjata class asal skill itu dipegang seketika (EOK_SJ daripada klien), kemudian payung kembali. Rupa sahaja; statistik tidak berubah.
function tfSamar(id){const w=P.cls==='thousandfaces'&&eoWpId()&&EOK_SJ[id];if(w&&eoSjMesh(w)){P.samar={ew:w,t:T+(EOKS[id][2].n>3?2.05:1.35)};eoAnimMuat(EO_SET[w/1e3|0])}}
{const a=eoLook;eoLook=()=>{const r=a(),s=P?.samar;if(s&&r.ew){if(T<s.t&&P.cls==='thousandfaces'&&!P.dead){r.ew=s.ew;if((s.ew/1e3|0)===460)r.w='busur'}else P.samar=null}return r}}
// i = nombor dalam CLS[..].sk. Pulangkan 1 jika skill benar-benar keluar.
skill=function(i,aim){const s=CLS[P.cls].sk[i];if(!s||P.dead||!P.sk[i].lv||!skAktif(s)||P.cds[i]>0)return 0;const o=skO(s[5],P.sk[i].lv),j=s[4],mpK=skMp(i),st=stats(),kata=m=>{if(!auto)toast(m);return 0};
 if(j==='suis'&&P.suis?.i===i){P.suis=null;P.cds[i]=skCd(s);toast(s[0]+' is off');return 1}
 if(j==='zon'&&o.alam&&P.zon?.some(q=>q.o.alam)){const q=P.zon.find(q=>q.o.alam);if(dist(q,P)>.5&&dist(q,P)<30){P.x=q.x;P.y=q.y;P.path=[];burst(P.x,P.y,o.col,24);P.cds[i]=2;return 1}}
 if(o.xp){if((P.xm||0)<100)return kata('XP is not full yet. Defeat monsters to fill it.')}else if(P.mp<mpK)return kata('Not enough MP');
 if(o.min&&(P.se||0)<o.min)return kata('Not enough Star Energy');
 let t=aim||(P.target&&!P.target.dead?P.target:mobs.filter(m=>!m.dead).sort((a,b)=>dist(a,P)-dist(b,P))[0]);const jr=o.jr||8;
 if(['satu','kombo','rantai','pedang'].includes(j)){if(aim&&!aim.hp&&!aim.rp)t=mobs.filter(m=>!m.dead&&dist(m,aim)<1.6).sort((a,b)=>dist(a,aim)-dist(b,aim))[0];if(!t||t.dead||dist(t,P)>jr+(t.k==='raja'?1:0))return kata('No target nearby')}
 else if((j==='proj'||j==='hujan'||j==='zon'&&!o.fol&&!o.alam||o.di)&&(!t||dist(t,P)>8))return kata('No target nearby');
 if(o.lv&&t.lv>P.lv+5)return kata('This target is too strong for this skill');
 if(j==='pedang'&&!(P.fs?.n>0))return kata('Flying swords are required. Use Sword Dance first.');
 let rakan;if(j==='bangkit'){rakan=typeof ttTumbang==='function'&&ttTumbang(jr);if(!rakan)return kata('No fallen team member nearby')}
 let mayat;if(j==='jiwa'){mayat=(P.mati||[]).find(q=>T-q.t<10&&dist(q,P)<=o.r);if(!mayat)return kata('No dead monster nearby')}
 if(o.xp)P.xm=0;else P.mp-=mpK;P.cds[i]=skCd(s);P.an=1;P.castT=.35;tfSamar(o.id);P.aim=t&&t!==P&&j!=='kuat'?t:null;if(P.sorok&&j!=='sorok')P.sorok=0;skv(o.e);skillXp(i,2);
 const n=slotKini().indexOf(i);if(BTN[n]){BTN[n].e.classList.remove('hit');void BTN[n].e.offsetWidth;BTN[n].e.classList.add('hit')}if(t)P.face=iso(t.x-P.x,t.y-P.y)[0]>=0?1:-1;bySkil(o.id,P,t);gerakSkil(P,o.id);
 const K=skKuasa(o,i),D=n=>(st.atk*K.m+K.f)/(n||1),depan=()=>{if(!o.f||!t)return{x:P.x,y:P.y};const d=dist(t,P)||1;return{x:P.x+(t.x-P.x)/d*o.f,y:P.y+(t.y-P.y)/d*o.f}};
 const kawasan=(x,y,r,d,stun)=>{const L=skDalam(x,y,r);for(const q of L)d?skPukul(q,d,o,stun):stun&&q.k!=='raja'&&(q.stun=stun,q.agg=2);if(L.length){skillXp(i,1);if(o.cepat)P.cds[i]=Math.max(skCd(s)*.35,P.cds[i]-o.cepat*L.length);if(o.mpk)P.mp=Math.min(st.mp,P.mp+o.mpk*L.length)}return L};
 if(j==='aoe'){const c=o.di?t:depan();kawasan(c.x,c.y,o.r,D(),o.stun)}
 if(j==='satu'){skPukul(t,D(),o,o.stun);skillXp(i,1);if(o.sedut){const h=Math.round((t.max||0)*o.sedut);P.hp=Math.min(st.hp,P.hp+h);num(P,'+'+h,'#8ff0a8')}}
 if(j==='kombo'){const pukul=q=>{const kuat=o.x2&&Math.random()<o.x2;for(let k=0;k<o.n;k++)skNanti(.05+k*Math.min(.12,1.1/o.n),()=>{if(q.dead&&!q.rp)return;P.an=Math.max(P.an,.6);if(q.rp)efKena(o.id,q);else skPukul(q,D(o.n),o);if(k===o.n-1){if(kuat){const e=skKuasa(o,i,o.pc2);kawasan(q.x,q.y,2.4,st.atk*e.m);num(P,o.sebut||'Divine Royal Star!',o.col,1)}if(o.akhir){kawasan(q.x,q.y,2.2,st.atk*skKuasa(o,i,o.akhir).m)}}});
   if(o.atk)skBuff(o,o.t,o.ik);if(o.bintang)P.se=Math.min(100,(P.se||0)+o.bintang);if(o.pedang){P.sw=(P.sw||0)+1;const L=P.sw>=3;if(L)P.sw=0;P.fs={n:L?5:o.pedang,t:20,o};if(L)skPukul(q,st.atk*skKuasa(o,i,568).m,o)}skillXp(i,1)};
  if(o.terjah&&dist(t,P)>1.6)skDash(t,Math.max(.5,dist(t,P)-1.2),.18);pukul(t)}
 if(j==='proj'){const L=o.n||1;for(let k=0;k<L;k++)shots.push({x:P.x+(k-(L-1)/2)*.35,y:P.y-(k-(L-1)/2)*.35,m:t,tg:skLepas()+k*.07,sid:o.id,c:o.col,big:1,f:m=>{let d=D(L);if(o.x2&&Math.random()<o.x2){d+=st.atk*skKuasa(o,i,o.pc2).m;num(P,o.sebut||'Dark Hawk!',o.col,1)}if(m.rp)return;if(!m.hp){efKena(o.id,m);kawasan(m.x,m.y,o.r,d,o.stun);return}o.r>=1?kawasan(m.x,m.y,o.r,d,o.stun):skPukul(m,d,o,o.stun);skillXp(i,1)}})}
 if(j==='hujan')for(let k=0;k<o.n;k++)skNanti(.15+k*.22,()=>{const x=t.x+rand(-.5,.5)*o.r,y=t.y+rand(-.5,.5)*o.r;skNanti(.3,()=>kawasan(x,y,o.r,D(o.n)))});
 if(j==='rantai'){const kena=new Set(),tuju=(q,x,y,n)=>{kena.add(q);shots.push({x,y,m:q,tg:n===o.n?skLepas():0,sid:o.id,c:o.col,big:1,f:m=>{if(m.rp)return efKena(o.id,m);skPukul(m,D(),o);if(n>1){const w=mobs.filter(v=>!v.dead&&!kena.has(v)&&dist(v,m)<4.5).sort((a,b)=>dist(a,m)-dist(b,m))[0];if(w)tuju(w,m.x,m.y,n-1)}}})};tuju(t,P.x,P.y,o.n);skillXp(i,1)}
 if(j==='pedang'){const n=P.fs.n;P.fs=null;for(let k=0;k<n;k++)shots.push({x:P.x+Math.cos(k*2.1)*.9,y:P.y+Math.sin(k*2.1)*.9,m:t,tg:.1+k*.09,sid:o.id,c:o.col,big:1,f:m=>{if(!m.rp)skPukul(m,D(),o)}});skillXp(i,1)}
 if(j==='zon'){const c=o.fol||o.alam?P:t;(P.zon||=[]).push({o,i,x:c.x,y:c.y,t:o.t,j:0,d:o.pc?D(o.t):0});P.zon=P.zon.filter((q,k,a)=>a.findLastIndex(v=>v.o.id===q.o.id)===k);const q=P.zon.at(-1);efTapak(o.id,o.fol?P:q,()=>P.zon.includes(q))}
 if(j==='totem'){(P.tot||=[]);P.tot=P.tot.filter(q=>q.o.id!==o.id);const c=petakBukaDekat(P.x+.9,P.y+.4);P.tot.push({o,i,x:c.x,y:c.y,t:o.t,j:1,d:o.pc?D():0,ax:P.x,ay:P.y,n:s[0]});const q=P.tot.at(-1);efTapak(o.id,q);toast(s[0]+' is summoned')}
 if(j==='bangkit'){burst(rakan.x,rakan.y,o.col,40);efKena(o.id,rakan);ttIsyaratBangkit(rakan.rp);skillXp(i,1)}
 if(j==='kuat'){skBuff(o,o.t,o.ik);if(o.hpx)P.hp=Math.min(stats().hp,P.hp*(1+o.hpx));if(o.perisai)P.per=Math.round(st.hp*o.perisai);burst(P.x,P.y,o.col,24)}
 if(j==='suis'){P.suis={i,o,t:0};burst(P.x,P.y,o.col,24);toast(s[0]+' is on. Use it again to turn it off.')}
 if(j==='sorok'){P.sorok={t:o.t,o,x:P.x,y:P.y};P.target=null;setAuto(0);burst(P.x,P.y,'#cfd8e8',30);toast('Monsters cannot see you')}
 if(j==='taunt'){for(const q of skDalam(P.x,P.y,o.r)){q.agg=2;q.aim=P;q.pil=8;if(CUS.on)q.sasar=CUS.id;burst(q.x,q.y,o.col,5)}skGelang(o,P.x,P.y,o.r)}
 if(j==='jiwa'){P.mati=P.mati.filter(q=>q!==mayat);P.mp=Math.min(st.mp,P.mp+o.mp);num(P,'+'+o.mp+' MP','#9dc4ff');efKena(o.id,{x:mayat.x,y:mayat.y})||burst(mayat.x,mayat.y,o.col,16)}
 if(j==='dash'){const c=aim||t&&dist(t,P)<9&&t||{x:P.x+(P.face||1),y:P.y-(P.face||1)};skDash(c,aim||t?Math.min(6,dist(c,P)):5,.16);if(o.spd)skBuff(o,o.t,o.ik);if(o.perisai){P.per=Math.round(st.hp*o.perisai);skBuff(o,o.t,o.ik)}}
 return 1};
function petakBukaDekat(x,y){return blocked(x,y)?{x:P.x,y:P.y}:{x,y}}
function skDash(c,m,l){const d=dist(c,P);if(d<.2)return;const dx=(c.x-P.x)/d,dy=(c.y-P.y)/d;let q=0;for(let r=.25;r<=m;r+=.25){if(blocked(P.x+dx*r,P.y+dy*r))break;q=r}if(q<.3)return;P.jmp={x0:P.x,y0:P.y,x1:P.x+dx*q,y1:P.y+dy*q,t:0,l,h:0};P.path=[]}
// ---------- Serangan biasa dan skill pasif ----------
attack=function(m,s){P.sorok=0;P.an=1;P.aim=null;P.atkT=wp().spd;P.face=iso(m.x-P.x,m.y-P.y)[0]>=0?1:-1;P.back=0;const C=CLS[P.cls],kena=q=>{HITK=['b'];hurt(q,s.atk);HITK=null;skPasif(q,s)};
 if(C.mel||!wp().k){burst(m.x,m.y,'#fff0c0',3,30);kena(m)}else shots.push({x:P.x,y:P.y,m,tg:skLepas(),c:P.cls==='rimbawan'?'#e9d79a':C.col,f:kena})};
function skPasif(m,st){const L=CLS[P.cls].sk;for(let i=L.length;i--;){const s=L[i],o=s[5];if(s[4]!=='pasif'||!P.sk[i].lv||Math.random()>=skQ(i).p)continue;const n=o.n||1,d=st.atk*skKuasa(o,i).m/n,sasar=o.r?skDalam(P.x,P.y,o.r):[m];num(P,s[0],o.col,1);bySkil(o.id,P,m);gerakSkil(P,o.id);skillXp(i,1);for(let k=0;k<n;k++)skNanti(.05+k*.09,()=>{for(const q of sasar)if(!q.dead)skPukul(q,d,o)});return}}
// Auto fight: XP skill dahulu, kemudian skill serangan dalam petak, buff bila belum aktif. Dash, sembunyi dan sihir bertukar tidak digunakan sendiri.
function autoSkill(s){const L=CLS[P.cls].sk;for(let n=N_SK;n--;){const i=slotKini()[n];if(i<0||P.cds[i]>0)continue;const k=L[i],o=k[5],j=k[4];if(['dash','sorok','suis','taunt','jiwa','bangkit'].includes(j)||o.xp&&(P.xm||0)<100||!o.xp&&P.mp<skMp(i)+10||j==='kuat'&&P.bf?.[o.id]?.t>1||j==='totem'&&P.tot?.some(q=>q.o.id===o.id)||j==='zon'&&P.zon?.some(q=>q.o.id===o.id)||j==='pedang'&&!P.fs)continue;if(skill(i))return 1}return 0}
// ---------- Setiap bingkai ----------
{const a=update;update=function(dt){monPindah();if(P.sorok){for(const m of mobs)if(m.agg===2)m.agg=3;else if(m.agg===1&&dist(m,P)<4){m.agg=0;m.sr=1}}a(dt);if(playing)skDetik(dt)}}
function skDetik(dt){if(P.bf)for(const k in P.bf)if((P.bf[k].t-=dt)<=0){if(P.bf[k].o.perisai)P.per=0;delete P.bf[k]}
 if(P.dead){P.zon=[];P.tot=[];P.suis=null;P.sorok=0;P.per=0;return}
 if(P.sorok){const q=P.sorok;q.t-=dt;if(q.t<=0||q.o.diam&&dist(q,P)>.3){P.sorok=0;toast('Monsters can see you again')}}if(!P.sorok&&P.sorokL)for(const m of mobs)if(m.sr){m.sr=0;m.agg=1}P.sorokL=!!P.sorok;
 if(P.fs&&(P.fs.t-=dt)<=0)P.fs=null;
 if(P.suis){const q=P.suis,o=q.o;q.t+=dt;if(o.mp){P.mp-=o.mp*dt;if(P.mp<=0){P.mp=0;P.suis=null;toast('Not enough MP')}}if(o.bintang){P.se-=o.bintang*dt;if(P.se<=0){P.se=0;P.suis=null}else if(q.t>=1){q.t=0;const L=skDalam(P.x,P.y,o.r).sort(()=>Math.random()-.5).slice(0,o.n),d=stats().atk*skKuasa(o,q.i).m/4;for(const m of L){skPukul(m,d,o)}}}}
 for(const q of P.zon||[]){if(q.o.fol){q.x=P.x;q.y=P.y}q.t-=dt;if((q.j-=dt)>0)continue;q.j=1;skGelang(q.o,q.x,q.y,q.o.r);if(q.d){for(const m of skDalam(q.x,q.y,q.o.r))skPukul(m,q.d,q.o,!q.st?.has(m)&&q.o.stun?((q.st||=new Set()).add(m),q.o.stun):0)}if(q.o.alam&&dist(q,P)<=q.o.r+1)P.se=Math.min(100,(P.se||0)+q.o.alam)}if(P.zon?.some(q=>q.t<=0||q.z&&q.z!==z))P.zon=P.zon.filter(q=>q.t>0);
 if(P.tot?.length){for(const q of P.tot){q.t-=dt;if(dist({x:q.ax,y:q.ay},P)>7)q.t=0;if((q.j-=dt)>0)continue;q.j=q.o.hp?2:1.2;fx.push({ring:1,x:q.x,y:q.y,r:.9,c:q.o.col,t:0,l:.9});if(q.o.hp){const s=stats(),h=Math.round(s.hp*q.o.hp);if(P.hp<s.hp){P.hp=Math.min(s.hp,P.hp+h);num(P,'+'+h,'#8ff0a8')}}
   if(q.d){const m=skDalam(q.x,q.y,q.o.r).sort((a,b)=>dist(a,q)-dist(b,q))[0];if(m){const n=q.o.tri&&Math.random()<q.o.tri?3:1;for(let k=0;k<n;k++)shots.push({x:q.x,y:q.y,m,tg:k*.12,sid:q.o.id,c:q.o.col,big:1,f:w=>skPukul(w,q.d,q.o,q.o.ps&&Math.random()<q.o.ps?q.o.stun:0)})}}}
  const n=P.tot.length;P.tot=P.tot.filter(q=>q.t>0);if(P.tot.length<n)toast('The summoned creature is gone')}}
{const a=enter;enter=function(...v){P.zon=[];P.tot=[];P.sorok=0;return a(...v)}}
// Kotak kesan bagi buff, perisai, tenaga dan pedang terbang
{const a=kesan;kesan=function(){const r=a(),m=t=>t>90?Math.ceil(t/60)+'m':Math.ceil(t)+'s',L=CLS[P.cls].sk,nm=id=>L.find(s=>s[5].id===id)?.[0]||'';for(const k in P.bf||{}){const b=P.bf[k];r.push(['bf'+k,'s:'+b.ik,m(b.t),nm(+k)+(P.per>0&&b.o.perisai?': shield '+Math.ceil(P.per):' is active')])}
 if(P.suis)r.push(['suis','s:'+P.suis.o.ik,'ON',nm(P.suis.o.id)+' is active']);if(P.sorok)r.push(['sorok','s:'+P.sorok.o.ik,m(P.sorok.t),'Monsters cannot see you']);for(const q of P.tot||[])r.push(['tot'+q.o.id,'s:'+q.o.ik,m(q.t),q.n+' is active']);if(P.fs)r.push(['fs','s:'+P.fs.o.ik,'×'+P.fs.n,'Flying swords: '+P.fs.n]);if(P.cls==='starguardian'&&P.se>0)r.push(['se','s:'+L[0][5].ik,Math.floor(P.se)+'','Star Energy: '+Math.floor(P.se)]);return r}}
// ---------- Tukar senjata: senjata paling kuat dalam beg yang boleh dipakai ----------
swap=async function(){const e=eo(),L=e.bag.filter(i=>eoAsas(i)[1]==='weapon'&&!eoBolehPakai(i)).sort((a,b)=>eoSerang(b)-eoSerang(a));if(!L.length){toast('You have no other weapon in your bag');return}const r=await eoPakai(L[0].k,e.n);(r.ok?hasil:toast)(r.ok?eoNama(L[0]):r.m);P.atkT=.25;if(r.ok){burst(P.x,P.y,'#ffe9a0',10);beep(800,.12,'square',.03,500)}};
// Watak tanpa akaun: senjata dan baju Lv 1 class sendiri, sekali sahaja. Watak server menerimanya daripada server. Archer tiada baju Lv 1 dalam klien.
const eoBajuMula=k=>{const L=Object.keys(EOQ).filter(i=>EOQ[i][2]===k&&EOQ[i][1]==='armor'&&EOQ[i][3]<=1);return+(L.find(i=>EOQ[i][5].length<2)||L[0])||0};
{const a=begin;begin=function(s){s={...s,sk:skSusun(s.cls,s.sk)};if(!CUS.on){const i=s.it=s.it||{},e=i.eo;if(!i.skv){if(s.lv>1||s.xp>0||e)skLama(s.cls,s.lv,s.sk);i.skv=1}if(!i.eoMula){i.eoMula=1;const b=e&&e.v===1?e:i.eo=eoBaru(),j=eoBajuMula(s.cls);if(!b.eq.weapon)b.eq.weapon=eoBuat(EO_KSENJATA[s.cls]);if(j&&!b.eq.armor)b.eq.armor=eoBuat(j)}}slotK='';const r=a(s);masukDunia();return r}}
// ---------- Pilihan class ----------
{const G=$('classes');G.textContent='';DRAWS.length=0;G.classList.add('sepuluh');const contoh=k=>eoBajuMula(k)||EO_RUPA_ASAS[k];
 for(const k in CLS){const b=uiEl('button','',G),c=uiEl('canvas','',b);c.width=240;c.height=260;uiEl('b','',b,CLS[k].n);const s=uiEl('small','',b,CLS[k].d);b.setAttribute('aria-label',CLS[k].n);
  b.onclick=()=>{if(old&&sure!==k&&!(window.ONL?.mode==='cipta')){sure=k;s.style.display='block';s.textContent='Tap again to replace the old save.';return}begin(fresh(k,selSex))};
  const draw=()=>{const sx=selSex,o={...CLS[k].look,hero:1,bare:1,sex:sx,ew:EO_KSENJATA[k],w:k==='rimbawan'?'busur':'eo',bd:contoh(k)},id=eoBadanId(o);if(id&&!eoBadanMuat(id,()=>selSex===sx&&!playing&&draw()))return;const f=()=>{if(playing||selSex!==sx)return;const h=human(o);aHuman(h,.4,{w:o.w});aHuman(h,.4,{w:o.w});c.getContext('2d').clearRect(0,0,240,260);portrait(c,h,{y:.9,d:k==='thousandfaces'?6.6:4.9})};f();eoAnimMuat(EO_SET[o.ew/1e3|0]);setTimeout(f,900);setTimeout(f,2600)};DRAWS.push(draw)}
 let mula=0;const io=new IntersectionObserver(v=>{if(!mula&&v.some(q=>q.isIntersecting)){mula=1;DRAWS.forEach((f,i)=>setTimeout(f,i*60))}});io.observe(G)}
// ---------- Tetingkap Skill ----------
function skTerang(s,i){const o=skO(s[5],P.sk[i].lv),j=s[4],r=[],pc=v=>Math.round(v*100)+'%';
 if(j==='tiada')return['Not available yet. '+EOKX[o.s]];
 const T={aoe:o.f?'Hits every monster in front of you.':o.di?'Hits every monster around the target.':'Hits every monster around you.',satu:'Hits one target.',kombo:'Hits one target '+o.n+' times in a row.',proj:o.n?'Shoots the target '+o.n+' times.':o.r>=1?'Shoots the target and hurts monsters close to it.':'Shoots one target.',hujan:o.n+' strikes fall around the target.',zon:o.alam?'Opens a realm for '+o.t+' s. Use it again to return to its center.':o.fol?'Hits monsters around you every second for '+o.t+' s.':'Hits the target area every second for '+o.t+' s.',rantai:'Hits up to '+o.n+' monsters, one after another.',pedang:'Sends every flying sword at one target.',dash:'Moves you quickly to the chosen place.',
  nyawa:'Works by itself when you would die: you stay alive with '+[20,35,50,70,100][Math.min(4,Math.max(0,P.sk[i].lv-1))]+'% HP and receive less damage for 9 s.',kuat:o.elakN?'You move faster and avoid the next '+o.elakN+' attacks for '+o.t+' s.':o.hpx?'Your HP is '+pc(o.hpx)+' higher and you receive '+pc(o.kurang)+' less damage for '+o.t+' s.':o.atk?'Your attacks hurt '+pc(o.atk-1)+' more for '+o.t+' s.':o.elak?'You avoid every attack for '+o.t+' s.':o.krit?'Critical hits hurt '+pc(o.krit)+' more for '+o.t+' s.':o.perisai?'A shield absorbs damage up to '+pc(o.perisai)+' of your HP.':'You move faster for '+o.t+' s.',suis:o.mp?'More attack while it is on. It uses '+o.mp+' MP every second.':'Hits up to '+o.n+' monsters every second. It uses '+o.bintang+' Star Energy every second.',sorok:o.diam?'Hides you from monsters for '+o.t+' s while you stand still.':'Hides you from monsters for '+o.t+' s.',taunt:'Makes the monsters around you attack you.',
  totem:o.hp?'Restores '+pc(o.hp)+' HP every 2 s and revives you once.':o.dr?(o.tf?'Shadows take ':'Knights take ')+pc(o.dr)+' of the damage you receive.':'Summons a creature that attacks nearby monsters.',bangkit:'Brings a fallen team member near you back to life with 50% HP.',jiwa:'Turns a dead monster into '+o.mp+' MP.',pasif:pc(skQ(i).p)+' chance to come out by itself when you attack.'}[j];r.push(T);
 if(o.pc&&j!=='kuat'&&j!=='totem'||o.pc&&o.r&&j==='totem'){const K=skKuasa(o,i);r.push('Power in the client: '+(skQ(i).fl?skQ(i).fl+' magic damage':enNo(Math.round(skQ(i).pc))+'%')+'. Damage now: about '+enNo(stats().atk*K.m+K.f))}
 if(o.stun)r.push('Stuns for '+o.stun+' s.');if(o.x2)r.push(pc(o.x2)+' chance of an extra strike.');if(o.atk&&j==='kombo')r.push('Attack +'+pc(o.atk-1)+' for '+o.t+' s.');if(j==='totem')r.push('It leaves when you move away.');return r}
skillUI=function(t){open='skill';if(typeof t==='number'){skTab=t;skMuka=0}
 const {teks,tb,img,kad,btn}=eoWin('eoskill','skill-bg',286,429),L=CLS[P.cls].sk,sk=skTab>1?[]:L.map((s,i)=>i).filter(i=>!!L[i][5].xp===(skTab===1)),ms=Math.max(1,Math.ceil(sk.length/6)),sl=slotKini();skMuka=Math.min(skMuka,ms-1);
 teks(25,8,176,17,'Skill','jdl');tb('tanya2',235,7,19,19,'Help',()=>kad('skill','Skill','',['A new character has not learned any skill. Learn each one here when your level is high enough. Learning is free in this test version.','Skills gain EXP when you use them. When EXP and your level are enough, press Upgrade. Levels, EXP and MP come from the client.','Drag a skill into boxes F1 to F10, the right mouse box or boxes 1 to 9. You can also tap a skill and choose the box.','XP skills need full XP. Every monster you defeat fills it.','Damage and cooldowns are test values that the owner can change in Game Balance.'],[]));tb('x',258,8,18,17,'Close',shut);
 ['Common','XP Skill','Life','Social'].forEach((n,i)=>tb(i===skTab?'oren':'bata',45+i*51,45,48,19,n,()=>skillUI(i),n,'tab'+(i===skTab?' on':'')).setAttribute('aria-pressed',i===skTab));
 for(let j=0;j<6;j++){const i=sk[skMuka*6+j],s=L[i],y=77+j*49;img('skill-baris',71,y,192,42);if(!s){img('hatch-petak',28,y+1,39,39);continue}
  const q=P.sk[i],o=s[5],kunci=!q.lv,maks=q.lv>=skMaks(s),t=skTk(o,q.lv),sy=skNaikSyarat(i),aktif=skAktif(s),n=sl.indexOf(i),mp=o.xp?'XP':'MP '+t.mp,kaki=s[4]==='pasif'||s[4]==='nyawa'?'Passive':s[4]==='tiada'?'Not available':mp+'  CD '+Math.round(skCd(s))+'s',
   b=btn(26,y-1,239,44,s[0],()=>kad('s:'+o.ik,s[0],'',['Skill ID '+o.id+', character level '+skLv(s),kunci?'Not learned yet':'Level '+q.lv+' of '+skMaks(s)+(maks?'':', EXP '+Math.floor(q.xp)+'/'+t.exp),!kunci&&!maks&&'Next level requires character level '+t.lv,...skTerang(s,i),...(aktif?[o.xp?'Needs full XP':'MP '+t.mp+', cooldown '+Math.round(skCd(s))+' s']:[]),sy&&!maks&&sy].filter(Boolean),[...(s[4]==='tiada'||maks?[]:[[kunci?'Learn':'Upgrade',()=>skTekan(i),!!sy]]),...(aktif&&!kunci?[['Use',()=>{shut();skill(i)}],...Array.from({length:N_SK},(_,k)=>[skKod(k)||'Right click',()=>{slotPasang(i,k+1);skillUI()},n===k,1]),...(n<0?[]:[['Remove from '+(skKod(n)||'right click'),()=>{slotBuang(i);skillUI()},0,1]])]:[])]),'skb'+(kunci||s[4]==='tiada'?' kc':'')+(n>=0&&n===sel?' on':''));
  const c=uiEl('canvas','',b);c.width=c.height=112;skIkon(c,o.ik);uiEl('b','',b,s[0]+' Lv:'+q.lv);uiEl('small','',b,s[4]==='tiada'?'Not available':kunci?sy||'Ready to learn':maks?'EXP: Max':sy?'EXP: '+Math.floor(q.xp)+'/'+t.exp:'Ready to upgrade');b.title=s[0]+', '+kaki;if(n>=0)uiEl('i','',b,skKod(n)||'RM');if(aktif&&!kunci)seretIkut(b,()=>({q:'s:'+o.id}),1)}
 if(!sk.length)teks(78,190,178,60,[,,'No life skills in this game yet.','No social skills in this game yet.'][skTab],'ksg');
 tb('btn-kiri',95,371,19,19,'Previous page',()=>{skMuka=Math.max(0,skMuka-1);skillUI()});img('beg-medan',121,371,41,19);teks(121,371,41,19,skMuka+1+'/'+ms,'tg');tb('btn-kanan',169,371,19,19,'Next page',()=>{skMuka=Math.min(ms-1,skMuka+1);skillUI()})};
// ---------- Potret watak di penjuru HUD: dilukis semula apabila class, jantina atau pakaian bertukar ----------
let potretKini=()=>{};{let kunci='',cuba=0;const d=document.getElementById('potret');d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-label','Change avatar');d.title='Change avatar';d.style.cursor='pointer';d.onclick=()=>playing&&almariUI('avatar');d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();d.onclick()}};const potret=potretKini=()=>{const d=document.getElementById('potret');if(!d||!playing||!P||jeda)return;const o=rupa(P.baju,1),k=JSON.stringify([P.cls,o.sex,o.bd,o.gm,o.rb,P.it.av||0]);if(k===kunci&&cuba<=0)return;if(k!==kunci){kunci=k;cuba=8}cuba--;
 let c=d.querySelector('canvas');if(!c){c=document.createElement('canvas');c.width=c.height=160;c.style.cssText='width:100%;height:100%;border-radius:50%;display:block';d.append(c)}
 {const v=P.it.av&&EO_ALM.avatar.find(v=>v[0]===P.it.av&&v[2]>=0);if(v){cuba=0;c.getContext('2d').clearRect(0,0,160,160);alLukis(c,AL_MK,avGbr(v),128,16);return}}
 const m=human(o);aHuman(m,.4,{w:0});let siap=m.bdTunggu||m.tunggu?.size?0:1;if(!siap)cuba=Math.max(cuba,2);m.o.traverse(q=>{const x=q.material?.map;if(x&&!x.image)siap=0});c.getContext('2d').clearRect(0,0,160,160);portrait(c,m,{y:1.5,d:1.15,yaw:.3});if(siap&&cuba>1)cuba=1};setInterval(potret,1500)}
