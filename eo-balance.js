// Game Balance Configuration (binaan ujian peribadi): SATU tempat bagi semua angka balancing sistem EO.
// Setiap angka di sini ialah NILAI UJIAN SEMENTARA, bukan tetapan rasmi dan bukan formula asal EO, kecuali yang bertanda "Client".
// Pemilik menukarnya dalam game (Others > Game Balance) tanpa menyentuh kod; nilai baharu disimpan dalam skema cu di server dan dipakai oleh logik server.
// Tiada satu pun tetapan membolehkan EP dibeli dengan wang: EP hanya bertambah melalui permainan.
// Baris: [kunci, label, nilai asal, minimum, maksimum, jenis, nota]. Jenis: % peluang atau pecahan, i nombor bulat, n perpuluhan, b hidup/mati.
const BAL_SKEMA={
 Forge:[
  ...[1,.9,.8,.7,.6,.5,.4,.3,.2,.15,.1,.05].map((v,i)=>['forge.bonus.'+(i+1),'Yellow Stone success to +'+(i+1),v,0,1,'%']),
  ...[[1,'Refined',.6],[2,'Unique',.4],[3,'Elite',.25],[4,'Super',.15]].map(([i,n,v])=>['forge.quality.'+i,'Red Stone success to '+n,v,0,1,'%']),
  ['forge.level.1','Violet Stone success, item below level 50',.8,0,1,'%'],['forge.level.2','Violet Stone success, item level 50 to 79',.6,0,1,'%'],['forge.level.3','Violet Stone success, item level 80 to 109',.4,0,1,'%'],['forge.level.4','Violet Stone success, item level 110 and above',.25,0,1,'%'],
  ['forge.gem','Gold to socket or remove a gem',1e5,0,1e8,'i','Client value 100,000'],['forge.scrap','Red Stone Scraps for 1 Red Stone',10,1,99,'i','Client value 10']],
 Drops:[
  ['drop.gear.1','EO equipment from normal monsters',.03,0,1,'%'],['drop.gear.2','EO equipment from Elites',.3,0,1,'%'],['drop.gear.3','EO equipment from the Root King',1,0,1,'%'],
  ['drop.scrap.1','Red Stone Scrap from normal monsters',.004,0,1,'%'],['drop.scrap.2','Red Stone Scrap from Elites',.06,0,1,'%'],['drop.scrap.3','Red Stone Scrap from the Root King',1,0,1,'%'],['drop.scrap.n','Red Stone Scraps from the Root King',5,1,99,'i'],
  ['drop.q.1r','Normal monster gear: Refined',.18,0,1,'%'],['drop.q.1u','Normal monster gear: Unique',.02,0,1,'%'],['drop.q.2u','Elite gear: Unique',.3,0,1,'%','The rest is Refined'],['drop.q.2e','Elite gear: Elite quality',.1,0,1,'%'],['drop.q.3e','Root King gear: Elite quality',.3,0,1,'%','The rest is Unique'],
  ['drop.game','Gold bundle from normal monsters',.15,0,1,'%'],['drop.potion','HP Potion from any monster',.16,0,1,'%']],
 Rewards:[
  ['ep.quest','EP for a story quest',20,0,1e4,'i'],['ep.king','EP for the Root King',30,0,1e4,'i'],['ep.daily','EP for the daily sign-in',10,0,1e4,'i'],
  ['hunt.count','Monsters in one hunt',20,1,500,'i'],['hunt.active','Hunts tracked at once',4,1,20,'i'],['hunt.daily','Times each hunt can be finished a day',3,1,50,'i'],
  ['hunt.ep','Hunt EP, base',3,0,1e3,'i'],['hunt.epLv','Hunt EP, extra per 10 monster levels',1,0,100,'n'],['hunt.gold','Hunt gold, in kills of that monster',15,0,1e3,'n'],['hunt.exp','Hunt EXP, in kills of that monster',12,0,1e3,'n'],
  ['rate.exp','Combat EXP multiplier',1,.1,20,'n'],['rate.gold','Monster gold multiplier',1,.1,20,'n'],
  ['start.gold','Gold of a new character',100,0,1e6,'i'],['start.potion','HP potions of a new character',5,0,99,'i']],
 Prices:[
  ['price.equip','Equipment price multiplier',1,.1,20,'n','1 = client price'],['price.sell','Sell price, share of the shop price',1/3,0,.9,'%'],
  ['store.slots','Warehouse slots at the start',40,10,200,'i'],['store.add','Slots in one expansion',20,1,100,'i'],['store.max','Largest warehouse',120,10,500,'i'],['store.ep','EP for one expansion',50,0,1e5,'i'],
  ['price.egg','Warrior and Mage Eudemon Egg, gold',800,0,1e8,'i'],['price.eggSp','Special Eudemon Egg, EP',60,0,1e6,'i','EP comes from playing only'],['price.mount','Mount, EP',300,0,1e6,'i','EP comes from playing only'],['price.avatar','Wardrobe avatar, EP',30,0,1e6,'i','EP comes from playing only'],['price.garment','Wardrobe garment, EP',200,0,1e6,'i','EP comes from playing only'],['price.soul','Wardrobe soul, EP',150,0,1e6,'i','EP comes from playing only'],['price.hair','Wardrobe hair, EP',50,0,1e6,'i','EP comes from playing only'],['price.coat','Wardrobe coat, EP',200,0,1e6,'i','EP comes from playing only'],['price.siar','World broadcast, gold',50,0,1e8,'i']],
 Stats:[
  ['stat.scale','EO equipment stat multiplier',.2,.01,5,'n'],['stat.dodgeMax','Highest dodge chance',.3,0,.9,'%'],['stat.dodgeHalf','Dodge needed for half effect',200,1,1e5,'i'],['stat.dmgMax','Most damage removed by DMG gems',.6,0,.9,'%'],
  ['buff.bless',"God's Blessing EXP bonus",.2,0,5,'%'],['buff.dexp','Double EXP multiplier',2,1,10,'n'],['buff.dexpH','Double EXP hours',1,.1,240,'n'],['buff.blessH',"God's Blessing hours",720,1,8760,'i'],
  ['bp.level','BP per character level',1,0,100,'n'],['bp.quality','BP per equipment quality step',1,0,100,'n'],['bp.bonus','BP per equipment bonus level (+N)',1,0,100,'n'],['bp.pet','BP per star of summoned eudemons',.1,0,100,'n']],
 Eudemon:[
  ['pet.hatch','Hatching time, minutes',5,.1,1440,'n'],['pet.thunder','Thunder element chance',.05,0,1,'%'],['pet.roll','Highest Star Points at hatching',90,0,500,'i'],['pet.element','Power on a matching map',1.15,1,5,'n'],['pet.crystal','Levels of EXP from a Eudemon Crystal',1,.1,50,'n'],['pet.feed','Feeding, base gold',80,0,1e6,'i'],['pet.feedLv','Feeding, extra gold per eudemon level',25,0,1e5,'n'],['pet.feedExp','Feeding, EXP as a share of the player EXP for that level',.36,.01,5,'%'],
  ['pet.ev1','Level for the first evolution',20,1,200,'i','Client value 20'],['pet.ev2','Level for the second evolution',40,1,200,'i','Client value 40'],
  ['pet.star','Growth added by one star',.12,.001,1,'%'],['pet.magic','Share of the weaker attack type in eudemon attack',.3,0,1,'%'],
  ['pet.starLv','Star tab: level of both eudemons',20,1,200,'i'],['pet.starAdd','Star tab: stars gained',1,.1,10,'n'],['pet.slot3Lv','Character level for a third summoned eudemon',50,1,200,'i']],
 Compose:[
  ['cmp.main','Main eudemon level',50,1,200,'i','Client value 50'],['cmp.mainHigh','Main eudemon level at high quality',70,1,200,'i','Client value 70'],['cmp.high','Stars counted as high quality',20,1,500,'i'],['cmp.minor','Minor eudemon level',40,1,200,'i','Client value 40'],['cmp.special','Main level for Sub-Attribute, Initial and Compose Luck',70,1,200,'i','Client value 70'],
  ['cmp.ev','Evolutions needed on both eudemons',2,0,2,'i','Client value 2: both need an ID, given by the second evolution'],['cmp.univ','Universal XO can be the minor of any kind',1,0,1,'b','Client rule'],['cmp.focus','Main attributes: share of the growth compared with the others',2,1,10,'n'],['cmp.thunder','Thunder can compose with any element',1,0,1,'b','Rule of this game, not of the client'],['cmp.gold','Gold for one composing',0,0,1e8,'i'],
  ['cmp.chance','Success chance without a Clover',.9,0,1,'%'],['cmp.mark','Extra chance per mark from failures',.05,0,1,'%'],
  ['cmp.base','Star Points gained, base',100,0,5e3,'i'],['cmp.share','Star Points gained, share of the minor',.25,0,2,'%'],['cmp.rollMin','Lowest result roll',.8,.1,5,'n'],['cmp.rollMax','Highest result roll',1.2,.1,5,'n','A Eudemon Clover always gives this'],
  ['cmp.move','Sub-Attribute, Initial, Compose Luck: part of the gap gained',.5,.01,1,'%'],
  ['cmp.superLv','Super Composing: level of both',70,1,200,'i','Client value 70'],['cmp.superStar','Super Composing: stars of both',20,0,500,'i','Client value 20'],['cmp.superDay','Super Composing: times a day',2,0,50,'i','Client value 2'],['cmp.superMul','Super Composing: gain multiplier',1.2,1,10,'n','Client value 1.2'],
  ['cmp.rbStar','Super Rebirth: stars',30,0,500,'i','Client value 30'],['cmp.rbDay','Super Rebirth: times a day',1,0,50,'i','Client value 1'],['cmp.rbEP','Super Rebirth: EP',380,0,1e6,'i','Client value 380'],['cmp.rbTimes','Super Rebirth: reborn times',10,1,100,'i','Client value 10'],['cmp.reborn','Star Points for each reborn time',1,0,100,'n','Client value 1: 100 rebirths are 1 star'],['cmp.rbPoint','Super Rebirth: extra growth points per reborn time',20,0,1e3,'i'],
  ['cmp.maxReborn','Highest reborn count',1500,1,1e5,'i','Client value 1500'],['cmp.maxStar','Highest star count',100,1,1e3,'i'],['cmp.regain','EXP multiplier until the old level is back',3,1,50,'n']],
 Knight:[
  ['knt.bp','BP for each appointed Knight',1,0,100,'n','Client value 1'],['knt.bpMul','Knight BP table multiplier',1,0,10,'n','1 = client table'],['knt.exp','Wisdom Knight EXP multiplier',1,0,10,'n','1 = client table'],['knt.def','Protective Knight multiplier',1,0,10,'n','1 = client table'],['knt.defMax','Protective Knight: most damage removed',.7,0,.9,'%','Client value 70%'],['knt.atk','Vanquisher and Valkyrie Knight multiplier',1,0,10,'n','1 = client table'],['knt.hp','Sacred Knight multiplier',1,0,10,'n','1 = client table'],
  ...[[1,'Wisdom Knight',20],[3,'Fight Knight',70],[4,'Divine Knight',80],[5,'Glory Knight',101],[6,'Protective Knight',90],[7,'Vanquisher and Valkyrie Knight',90],[9,'Sacred Knight',90]].map(([i,n,v])=>['knt.lv.'+i,n+': character level',v,1,200,'i','Client value '+v])],
 Luck:[
  ['luck.min','Lowest Luck at hatching',10,1,121,'i'],['luck.max','Highest Luck at hatching',90,1,121,'i'],['luck.gain','Extra composing gain per Luck point',.001,0,.1,'n'],
  ['luck.from','Stones work from Luck',70,1,121,'i','Client value 70'],['luck.violet','Violet Stone works below Luck',110,1,121,'i','Client value 110'],['luck.super','Super Violet Stone works below Luck',112,1,121,'i','Client value 112'],['luck.top','Highest Luck',121,1,500,'i','Client value 121'],
  ['luck.vc','Violet Stone chance',.5,0,1,'%'],['luck.sc','Super Violet Stone chance',.5,0,1,'%'],['luck.step','Luck gained from a stone',1,1,50,'i']],
 Skills:[
  ['skill.mul','Skill damage multiplier',1,.05,10,'n','Skill percentages come from the client; the damage formula is ours'],['skill.over','Share of skill power above 200% that counts',.1,0,1,'%'],['skill.xp','XP skill damage multiplier',1.5,.05,10,'n'],['skill.cd','Skill cooldown multiplier',1,.1,10,'n','The cooldowns are ours, not client values'],['skill.exp','Skill EXP per use, multiplier',1,.05,100,'n','Needed EXP and character levels come from the client; the gain is ours'],['skill.xpKill','XP gained from one normal monster, percent',5,.1,100,'n','Elites give 3 times, the Root King 5 times']],
 Monsters:[
  ['mon.hp','Cronus monster HP multiplier',1,.01,20,'n','1 = client HP. Everything else in this group is ours, the client has no such data'],['mon.atk','Attack, base',5,0,1e4,'n'],['mon.atkLv','Attack per monster level',3,0,1e3,'n'],['mon.def','Damage removed per monster level',.6,0,100,'n'],
  ['mon.exp','EXP, base',10,0,1e5,'n'],['mon.expLv','EXP per monster level',8,0,1e4,'n'],['mon.expHp','EXP per monster HP',.05,0,10,'n'],['mon.gold','Gold, base',4,0,1e5,'n'],['mon.goldLv','Gold per monster level',3,0,1e4,'n'],['mon.goldHp','Gold per monster HP',.02,0,10,'n'],
  ['mon.egg.1','Eudemon Egg from normal monsters',.002,0,1,'%'],['mon.egg.2','Eudemon Egg from strong variants',.05,0,1,'%'],['mon.egg.3','Eudemon Egg from the leader',1,0,1,'%'],
  ['mon.re.1','Seconds until a normal monster returns',12,1,86400,'i'],['mon.re.2','Seconds until a strong variant returns',120,1,86400,'i'],['mon.re.3','Seconds until the leader returns',1800,1,86400,'i'],
  ['mon.agro','Monsters attack first from this level',9,1,200,'i'],['mon.see','Distance at which they notice a player',3.6,0,20,'n'],['mon.leash','Distance from home before they give up',11,3,18,'n'],['mon.walk','Walking speed',.9,.1,10,'n'],['mon.run','Running speed',2.6,.1,10,'n'],['mon.speed','Seconds between attacks',1.5,.3,10,'n']],
 Server:[['srv.killMin','Kills counted per minute, at most',40,1,300,'i','Server limit against false reports'],['srv.eliteMin','Elites counted per minute, at most',4,1,60,'i','Server limit against false reports'],['srv.bossSec','Seconds between Root King rewards',60,10,86400,'i','Server limit against false reports'],['srv.epDay','Most EP from play in one day',2000,0,1e5,'i','EP comes from playing only'],['srv.txMin','Actions per minute, at most',120,10,600,'i','Server limit']]};
