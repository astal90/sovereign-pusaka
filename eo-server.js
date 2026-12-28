// Sambungan server Cronus Ujian (0.8). Untuk watak dalam akaun, server memegang emas, EP, level, EXP, barang, telur, Eudemon dan quest.
// Klien hanya menghantar permintaan (public.cu_*) dan memaparkan jawapannya. Angka dalam klien ialah anggaran untuk paparan sahaja.
// Tanpa akaun (CUS.on = false) game berjalan seperti biasa pada peranti ini, dan simpanannya tidak pernah masuk ke server.
const CUS={on:false,id:null,w:null,versi:-1,beza:0,sibuk:0,rantai:Promise.resolve(),bunuh:new Map(),mayat:[],petKotor:0,luar:'',luarT:0,putus:0,tetas:new Set(),skx:{}};
const CU_ATAU='No connection to the server. Please try again.';
const cuUuid=()=>{const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(v=>v.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)};
const cuTidur=t=>new Promise(r=>setTimeout(r,t));
// Satu panggilan RPC. Pulangkan {d} atau {e: mesej, putus, tiada}. putus = jawapan tidak diterima, jadi keadaan di server belum diketahui.
async function cuRpc(nama,arg,ulang=0){for(let i=0;;i++){let r;try{r=await ONL.sb.rpc(nama,arg)}catch(x){r={error:{message:String(x&&x.message||x)}}}
 const e=r.error;if(!e)return{d:r.data};if(e.code==='CU001')return{e:e.message};if(e.code==='PGRST202'||e.code==='42883')return{e:'The game server is not installed yet.',tiada:1};
 if(/JWT|not authenticated/i.test(e.message)||e.code==='42501')return{e:'Please sign in again.'};
 const rangkaian=!e.code||/^5|^08|^PGRST0/.test(e.code);if(!rangkaian){console.warn('cu',nama,e.code,e.message);return{e:'Something went wrong. Nothing was changed.'}}
 if(i>=ulang)return{e:CU_ATAU,putus:1};await cuTidur(700*(i+1))}}
