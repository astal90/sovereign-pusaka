// Sistem pet: telur, tetasan, unsur, evolve, kompos dan bingkai pet. Dimuat sebelum skrip utama index.html.
// ---------- Data yang senang diubah ----------
// Spesies diisi oleh eo-eudemon.js daripada data klien EO.
const PET={};
const STAGE=['Small','Adult','Legendary'],EVOLVE=[20,40];            // level untuk evolve ke Adult dan ke Legendary
let TETAS=5*60e3;const TETAS_MAX=6,TELUR_MAX=24,PET_MAX=16,BINTANG=5;let BINTANG_KUASA=.12; // masa tetas (ms) dan had
let KOMPOS_LV=20,KOMPOS_TAMBAH=1;   // kompos: level minimum kedua-dua pet dan bintang yang ditambah
const NAMA_PET=12;                                                   // panjang nama pet
const PET_KELUAR=2;                                                  // had panggil biasa; menjadi 3 pada level pet.slot3Lv
const UNSUR={api:{n:'Fire',c:'#ff6a3a'},air:{n:'Water',c:'#4aa8ff'},angin:{n:'Wind',c:'#4fe0b8'},tanah:{n:'Earth',c:'#d09a5a'},petir:{n:'Thunder',c:'#b884ff'}};
let PETIR=.05,UNSUR_KUAT=1.15;                                     // peluang unsur Petir; kuasa tambahan di map yang sepadan
const MAP_UNSUR={...Object.fromEntries(['treecity','wetland01','gob-decis','fenland01','island','iceland','volcano'].map(k=>[k,'angin'])),cronus:'angin',market:'tanah',kota:'angin',rimba:'angin',gurun:'tanah',paya:'air',ais:'air',api:'api'};
const PET_TUGAS=8;                                                   // level pet untuk tugasan "Ikatan roh"
// ---------- Kiraan ----------
const stage=p=>1+(p.ev||0);
const bolehEvolve=p=>(p.ev||0)<EVOLVE.length&&p.lv>=EVOLVE[p.ev||0];
const petKuat=(p,m=z)=>p.u==='petir'||p.u===MAP_UNSUR[m];
let petPow=p=>(6+p.lv*2.6)*PET[p.k].at*(1+.35*(p.ev||0))*(1+BINTANG_KUASA*p.s)*(petKuat(p)?UNSUR_KUAT:1);
// Kompos: pet yang sama jenis, kedua-duanya level 20 ke atas, dan unsur sama atau salah satunya Petir
const bolehKompos=(a,b)=>a!==b&&a.k===b.k&&a.lv>=KOMPOS_LV&&b.lv>=KOMPOS_LV&&(a.u===b.u||a.u==='petir'||b.u==='petir');
const namaPet=q=>q.n||PET[q.k].n;
// Bintang boleh ada pecahan (Akar Kayu menambah lebih daripada satu); nama hanya menunjukkan bintang penuh
let petBintang=q=>q.s||0,bintang=q=>Math.floor((q.s||0)+1e-6),tandaBintang=q=>bintang(q)?' ★'+bintang(q):'',perpuluhan=v=>String(Math.round(v*10)/10);
const hadPet=()=>P.slot3||P.lv>=bal('pet.slot3Lv')?3:PET_KELUAR;
const unsurRawak=()=>Math.random()<PETIR?'petir':['api','air','angin','tanah'][Math.random()*4|0];
const idBaru=()=>Date.now()+Math.random();
// ID kekal setiap pet: 'P-' dan 12 aksara rawak (60 bit), jadi tak berulang antara pemain. Tak berubah selepas evolve, tukar nama atau tukar peranti.
const idPet=()=>'P-'+[...crypto.getRandomValues(new Uint8Array(12))].map(v=>'0123456789ABCDEFGHJKMNPQRSTVWXYZ'[v&31]).join('');
function idLama(){const ada=new Set();for(const q of P.pets){if(typeof q.id==='string'&&/^P-/.test(q.id)&&!ada.has(q.id)){ada.add(q.id);continue}const l=q.id;q.id=idPet();ada.add(q.id);const i=P.on.indexOf(l);if(i>=0)P.on[i]=q.id}}
const bersihNama=v=>String(v??'').replace(/[^\p{L}\p{N} _'.-]/gu,'').replace(/\s+/g,' ').trim().slice(0,NAMA_PET);
// Tinggi pet berbanding tinggi watak (TG*BW), jadi pet ikut membesar bila watak dibesarkan. Rakun lebih kecil di PC sahaja.
const NISBAH={},layarPC=()=>innerWidth>760&&innerHeight>520;
let skalaPet=r=>NISBAH[r.pm]?NISBAH[r.pm]*TG*BW/PMODEL[r.pm].s:1;
let tinggiPet=(k,st)=>NISBAH[k+st]?NISBAH[k+st]*TG*BW+(st===3?.12:0):PMODEL[k+st]?.s||1;
// Nama dan bintang di atas kepala pet yang dipanggil
function tagPet(x,y,k,st,u,n,s){const a=pr(x,floorY(x,y)+tinggiPet(k,st)+.12,y);if(a[2]&&a[0]>-80&&a[0]<VW+80)tag(a[0],a[1],n+(s?' ★'+s:''),UNSUR[u]?.c||'#fff4e0',layarPC()?13:11)}
function labelPet(){for(const q of pets)if(P.merge?.d!==q.d)tagPet(q.x,q.y,q.d.k,stage(q.d),q.d.u,namaPet(q.d),bintang(q.d))}
// ---------- Model: fail statik dengan rangka ringkas kita sendiri ----------
// b: tulang [induk,x,y,z] (kedudukan mutlak, tinggi model = 1). w: berat setiap tulang bagi satu titik. s: tinggi dalam dunia. ik: kamera ikon.
const _ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const PMODEL={
};
const _pg={};
function petModel(k){if(_pg[k]!==undefined)return _pg[k];const M=PMODEL[k],H=M&&M.v();if(!H)return _pg[k]=null;
 const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,f=(a,q)=>Float32Array.from(a,v=>v/q),g=new T3.BufferGeometry(),set=(n,a,s)=>g.setAttribute(n,new T3.BufferAttribute(a,s));
 set('position',f(new Int16Array(raw(H.pos)),32000),3);set('normal',f(new Int8Array(raw(H.nor)),127),3);set('uv',f(new Uint16Array(raw(H.uv)),65535),2);g.setIndex(new T3.BufferAttribute(H.i32?new Uint32Array(raw(H.i)):new Uint16Array(raw(H.i)),1));ringankan(g,H);
 const A=g.attributes.position,n=A.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);
 for(let i=0;i<n;i++){const l=M.w(A.getX(i),A.getY(i),A.getZ(i)).filter(e=>e[1]>.001).sort((a,b)=>b[1]-a[1]).slice(0,4),t=l.reduce((a,e)=>a+e[1],0)||1;l.forEach((e,j)=>{si[i*4+j]=e[0];sw[i*4+j]=e[1]/t})}
 set('skinIndex',si,4);set('skinWeight',sw,4);
 const t=new T3.TextureLoader().load('pet-'+(M.f||k)+'.jpg');t.flipY=false;t.encoding=T3.sRGBEncoding;t.anisotropy=4;
 // sedikit cahaya sendiri supaya mata dan api hijau tak hilang di kawasan gelap
 return _pg[k]={g,t,m:new T3.MeshStandardMaterial({map:t,roughness:.85})}}
function petRig(k,u){const G=petModel(k);if(!G)return null;const M=PMODEL[k],o=new T3.Group(),body=new T3.Group(),B=M.b.map(()=>new T3.Bone());o.add(body);
 M.b.forEach(([p,x,y,z],i)=>{const q=p<0?[0,0,0,0]:M.b[p];B[i].position.set(x-q[1],y-q[2],z-q[3]);if(p>=0)B[p].add(B[i])});
 const q=new T3.SkinnedMesh(G.g,G.m);q.add(B[0]);q.bind(new T3.Skeleton(B));q.frustumCulled=false;q.castShadow=true;q.scale.setScalar(M.s);body.add(q);
 if(u&&UNSUR[u]){const c=glowS(UNSUR[u].c,M.s*1.5,.3);c.position.y=M.s*.42;c.renderOrder=-1;body.add(c)}   // cahaya unsur di belakang badan
 return{o,body,pm:k,B,tex:G.t}}
// k: id spesies; s: peringkat pet; u: unsur
function animal(k,s=1,u){const r=petRig(PMODEL[k]?k:k+s,u);if(r)return r;const o=new T3.Group(),body=new T3.Group();o.add(body);return{o,body,B:[]}}
let aAnimal=()=>{}; // eo-eudemon.js
// ---------- Tetasan (ikut jam sebenar, jadi terus berjalan walaupun game ditutup) ----------
function mulaTetas(e){if(P.tetas.length>=TETAS_MAX){toast('All hatching slots are in use');return}P.telur.splice(P.telur.indexOf(e),1);P.tetas.push({...e,siap:Date.now()+TETAS});beep(420,.3,'sine',.06,840);save()}
function semakTetas(){if(!P.tetas.length||window.ONL?.w&&!ONL.aktif)return;let jadi=0;for(const e of[...P.tetas])if(Date.now()>=e.siap&&P.pets.length<PET_MAX){P.tetas.splice(P.tetas.indexOf(e),1);const q={id:idPet(),k:e.k,u:unsurRawak(),lv:1,xp:0,s:0,ev:0};petLahir(q);P.pets.push(q);jadi=q;quest('hatch',q.k)}
 if(jadi){hasil('An egg has hatched! '+namaPet(jadi)+', element '+UNSUR[jadi.u].n+(jadi.u==='petir'?', the rarest of all!':'. It is yours now.'));beep(500,.6,'sine',.09,1500);burst(P.x,P.y,UNSUR[jadi.u].c,36);save();petbar();if(!$('butir')){if(open==='pet')petUI();if(open==='hatch'&&!/INPUT|SELECT/.test(document.activeElement?.tagName))tetasUI()}}}
const bakiTetas=e=>{const s=Math.max(0,Math.ceil((e.siap-Date.now())/1000));return s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'Full'};
// ---------- Evolve dan kompos ----------
function evolve(q){if(!bolehEvolve(q))return 0;q.ev=(q.ev||0)+1;const p=pets.find(p=>p.d===q)||P;burst(p.x,p.y,UNSUR[q.u].c,50,50);fx.push({ring:1,x:p.x,y:p.y,r:3,c:UNSUR[q.u].c,t:0,l:.9});beep(330,.8,'sine',.1,1400);quest('evolve',q.k);return 1}
function evolveSatu(q){if(evolve(q)){hasil(namaPet(q)+' evolved to '+STAGE[q.ev]+'!');save();petbar();petUI()}}
function evolveSemua(){let n=0;for(const q of P.pets)while(evolve(q))n++;(n?hasil:toast)(n?n+' evolution(s) completed!':'No eudemon can evolve yet. Adult needs level '+EVOLVE[0]+', Legendary needs level '+EVOLVE[1]+'.');if(n){save();petbar();petUI()}}
// Compose: eo-kompos.js
// ---------- Simpanan lama ----------
// Pet dan tunggangan asal sudah dibuang. Harganya dipulangkan sebagai emas sekali sahaja; senarai asal disimpan dalam petsLama dan mountsLama.
const MOUNT_LAMA={seladang:250,rusa:1300,kuau:4200,pari:0},PET_LAMA=150,TALI_LAMA=60;
function buangPetAsal(){euTukarLama();let e=0;const l=P.pets.filter(q=>!PET[q.k]),m=P.mounts.filter(k=>!MT[k]);if(l.length){P.petsLama=[...(P.petsLama||[]),...l];P.pets=P.pets.filter(q=>PET[q.k]);e+=l.length*PET_LAMA}
 if(m.length){P.mountsLama=[...(P.mountsLama||[]),...m];P.mounts=P.mounts.filter(k=>MT[k]);e+=m.reduce((a,k)=>a+(MOUNT_LAMA[k]||0),0)}if(P.mount&&!MT[P.mount])P.mount=P.mounts[0]||null;
 if(P.it.net){e+=P.it.net*TALI_LAMA;P.it.net=0}P.on=P.on.filter(i=>P.pets.some(q=>q.id===i));P.gold+=e;return e}
// ---------- Eudemon Compose ----------
let kpA=null,kpB=null,kpSusun=0;
function pergiNenek(){const n=Z[UTAMA].npcs.find(n=>n[0]==='nenek');goal={z:UTAMA,x:n[2]+.5,y:n[3]+1.7,npc:'nenek'};setAuto(0);P.target=null;if(P.mount)P.ride=1;travel()}
let komposUI=()=>{}; // eo-kompos.js
// Dipanggil oleh hud(): kemas kini kiraan detik pada bingkai yang sedang dibuka
function petDetik(){semakTetas();if(open==='pet'||open==='hatch')for(const s of $('panel').querySelectorAll('[data-siap]')){const v=bakiTetas({siap:+s.dataset.siap});if(s.textContent!==v)s.textContent=v}}
// Butang E: panggil pet terkuat yang boleh dipanggil, atau simpan semua
function panggilPet(){if(P.dead)return;if(P.on.length){P.on=P.merge?[P.merge.d.id]:[];syncPets();save();return}
 for(const q of[...P.pets].sort((a,b)=>petPow(b)-petPow(a)))if(P.on.length<hadPet()&&!P.on.some(i=>P.pets.find(p=>p.id===i).k===q.k))P.on.push(q.id);if(!P.on.length){toast('You have no eudemon yet. Buy an egg from Mother Suri.');return}syncPets();save()}