const BAL_MED={};
// Harga setiap barang Mall dan kedai: nilai asal = harga dalam klien. 0 bermaksud tidak dijual dengan cara itu.
function balHarga(ids){for(const id of ids){const v=EOI[id];for(const[c,n,h]of[['gold','gold',v[1]],['ep','EP',v[2]]])if(h||c==='gold')BAL_SKEMA.Prices.push(['price.'+c+'.'+id,v[0]+', '+n,h,0,1e8,'i','Client value '+h.toLocaleString('en-US')])}balIndeks()}
const balIndeks=()=>{for(const g in BAL_SKEMA)for(const m of BAL_SKEMA[g])BAL_MED[m[0]]=m};
balIndeks();
// ---------- Nilai yang sedang digunakan ----------
let BAL={},BAL_V=0,BAL_OWNER=false,BAL_DRAF=false;
const bal=k=>k in BAL?BAL[k]:BAL_MED[k][2];
// Satu nilai yang sah, atau undefined. Kunci yang tidak dikenali dan nilai yang rosak diabaikan supaya game sentiasa boleh berjalan.
function balSah(k,v){const m=BAL_MED[k];if(!m||typeof v!=='number'||!Number.isFinite(v))return;if('ib'.includes(m[5]))v=Math.round(v);return Math.min(m[4],Math.max(m[3],v))}
function balBersih(o){const r={};if(o&&typeof o==='object'&&!Array.isArray(o))for(const k in BAL_MED)if(Object.hasOwn(o,k)){const v=balSah(k,o[k]);if(v!==undefined&&Math.abs(v-BAL_MED[k][2])>1e-9)r[k]=v}return r}
// Semakan antara tetapan: pulangkan senarai masalah sebelum disimpan
function balSemak(o){const v=k=>k in o?o[k]:BAL_MED[k][2],r=[],t=(ok,m)=>{if(!ok)r.push(m)};
 t(v('cmp.rollMin')<=v('cmp.rollMax'),'Lowest result roll must not be above the highest');t(v('luck.min')<=v('luck.max'),'Lowest Luck must not be above the highest');t(v('luck.from')<=v('luck.violet')&&v('luck.violet')<=v('luck.super')&&v('luck.super')<=v('luck.top'),'Luck limits must go up in order');
 t(v('pet.ev1')<v('pet.ev2'),'The second evolution needs a higher level');t(v('store.slots')<=v('store.max'),'The largest warehouse must hold the starting slots');t(v('drop.q.1r')+v('drop.q.1u')<=1&&v('drop.q.2u')+v('drop.q.2e')<=1,'Gear quality chances add up to more than 100%');return r}