// Semua panggilan yang menulis berjalan satu demi satu mengikut turutan
const cuBaris=f=>{const r=CUS.rantai.then(f);CUS.rantai=r.catch(x=>console.error(x));return r};
// ---------- Keadaan server ke dalam game ----------
const cuMs=t=>t?Date.parse(t)-CUS.beza:0;
function cuEo(e,lama){const d={v:1,n:0,ep:+e.ep,eq:e.eq,bag:e.bag,it:{...e.it},wh:{items:e.wh.items.map(i=>['e',i]),it:e.wh.it,gold:+e.wh.gold,slots:+e.wh.slots},hunt:Object.fromEntries(Object.entries(e.hunt).map(([k,n])=>[k,{n:+n}])),hari:e.hari.d?{d:e.hari.d,s:+e.hari.s,c:e.hari.c||{}}:{},buff:{dexp:cuMs(e.buff.dexp),bless:cuMs(e.buff.bless)},log:[],rec:lama?.rec||[],kn:{...e.kn},tal:{...e.tal}};delete d.it.akar;delete d.it.restu;eoSah.add(d);return d}
function cuPet(s,q={}){Object.assign(q,{id:s.id,k:euK(s.k),u:s.u,lv:+s.lv,xp:+s.xp,ev:+s.ev});if(s.n)q.n=s.n;else delete q.n;const t=Math.min(BINTANG,Math.floor(Math.max(0,purata(s.g))+s.r*bal('cmp.reborn')+1e-6)/100);q.s=t;q.eo={g:s.g,i:s.i,l:+s.l,r:+s.r,m:+s.m,p:+s.p,d:s.d&&s.d.h?{h:s.d.h,s:+s.d.s,b:+s.d.b}:{},s:t};_pSah.add(q.eo);for(const k of['rp','sk','gf'])if(s[k]&&(k==='rp'||s[k].length))q[k]=s[k];else delete q[k];return q}
// Emas yang masih di atas tanah sudah dikira oleh server, tetapi hanya ditunjukkan selepas dikutip (atau selepas ia hilang)
const cuEmas=()=>{if(CUS.on&&CUS.w&&P)P.gold=Math.max(0,CUS.w.e.gold-drops.reduce((a,d)=>a+(d.cu&&!d.off?d.g:0),0))};
// Tahap dan EXP skill dipegang oleh server; EXP yang belum dihantar ditambah untuk paparan sahaja
function cuSk(T,sk){for(const q of T.sk){const v=sk[q.id];q.lv=+v?.[0]||0;const s=CLS[T.cls].sk.find(s=>s[5].id===q.id);q.xp=q.lv?Math.min(skTk(s[5],q.lv).exp,(+v[1]||0)+(CUS.skx[q.id]||0)):0}}
// kp (pet kutipan yang dipilih) dan tunggangan yang ditanggalkan ialah pilihan pemain di luar simpanan server: jawapan server tidak boleh memadamnya
function cuIsi(T,w){const e=w.e,adaMt=(T.mounts||[]).length;T.lv=+e.lv;T.xp=+e.xp;T.gold=+e.gold;T.q=+e.q;T.qn=+w.siap;T.tier=+e.tier;T.slot3=+e.azimat?1:0;T.it={eo:cuEo(e,T.it?.eo),av:T.it?.av||0,pk:T.it?.pk||{},kp:T.it?.kp||0,besi:1,telur0:1,skv:1,eoMula:1};T.it.eo.pindah=e.pindah;T.it.eo.av=e.av||[];T.it.eo.alm=e.alm||[];T.it.eo.rupa=e.rupa||[];if(e.mount){T.mounts=e.mount.filter(k=>MT[k]);if(!T.mounts.includes(T.mount)&&(T.mount||!adaMt))T.mount=T.mounts[0]||null}if(e.sk)cuSk(T,e.sk);
 const ada=new Map((T.pets||[]).map(q=>[q.id,q]));T.pets=e.pets.map(s=>cuPet(s,ada.get(s.id)));T.telur=Object.entries(typeof e.telur==='object'&&e.telur||{[EU_ASAL]:+e.telur||0}).flatMap(([k,n])=>Array.from({length:+n},(_,i)=>({id:'t'+k+i,k:euK(k)})));T.tetas=e.tetas.map(t=>({id:t.id,k:euK(t.k),siap:cuMs(t.siap)}))}
function cuTerap(w){if(!w||w.id!==CUS.id||w.versi<CUS.versi)return;CUS.w=w;CUS.versi=w.versi;CUS.beza=Date.parse(w.masa)-Date.now();if(!playing||!P)return;
 const lv=P.lv,q0=P.q,n0=P.qn,pe=new Map(P.pets.map(q=>[q.id,[q.lv,bolehEvolve(q)]]));cuIsi(P,w);cuEmas();
 if(!CUS.petKotor){P.on=w.e.on.filter(i=>P.pets.some(q=>q.id===i));const g=w.e.gabung;if((P.merge?.d.id||null)!==g)cuDiam(()=>gantiGabung(g?P.pets.find(q=>q.id===g):null))}else P.on=P.on.filter(i=>P.pets.some(q=>q.id===i));
 cuDiam(syncPets);
 if(P.lv>lv){const s=stats();P.hp=s.hp;P.mp=s.mp;toast('Level up! You are now level '+P.lv+'!');beep(440,.5,'triangle',.08,1320);burst(P.x,P.y,'#ffe07a',30);fx.push({ring:1,x:P.x,y:P.y,r:3,c:'#ffe07a',t:0,l:.8});skillbar()}
 for(const q of P.pets){const l=pe.get(q.id);if(l&&!l[1]&&bolehEvolve(q))toast(namaPet(q)+' can evolve to '+STAGE[(q.ev||0)+1]+'! Open the Eudemon window.')}
 const c=QUEST[P.q];if(c&&P.q===q0&&n0<c[4]&&P.qn>=c[4])toast('Quest complete! Claim the reward in the Quest window.');drawQuest();petbar()}