// Tetapkan nilai baharu untuk seluruh game. Tetingkap yang masih menunjukkan harga atau peluang lama ditutup.
function balPasang(o,v=0){BAL=balBersih(o);BAL_V=v;
 TETAS=bal('pet.hatch')*60e3;EVOLVE[0]=bal('pet.ev1');EVOLVE[1]=bal('pet.ev2');PETIR=bal('pet.thunder');UNSUR_KUAT=bal('pet.element');BINTANG_KUASA=bal('pet.star');KOMPOS_LV=bal('pet.starLv');KOMPOS_TAMBAH=bal('pet.starAdd');

 if(typeof P!=='undefined'&&P&&$('panel').classList.contains('eos')&&open!=='balance'||typeof open==='string'&&['kompos','pet','hatch','knight','mall','almari'].includes(open)){shut();toast('Game balance updated')}}
// ---------- Server: cu_konfig (hanya Owner boleh menulis; server memeriksa julat setiap nilai dan memakainya dalam setiap transaksi) ----------
const BAL_SIMPAN='cronus-konfig';let BAL_MUAT=0;
async function balMuat(){if(!window.ONL?.user||BAL_DRAF)return;const r=await cuRpc('cu_konfig_baca');if(!r.d||BAL_DRAF)return;const{data,versi}=r.d;if(versi!==BAL_V||!BAL_MUAT){BAL_MUAT=1;try{localStorage.setItem(BAL_SIMPAN,JSON.stringify({data,version:versi}))}catch(e){}if(versi!==BAL_V||JSON.stringify(balBersih(data))!==JSON.stringify(BAL))balPasang(data,versi)}}
async function balPemilik(){const r=window.ONL?.user?await cuRpc('cu_saya_owner'):{};BAL_OWNER=r.d===true;const b=$('bBalance');if(b)b.hidden=!BAL_OWNER;return BAL_OWNER}
const balHantar=o=>{const r=balBersih(o);delete r['drop.game'];return r}; // senjata lama tidak wujud di server
async function balTerbit(o,sebab){const m=balSemak(o);if(m.length)return{ok:0,m:m[0]};const d=balHantar(o),{data,error}=await ONL.sb.rpc('cu_konfig_simpan',{p_data:d,p_versi:BAL_ASAS,p_sebab:sebab}).catch(e=>({error:{message:'network'}}));if(error)return{ok:0,m:/newer version/i.test(error.message)?'Someone saved a newer version. Load it again before saving.':/owner/i.test(error.message)?'Only the owner can save this.':/reason/i.test(error.message)?'Write a short reason for this change.':'Could not save. Nothing was changed.'};BAL_DRAF=false;BAL_ASAS=data;try{localStorage.setItem(BAL_SIMPAN,JSON.stringify({data:d,version:data}))}catch(e){}balPasang(d,data);return{ok:1,m:'Published as version '+data}}
let BAL_ASAS=0;
// ---------- Panel pemilik ----------
let blG='Forge',blD=null,blT='',blS='';
const balPapar=(m,v)=>m[5]==='%'?+(v*100).toFixed(3):+(+v).toFixed(5);
function balanceUI(g){if(!BAL_OWNER)return;if(typeof g==='string'){blG=g;blT=''}if(!blD||open!=='balance'){blD={...BAL};BAL_ASAS=BAL_DRAF?BAL_ASAS:BAL_V}
 const{b,w,tatal}=eosWin('balance','Game Balance',[...Object.keys(BAL_SKEMA),'History'].map(k=>[k,k]),blG,balanceUI);w.textContent='';
 if(blG==='History'){uiEl('p','not',b,'Every published version is kept. Loading one only fills the form; nothing changes until you publish.');const l=uiEl('div','',b);uiEl('p','',l,'Loading...');cuRpc('cu_konfig_skema').then(({d:k,e:error})=>{const data=k?.log.map(h=>({version:h.versi,data:h.data,at:h.at,sebab:h.sebab}));l.textContent='';if(error||!data?.length)return uiEl('p','',l,error?'Could not load the history.':'Nothing published yet.');for(const h of data){const r=uiEl('div','eqt',l),d=uiEl('div','',r);uiEl('b','',d,'Version '+h.version);uiEl('small','',d,new Date(h.at).toLocaleString('en-GB')+', '+Object.keys(h.data).length+' values differ from the defaults');uiEl('small','',d,h.sebab).dataset.asli=1;eoBt(r,'Load',()=>{blD=balBersih(h.data);toast('Version '+h.version+' loaded into the form');balanceUI('Forge')})}});return}
 uiEl('p','not',b,'All numbers are temporary test values, not official settings or original EO formulas. Notes show the few values that come from the client. EP cannot be sold for real money, so there is no setting for it.');
 const c=uiEl('input','ein',b);c.type='search';c.placeholder='Find a setting';c.setAttribute('aria-label','Find a setting');c.value=blT;eoInput(c,()=>{});const g2=uiEl('div','bll',b),kaki=()=>{w.textContent='';const n=Object.keys(balBersih(blD)).length,uj=balSemak(blD)[0];uiEl('span',uj?'mrh':'em',w,uj||'Version '+BAL_V+(BAL_DRAF?' (testing a draft)':'')+', '+n+' changed from default')};
 const isi=()=>{g2.textContent='';const q=blT.trim().toLowerCase();for(const k in BAL_SKEMA)if(q||k===blG)for(const m of BAL_SKEMA[k]){if(m[0]==='drop.game'&&CUS.on||q&&!(m[1]+' '+m[0]).toLowerCase().includes(q))continue;const r=uiEl('label','blr',g2),d=uiEl('div','',r);uiEl('b','',d,m[1]);const nota=uiEl('small','',d),v=()=>m[0]in blD?blD[m[0]]:m[2],s=m[5]==='%'?'%':'';const i=uiEl('input','ein',r);i.type='number';i.step='any';i.min=balPapar(m,m[3]);i.max=balPapar(m,m[4]);i.value=balPapar(m,v());
    const tanda=()=>{const u=Math.abs(v()-m[2])>1e-9;r.classList.toggle('ubah',u);nota.textContent='Default '+balPapar(m,m[2])+s+', from '+balPapar(m,m[3])+' to '+balPapar(m,m[4]).toLocaleString('en-US')+(m[6]?'. '+m[6]:'')};tanda();
    i.oninput=()=>{const x=balSah(m[0],i.value===''?NaN:+i.value/(s?100:1));if(x!==undefined){blD[m[0]]=x;tanda();kaki()}};i.onchange=()=>{i.value=balPapar(m,v())};eoInput(i,()=>i.blur());uiEl('span','',r,s);const z=uiEl('button','eb q',r,'Reset');z.type='button';z.onclick=e=>{e.preventDefault();delete blD[m[0]];i.value=balPapar(m,m[2]);tanda();kaki()}}if(!g2.children.length)uiEl('p','',g2,'No setting matches.')};
 c.oninput=()=>{blT=c.value;isi()};isi();kaki();
 const a=uiEl('div','eak bla',b);eoBt(a,'Publish to all players',()=>{const n=Object.keys(balBersih(blD)).length;eoKad('beg','Publish this balance?','',[n+' values differ from the defaults.','The server uses it at once. Every change and its reason are recorded.'],[['Publish',async()=>{const sb=blS.trim();if(sb.length<5)return toast('Write a short reason for this change.');$('eok')?.remove();const r=await balTerbit(blD,sb);if(r.ok)blS='';toast(r.m);if(r.ok){blD={...BAL};if(open==='balance')balanceUI()}}]],d=>{const i=uiEl('input','ein',d);i.maxLength=200;i.placeholder='Reason for this change';i.setAttribute('aria-label','Reason for this change');i.value=blS;i.oninput=()=>blS=i.value;eoInput(i,()=>{})})});
 if(!CUS.on)eoBt(a,'Test on this device only',()=>{const m=balSemak(blD);if(m.length)return toast(m[0]);const d={...blD};BAL_DRAF=true;balPasang(d,BAL_V);toast('Testing on this device until you publish or restart');kaki()},0,'q');
 eoBt(a,'Undo my changes',()=>{BAL_DRAF=false;blD=null;try{const s=JSON.parse(localStorage.getItem(BAL_SIMPAN)||'{}');balPasang(s.data,s.version||0)}catch(e){balPasang({})}balMuat().then(()=>{blD=null;open==='balance'&&(blD={...BAL},balanceUI())})},0,'q');tatal()}
{const b=uiEl('button','',$('lain'),'Game Balance');b.id='bBalance';b.hidden=true;b.onclick=()=>{$('lain').hidden=true;balanceUI()}}
// Mula: nilai server terakhir yang disimpan pada peranti ini, kemudian server
function balMula(){try{const s=JSON.parse(localStorage.getItem(BAL_SIMPAN)||'null');if(s)balPasang(s.data,s.version||0);else balPasang({})}catch(e){balPasang({})}balMuat();setInterval(()=>{if(playing&&!document.hidden)balMuat()},3e5)}