let cuSenyap=0;function cuDiam(f){cuSenyap++;try{f()}finally{cuSenyap--}}
// Keadaan awal watak untuk begin()
function cuMula(w){CUS.on=true;CUS.id=w.id;CUS.w=w;CUS.versi=w.versi;CUS.beza=Date.parse(w.masa)-Date.now();CUS.bunuh.clear();CUS.mayat=[];CUS.petKotor=0;CUS.ragu=null;CUS.tetas.clear();CUS.skx={};MONC.q=[];const l=w.luar||{},s={...fresh(w.kelas,w.jantina)};cuIsi(s,w);
 s.eq={senjata:null,baju:null,azimat:null};s.on=w.e.on.slice();s.hp=+l.hp||9999;s.mp=+l.mp||9999;if(Z[l.z]){s.z=l.z;s.x=+l.x;s.y=+l.y}if(BAJU[l.baju])s.baju=l.baju;if('kutip'in l)kutipMuat(s,l.kutip);if(w.e.av?.includes(+l.av)||avAda(+l.av))s.it.av=+l.av;for(const k of['gm','sl','rb','ct'])if(w.e.alm?.includes(k+l.pk?.[k]))s.it.pk[k]=+l.pk[k];
 {const lama=(Array.isArray(l.sk)?l.sk:[]).map(v=>({id:v[0],lv:v[1],xp:v[2],s:v[3]}));if(Array.isArray(l.hb))l.hb.forEach((id,n)=>{const q=id&&s.sk.find(q=>q.id===id);if(q)q.s=n+1});else if(lama.length||!w.e.sk){const L=skLama(s.cls,s.lv,skSusun(s.cls,lama));if(w.e.sk)L.forEach((q,i)=>{if(q.s)s.sk[i].s=q.s});else s.sk=L}}
 if(w.e.mount){if(s.mounts.includes(l.mt))s.mount=l.mt;else if(l.mt==='')s.mount=null}else if(l.mt){s.mounts=[TUNG_HADIAH];s.mount=TUNG_HADIAH}CUS.luar=JSON.stringify(l);CUS.rupaL=cuRupaL(l);return s}
// Dipanggil selepas begin(): sambung semula gabungan
function cuSelepas(){if(!cuV7())toast('The game server needs the new version. Skills, mounts and Cronus monsters wait for it.');{const q=CUS.w.e.pindah,k='cu-pindah-'+CUS.id;let l=1;try{l=localStorage.getItem(k)}catch(e){}if(q&&String(q.t)!==l){try{localStorage.setItem(k,q.t)}catch(e){}setTimeout(eoPindahUI,3500)}}const g=CUS.w.e.gabung,q=g&&P.pets.find(q=>q.id===g);if(q)cuDiam(()=>{gantiGabung(q);petbar()});cuEmas()}
// ---------- Transaksi ----------
const cuV7=()=>CUS.w?.v>=7;
const CU_LAMBAT=()=>document.body.classList.toggle('cusibuk',!!CUS.sibuk);
// Satu tekanan butang = satu UUID. Panggilan yang diulang kerana talian memakai UUID yang sama, jadi server tidak mengiranya dua kali.
function cuTx(jenis,arg={},latar){if(!CUS.on)return Promise.resolve({ok:0,m:'Sign in required'});if(!latar){if(CUS.sibuk)return Promise.resolve({ok:0,m:''});CUS.sibuk=1;setTimeout(CU_LAMBAT,250)}
 const kunci=cuUuid(),id=CUS.id;return cuBaris(async()=>{try{await cuHantarBunuh();if(jenis!=='pet_panggil')await cuHantarPet();if(CUS.putus)return{ok:0,m:CU_ATAU};const r=await cuRpc('cu_tx',{p_watak:id,p_jenis:jenis,p_arg:arg,p_kunci:kunci},3);
  if(r.e){if(r.putus)cuPutus();return{ok:0,m:r.e}}cuTerap(r.d.watak);return{ok:1,m:[r.d.ok?1:0,r.d.m]}}finally{if(!latar){CUS.sibuk=0;CU_LAMBAT()}}})}
// Talian terputus: muat semula keadaan sebenar sebaik server boleh dihubungi
// Bunuhan yang jawapannya hilang: jika versi watak tidak berubah, server belum mengiranya, jadi masukkan semula ke dalam barisan
function cuRagu(w){const g=CUS.ragu;CUS.ragu=null;if(g&&w.versi===g.v0)for(const[id,v]of g.L){const x=CUS.bunuh.get(id)||{n:0,k:0};CUS.bunuh.set(id,{n:Math.min(200,x.n+v.n),k:Math.min(200,x.k+v.k)})}}
function cuPutus(){if(CUS.putus)return;CUS.putus=1;const cuba=async()=>{const r=await cuRpc('cu_watak_muat',{p_watak:CUS.id});if(r.d){cuRagu(r.d);CUS.putus=0;cuTerap(r.d);cuBaris(cuHantarBunuh);toast('Connected to the server again')}else setTimeout(cuba,5e3)};setTimeout(cuba,3e3)}
// ---------- Eudemon di luar dan gabung ----------
const cuPetKini=()=>({on:P.on.slice(),gabung:P.merge?P.merge.d.id:null});
async function cuHantarPet(){if(!CUS.petKotor||!CUS.on)return;const a=cuPetKini(),e=CUS.w.e;CUS.petKotor=0;if(JSON.stringify([a.on.slice().sort(),a.gabung])===JSON.stringify([e.on.slice().sort(),e.gabung]))return;
 const r=await cuRpc('cu_tx',{p_watak:CUS.id,p_jenis:'pet_panggil',p_arg:a,p_kunci:cuUuid()},2);if(r.d)cuTerap(r.d.watak);else{if(r.putus){CUS.petKotor=1;return cuPutus()}toast(r.e);const v=CUS.w;cuTerap(v)}}
let cuPetT=0;const cuPetUbah=()=>{if(!CUS.on||cuSenyap||!playing)return;CUS.petKotor=1;clearTimeout(cuPetT);cuPetT=setTimeout(()=>cuBaris(cuHantarPet),500)};
{const a=syncPets;syncPets=function(){a();cuPetUbah()};const b=gantiGabung;gantiGabung=function(d){b(d);cuPetUbah()}}
// ---------- Bunuhan: dilaporkan setiap dua saat. EXP, emas dan jatuhan dikira oleh server. ----------
function cuMati(m){if(!ONL.aktif)return;let id=null,j=1e9;Z[z].mobs.forEach((v,i)=>{if(v[0]!==m.k||(v[5]||MOB[v[0]][0])!==(m.n))return;const d=Math.hypot(v[2]-m.hx,v[3]-m.hy);if(d<j){j=d;id=z+':'+i}});if(!id)return;const v=CUS.bunuh.get(id)||{n:0,k:0};v.n=Math.min(200,v.n+1);if(m.el)v.k=Math.min(v.n,v.k+1);CUS.bunuh.set(id,v);CUS.mayat.push({x:m.x,y:m.y,z,b:m.k==='raja'?12:m.el?5:1});if(CUS.mayat.length>40)CUS.mayat.shift();if(!CUS.bunuhT)CUS.bunuhT=setTimeout(()=>{CUS.bunuhT=0;cuBaris(cuHantarBunuh)},2e3)}
async function cuHantarBunuh(){if(!CUS.bunuh.size||!CUS.on||CUS.putus)return;const L=[...CUS.bunuh].slice(0,20),v0=CUS.versi,my=CUS.mayat.splice(0);for(const[k]of L)CUS.bunuh.delete(k);const r=await cuRpc('cu_bunuh',{p_watak:CUS.id,p_senarai:L.map(([id,v])=>({id,n:v.n,k:v.k})),p_kunci:cuUuid()},3);
 if(r.putus){// Jawapan hilang: semak sama ada server sudah mengiranya, supaya tidak dikira dua kali atau hilang
  const w=await cuRpc('cu_watak_muat',{p_watak:CUS.id},2);CUS.ragu={L,v0};if(w.d){cuRagu(w.d);cuTerap(w.d)}else cuPutus();return}
 if(r.e){toast(r.e);return}
 const d=r.d,n=my.filter(a=>a.z===z);let g=+d.emas,b=n.reduce((a,v)=>a+v.b,0);if(g>0&&b){const satu=Math.floor(g/b);for(const a of n)for(let i=0;i<a.b;i++){b--;const h=b?satu:g;g-=h;if(h>0)lay({g:h,cu:1},a)}}
 cuTerap(d.watak);const lt={};for(const i of d.jatuh){if(i.k){dapat(1,eoNama(i));beep(700,.2,'sine',.05,1100)}else lt[i.id]=(lt[i.id]||0)+i.n}for(const k in lt)dapat(lt[k],EOI[k][0]);if(d.ditolak&&performance.now()-(CUS.tolakT||-1e6)>6e4){CUS.tolakT=performance.now();toast('Some kills were over the server limit and gave no reward')}}
{const a=kutipBarang;kutipBarang=function(d){if(!d.cu)return CUS.on?void(d.off=1):a(d);d.off=1;dapat(d.g);beep(1100,.07,'sine',.03,1600);cuEmas()};setInterval(()=>{if(CUS.on&&playing)cuEmas()},1e3)}
// ---------- Simpanan luar: tempat, HP, MP, rupa dan level skill ----------
const cuLuar=()=>({z,x:+P.x.toFixed(1),y:+P.y.toFixed(1),hp:Math.max(1,Math.round(P.hp)),mp:Math.round(P.mp),...(cuV7()?{kutip:kutipKod(),hb:Array.from({length:N_SK},(_,n)=>n+1).map(n=>P.sk.find(q=>q.s===n)?.id||0),mt:P.mount||'',av:P.it.av||0,pk:P.it.pk||{},skx:Object.fromEntries(Object.entries(CUS.skx).map(([k,n])=>[k,Math.round(n)]).filter(v=>v[1]>0))}:{baju:P.baju,kutip:P.kutip?'rakun':'',sk:P.sk.filter(s=>s.lv>1||s.xp||s.s).map(s=>[s.id,Math.max(1,s.lv),Math.round(s.xp),s.s||0]),mt:P.mounts.length?1:0})});
// Pakaian, avatar, pet kutipan dan tunggangan yang baru dipilih disimpan dalam beberapa saat; tempat dan HP kekal setiap 20 saat
const cuRupaL=l=>JSON.stringify([l.av,l.pk,l.kutip,l.mt,l.baju]);
function cuSimpan(paksa){if(!CUS.on||!playing||!P)return Promise.resolve();const t=performance.now(),l=cuLuar(),s=JSON.stringify(l),r0=cuRupaL(l);if(!paksa&&t-CUS.luarT<(r0===CUS.rupaL?2e4:2e3))return Promise.resolve();CUS.rupaL=r0;if(s===CUS.luar&&!CUS.bunuh.size)return Promise.resolve();CUS.luarT=t;return cuBaris(async()=>{await cuHantarBunuh();const r=await cuRpc('cu_watak_simpan',{p_watak:CUS.id,p_luar:l},paksa?2:0);if(r.d){for(const k in l.skx||{})if((CUS.skx[k]-=l.skx[k])<=.01)delete CUS.skx[k];CUS.luar=JSON.stringify({...l,skx:{}});if(r.d.watak)cuTerap(r.d.watak)}})}
const CU_LAMA7={ok:0,m:'The game server needs the new version for this.'};
// ---------- Fungsi permainan yang kini dijawab oleh server ----------
const cuPilih=(asal,f)=>(...a)=>CUS.on?f(...a):asal(...a);
eoHari=cuPilih(eoHari,()=>new Date(Date.now()+CUS.beza+288e5).toISOString().slice(0,10));
eoPakai=cuPilih(eoPakai,k=>cuTx('pakai',{k}));eoTanggal=cuPilih(eoTanggal,slot=>cuTx('tanggal',{slot}));eoJual=cuPilih(eoJual,k=>cuTx('jual',{k}));
eoBonus=cuPilih(eoBonus,(k,s)=>cuTx('bonus',{k,super:!!s}));eoKualiti=cuPilih(eoKualiti,(k,s)=>cuTx('kualiti',{k,super:!!s}));eoLevel=cuPilih(eoLevel,(k,s)=>cuTx('level',{k,super:!!s}));
eoSoket=cuPilih(eoSoket,k=>cuTx('soket',{k}));eoGem=cuPilih(eoGem,(k,n,g)=>cuTx('gem',{k,n,id:String(g)}));eoGemBuang=cuPilih(eoGemBuang,(k,n)=>cuTx('gem_buang',{k,n}));eoGabungSerpih=cuPilih(eoGabungSerpih,()=>cuTx('gabung_serpih'));
eoBeli=cuPilih(eoBeli,(id,n)=>EOQ[id]?cuTx('beli_alat',{id:+id}):cuTx('beli',{id:String(id),n}));
eoMallBeli=cuPilih(eoMallBeli,async(id,n,cara)=>{const r=await cuTx('mall',{id:String(id),n,cara});if(r.ok){const e=eo();e.rec=[id,...e.rec.filter(i=>i!==id)].slice(0,5)}return r});
eoSimpanBarang=cuPilih(eoSimpanBarang,(t,k)=>t==='e'?cuTx('gudang_alat',{k}):cuTx('gudang_barang',{id:String(k),n:eo().it[k]||0}));
eoAmbilBarang=cuPilih(eoAmbilBarang,(t,k)=>t==='s'?cuTx('gudang_barang',{id:String(k),n:-(eo().wh.it[k]||0)}):cuTx('gudang_ambil',{k:eo().wh.items[k]?.[1].k||''}));
eoEmasGudang=cuPilih(eoEmasGudang,n=>cuTx('gudang_emas',{n}));eoBesarGudang=cuPilih(eoBesarGudang,()=>cuTx('gudang_besar'));
eoTerima=cuPilih(eoTerima,id=>cuTx('buru_terima',{id}));eoTinggal=cuPilih(eoTinggal,id=>cuTx('buru_tinggal',{id}));eoTuntut=cuPilih(eoTuntut,id=>cuTx('buru_tuntut',{id}));eoMasukHarian=cuPilih(eoMasukHarian,()=>cuTx('harian'));
// Ubat berkesan serta-merta pada peranti ini; server menolak bilangannya di latar belakang
eoPakaiBarang=cuPilih(eoPakaiBarang,id=>{id=+id;const v=EOI[id],e=eo();if(!v)return{ok:0,m:'Unknown item'};if(P.dead)return{ok:0,m:'You cannot use items now'};if(!(e.it[id]>0))return{ok:0,m:'You need 1 '+v[0]};
 if(eoUb(id)){const s=stats(),t=v[5]>P.lv?'Requires level '+v[5]:P.pcd>0?'Potions are cooling down':v[3]?P.hp>=s.hp&&'Your HP is full':P.mp>=s.mp&&'Your MP is full';if(t)return{ok:0,m:t};if(!--e.it[id])delete e.it[id];P.pcd=4;P.hp=Math.min(s.hp,P.hp+v[3]);P.mp=Math.min(s.mp,P.mp+v[4]);burst(P.x,P.y,v[3]?'#ff9d9d':'#9dc4ff',14);beep(500,.2,'sine',.06,800);cuTx('guna',{id:String(id)},1).then(r=>{if(!r.ok&&CUS.w)cuTerap(CUS.w)});return{ok:1,m:v[3]?'+'+v[3]+' HP':'+'+v[4]+' MP'}}
 if(id===CLOVER)return{ok:0,m:'The Eudemon Clover is used when composing at Granny Kebayan'};let pet;if(id===KRIS){const q=P.pets.find(q=>q.id===eoPetKris)||pets[0]?.d;if(!q)return{ok:0,m:'Summon a eudemon first'};pet=q.id}
 return cuTx('guna',{id:String(id),pet}).then(r=>{if(r.ok&&id===TP){shut();pulangTerus()}if(r.ok&&id===RTP){shut();eoRawakTempat()}return r})});
eoKompos=cuPilih(eoKompos,async(t,aId,bId,aid,sup)=>{const A=P.pets.find(q=>q.id===aId);if(!A)return{ok:0,m:'Choose the main eudemon first'};const dulu=petRingkas(A),r=await cuTx('compose',{tab:t,utama:aId,kedua:bId||'',bahan:aid||'',super:!!(t==='main'&&sup)});if(r.ok){skillbar();burst(P.x,P.y,UNSUR[A.u].c,40,50);r.h=[dulu,petRingkas(A)]}return r});
eoSuperRebirth=cuPilih(eoSuperRebirth,async id=>{const A=P.pets.find(q=>q.id===id);if(!A)return{ok:0,m:'Choose the main eudemon first'};const dulu=petRingkas(A),r=await cuTx('super_rebirth',{id});if(r.ok)r.h=[dulu,petRingkas(A)];return r});
kstLantik=cuPilih(kstLantik,(seat,id)=>cuTx('knight',{seat,id}));kstLepas=cuPilih(kstLepas,seat=>cuTx('knight_buang',{seat}));
gain=cuPilih(gain,()=>{});petXp=cuPilih(petXp,()=>{});quest=cuPilih(quest,()=>drawQuest());swap=cuPilih(swap,()=>equipUI());
revive=cuPilih(revive,(a=>here=>{if(!here)return a(here);if(!P.dead||CUS.sibuk)return;cuTx('hidup').then(r=>{if(!r.ok)return r.m&&toast(r.m);if(!P.dead)return;a(1)})})(revive));
// Telur dan Eudemon
const cuTingkapPet=()=>{if($('butir'))return;if(open==='pet')petUI();if(open==='hatch'&&!/INPUT|SELECT/.test(document.activeElement?.tagName))tetasUI()};
mulaTetas=cuPilih(mulaTetas,e=>{beep(420,.3,'sine',.06,840);cuTx('tetas',{k:e.k},1).then(r=>{r.ok?cuTingkapPet():toast(r.m)})});
semakTetas=cuPilih(semakTetas,()=>{if(CUS.putus||window.ONL&&!ONL.aktif)return;for(const e of P.tetas)if(Date.now()>=e.siap+300&&!CUS.tetas.has(e.id)&&P.pets.length<PET_MAX){CUS.tetas.add(e.id);const ada=new Set(P.pets.map(q=>q.id));cuTx('tetas_ambil',{id:e.id},1).then(r=>{if(!r.ok){setTimeout(()=>CUS.tetas.delete(e.id),5e3);return}const q=P.pets.find(q=>!ada.has(q.id));if(!q)return;hasil('An egg has hatched! '+namaPet(q)+', element '+UNSUR[q.u].n+(q.u==='petir'?', the rarest of all!':'. It is yours now.'));beep(500,.6,'sine',.09,1500);burst(P.x,P.y,UNSUR[q.u].c,36);cuTingkapPet()})}});
const cuEvolve=q=>cuTx('pet_evolve',{id:q.id}).then(r=>{if(r.ok){const p=pets.find(p=>p.d===q)||P;burst(p.x,p.y,UNSUR[q.u].c,50,50);fx.push({ring:1,x:p.x,y:p.y,r:3,c:UNSUR[q.u].c,t:0,l:.9});beep(330,.8,'sine',.1,1400)}return r});
evolveSatu=cuPilih(evolveSatu,q=>cuEvolve(q).then(r=>{if(r.ok)hasil(namaPet(q)+' evolved to '+STAGE[q.ev]+'!');else if(r.m)toast(r.m);cuTingkapPet()}));
evolveSemua=cuPilih(evolveSemua,async()=>{let n=0;for(const q of[...P.pets])while(bolehEvolve(q)){const r=await cuEvolve(q);if(!r.ok){if(r.m)toast(r.m);return cuTingkapPet()}n++}(n?hasil:toast)(n?n+' evolution(s) completed!':'No eudemon can evolve yet. Adult needs level '+EVOLVE[0]+', Legendary needs level '+EVOLVE[1]+'.');cuTingkapPet()});
const cuBuangPet=q=>{P.on=P.on.filter(i=>i!==q.id);if(P.merge?.d===q)gantiGabung(null);syncPets();return cuTx('pet_buang',{id:q.id})};
// Skill, tunggangan, avatar dan cerita
tungBeli=cuPilih(tungBeli,k=>cuV7()?cuTx('tunggang_beli',{k}):CU_LAMA7);tungHadiah=cuPilih(tungHadiah,()=>cuV7()?cuTx('tunggang_hadiah'):CU_LAMA7);avatarBeli=cuPilih(avatarBeli,id=>cuV7()?cuTx('avatar_beli',{id}):CU_LAMA7);
almariBeli=cuPilih(almariBeli,(j,i)=>cuV7()?cuTx('almari_beli',{j,k:EO_PKJ[j]+i}):CU_LAMA7);
ceritaTuntut=cuPilih(ceritaTuntut,()=>cuTx('cerita_tuntut'));cabaranUbah=cuPilih(cabaranUbah,n=>cuTx('cabaran',{n}));
// Sejarah transaksi datang dari rekod server
const CU_JENIS={beli_alat:'Bought equipment',beli:'Bought items',mall:'Mall purchase',jual:'Sold an item',pakai:'Equipped an item',tanggal:'Took off an item',bonus:'Bonus forging',kualiti:'Quality upgrade',level:'Level upgrade',soket:'Socket opened',gem:'Gem socketed',gem_buang:'Gem removed',gabung_serpih:'Red Stone combined',gudang_alat:'Warehouse deposit',gudang_ambil:'Warehouse withdrawal',gudang_barang:'Warehouse items moved',gudang_emas:'Warehouse gold moved',gudang_besar:'Warehouse expanded',buru_terima:'Hunt accepted',buru_tinggal:'Hunt abandoned',buru_tuntut:'Hunt reward',harian:'Daily sign-in',telur_beli:'Bought an egg',skill:'Skill learned or upgraded',tunggang_beli:'Bought a mount',tunggang_hadiah:'Mount received',avatar_beli:'Bought an avatar',almari_beli:'Bought a Wardrobe item',pindah7:'Old items replaced',monster:'Cronus monster reward',tetas:'Egg hatching started',tetas_ambil:'Egg hatched',pet_buang:'Eudemon discarded',pet_evolve:'Eudemon evolved',pet_makan:'Eudemon fed',pet_nama:'Eudemon renamed',compose:'Eudemon composing',super_rebirth:'Eudemon Super Rebirth',knight:'Knight appointed',knight_buang:'Knight dismissed',hidup:'Revived with God\'s Blessing',cerita_tuntut:'Story reward',cabaran:'World challenge changed'};
mallLog=cuPilih(mallLog,async b=>{const t=uiEl('p','',b,'Loading...'),r=await cuRpc('cu_sejarah',{p_watak:CUS.id});t.remove();if(!b.isConnected)return;if(r.e||!r.d.length)return void uiEl('p','',b,r.e||'No transactions yet.');for(const h of r.d){const q=uiEl('div','elg',b),u=(v,n)=>v?(v>0?'+':'-')+enNo(Math.abs(v))+' '+n:'';uiEl('span','',q,CU_JENIS[h.jenis]||h.jenis);const x=[u(+h.emas,'gold'),u(+h.ep,'EP')].filter(Boolean).join(', ');uiEl('small','',q,(x?x+' · ':'')+new Date(h.at).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}))}});
// Bilangan ubat pada butang ubat: semua ubat yang boleh dipakai pada level ini
const cuUbat=()=>{let n=0;for(const i in P.it.eo.it)if(eoUb(+i)&&EOI[i][5]<=P.lv)n+=P.it.eo.it[i];return n};
// Town Portal: channeling dahulu, barang hanya ditolak apabila channeling siap
{const a=eoPakaiBarang;eoPakaiBarang=(id,tok)=>{if(+id!==TP||P.dead||!(eo().it[TP]>0)||!(bal('tp.sec')>0))return a(id,tok);kanal(()=>Promise.resolve(a(id,tok)).then(r=>{if(r?.m)r.ok?sysBaris(r.m):toast(r.m)}));return{ok:1,m:''}}}
