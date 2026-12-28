// Monster asal klien di Cronus dan map klien lain (0.13, binaan ujian peribadi): gerakan, serangan, kematian, ganjaran dan perkongsian antara pemain.
// Nama, rupa, saiz, level dan HP datang dari klien (MonsterInfo.ini). Serangan, pertahanan, EXP, emas, jatuhan, masa muncul semula dan bilangan TIADA dalam klien:
// semuanya nilai ujian sementara dalam Game Balance > Monsters. Tempat setiap keluarga ikut penanda map asal; titik tepat dijana oleh alat/mon_data.js.
// Watak dalam akaun: HP, kematian, muncul semula dan ganjaran dipegang oleh server (cu_mon_*). Tanpa akaun: semuanya pada peranti ini.
const MONC={q:[],t:0,sibuk:0,baca:0,mati:[],tolak:0,versi:0,diam:0};
const monWarna=m=>{const d=m.lv-P.lv;return m.el||m.ketua?'#ffff00':d>30?'#000000':d>4?'#c58cff':d>0?'#ff6a5a':d>-5?'#ffffff':'#00ff00'}; // anggaran kita bagi warna nama ikut beza level
const monMasa=()=>Date.now()+(CUS.on?CUS.beza:0);
// ---------- Merayau: kedudukan dikira daripada masa dan nombor tempat, jadi semua pemain nampak monster di tempat yang sama ----------
const monHash=(a,b)=>{let h=a*374761393+b*668265263|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const MON_P=9,monLurus=(a,b,c,d)=>{const n=Math.ceil(Math.hypot(c-a,d-b)*3);for(let i=1;i<=n;i++)if(blocked(a+(c-a)*i/n,b+(d-b)*i/n))return 0;return 1};
function monTitik(m,k){const c=m.tk||={};if(c[k])return c[k];for(const q in c)if(q<k-3)delete c[q];const a=monHash(m.slot,k)*6.283,r=MON_L*Math.sqrt(monHash(m.slot+977,k))*.6;let x=m.hx+Math.cos(a)*r,y=m.hy+Math.sin(a)*r;if(!monLurus(m.hx,m.hy,x,y)){x=m.hx;y=m.hy}return c[k]=[x,y]}
function monRayau(m){const s=monMasa()/1e3+m.slot*1.37,k=Math.floor(s/MON_P),u=s-k*MON_P,a=monTitik(m,k-1),b=monTitik(m,k),l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.3||!(m.ln?.[0]===k?m.ln[1]:(m.ln=[k,monLurus(...a,...b)])[1]))return[u<MON_P/2?a[0]:b[0],u<MON_P/2?a[1]:b[1],0];const q=Math.min(1,u*bal('mon.walk')/l);return[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,q<1?1:0]}
// ---------- Setiap bingkai ----------
const monSasar=m=>{if(!CUS.on||!m.sasar||m.sasar===CUS.id)return P;return ONL.rem?.get(m.sasar)||null};
function monJalan(m,x,y,v,dt){const d=Math.hypot(x-m.x,y-m.y);if(d<.05)return 1;const s=Math.min(d,v*dt),r=step(m,(x-m.x)/d*s,(y-m.y)/d*s);m.mv=v>bal('mon.walk')*1.3?2:1;m.sek=r?0:(m.sek||0)+dt;return d<=s+.05}
function eoMonAI(m,dt){m.t+=dt;m.kt+=dt;m.cd-=dt;m.hit-=dt;m.an=Math.max(0,m.an-dt*3);m.mv=0;if(m.dead)return;if(m.stun>0){m.stun-=dt;return}
 const d=dist(m,P);if(d>45&&m.agg!==2){const q=monRayau(m);m.x=q[0];m.y=q[1];return}
 if(m.agg===3){const q=monRayau(m);if(monJalan(m,q[0],q[1],bal('mon.run')*1.3,dt)||m.sek>.6){m.agg=m.agg0;m.x=q[0];m.y=q[1];if(!CUS.on)m.hp=m.max}return}
 const milik=!CUS.on||!m.sasar||m.sasar===CUS.id,rumah=Math.hypot(m.x-m.hx,m.y-m.hy);
 // mula menyerang sendiri: pemain atau Eudemonnya yang paling dekat, dalam jarak nampak asal dan tanpa halangan. Bilangan yang menyerang serentak dihadkan (nilai kita)
 if(m.agg===1&&milik&&(m.cek=(m.cek??Math.random()*.3)-dt)<0){m.cek=.3;const c=monPilih(m);if(c&&c.d<bal('mon.see')&&Math.hypot(c.q.x-m.hx,c.q.y-m.hy)<bal('mon.leash')+m.rd&&monTenang()&&monRamai()<monHad()&&monLurus(m.x,m.y,c.q.x,c.q.y)){m.agg=2;m.aim=c.q;m.pil=5;m.sasar=CUS.on?CUS.id:null}}
 if(m.agg===2){let S=milik?m.aim:monSasar(m);if(milik){m.pil=(m.pil??5)-dt;if(!monSah(S)||m.pil<0){S=monPilih(m)?.q||null;m.pil=5}}const sd=S?dist(m,S):99;
  if(!S||S.dead||P.sorok&&S===P||rumah>bal('mon.leash')||sd>14){m.agg=3;m.sasar=null;m.aim=null;return}
  m.aim=S;const R=.8+m.rd;if(sd>R)monJalan(m,S.x,S.y,bal('mon.run'),dt);else if(m.cd<=0){m.cd=bal('mon.speed');m.an=1;m.kl=Math.random()<.5?'a':'b';m.kt=0;if(milik)fx.push({l:.35,t:0,done:()=>{if(m.dead||!monSah(S)||dist(m,S)>=R+1.6)return;if(S!==P)nwKena(S.d,m);else if(P.merge)nwKena(P.merge.d,m);else{nwLapor(m);harm(monSerang(m))}}})}return}
 m.aim=null;const q=monRayau(m);if(Math.hypot(q[0]-m.x,q[1]-m.y)>1.2)monJalan(m,q[0],q[1],bal('mon.run'),dt);else{m.x=q[0];m.y=q[1];m.mv=q[2]}}
// Sasaran yang sah: pemain yang hidup, atau Eudemonnya yang hidup dan berada di luar
const monSah=q=>q===P?!P.dead&&!P.sorok:!!q&&pets.includes(q)&&P.merge?.d!==q.d&&!nwMati(q.d);
function monPilih(m){let b=null;for(const q of[P,...pets])if(monSah(q)){const d=dist(m,q);if(!b||d<b.d)b={q,d}}return b}
const monRamai=()=>mobs.reduce((a,m)=>a+(m.slot>=0&&!m.dead&&m.agg===2&&(!CUS.on||m.sasar===CUS.id)?1:0),0),monHad=()=>P.lv<bal('mon.new')?Math.ceil(bal('mon.many')/2):bal('mon.many');
// Lima saat selepas log masuk, bertukar map atau berpindah tempat, monster belum menyerang dahulu (nilai kita)
let monTiba={x:-99,y:-99,z:'',t:0};function monTenang(){return performance.now()-monTiba.t>5e3}
function monPindah(){if(z!==monTiba.z||Math.hypot(P.x-monTiba.x,P.y-monTiba.y)>8)monTiba.t=performance.now();monTiba.x=P.x;monTiba.y=P.y;monTiba.z=z}
const monSerang=m=>(bal('mon.atk')+m.lv*bal('mon.atkLv'))*(m.ketua?1.8:m.el?1.3:1);
// ---------- Lukisan ----------
function monLukis(m,dt){const s=TG*BW/1.8*m.zm,r=rig('mon'+m.rupa,m,()=>monRig(m.rupa));place(r,m.x,m.y,0,m.agg===2&&m.aim&&!m.aim.dead?m.aim:0,dt,8);r.o.scale.setScalar(s);if(!r.mesh)return;const C=EUM[r.eud].c,T=k=>C[k]?euT(r.eud,k):0;
 let k=m.mv===2&&C.r?'r':m.mv?C.w?'w':'r':'i',x=0;if((m.kl==='a'||m.kl==='b')&&C[m.kl]&&m.kt<T(m.kl)&&!m.mv){k=m.kl;x=m.kt}else if(m.hit>0&&m.kl!=='h'&&!m.mv&&C.h){m.kl='h';m.kt=0;k='h'}else if(m.kl==='h'&&m.kt<T('h')&&!m.mv){k='h';x=m.kt}else x=m.t%Math.max(.1,T(k));euGerak(r,m.t,k,x)}
// Kematian: gerakan mati asal dimainkan, kemudian badan pudar perlahan
function monRebah(m){m.dead=1;m.hp=0;const r=rigs.get(m);if(r?.mesh){rigs.delete(m);const q=r.mesh.material=r.mesh.material.clone();q.transparent=true;MONC.mati.push({r,t:0,q})}if(P.target===m)P.target=null;burst(m.x,m.y,'#ffe0b0',12,30)}
function monMatiLukis(dt){for(const d of MONC.mati){d.t+=dt;const C=EUM[d.r.eud].c,k=C.d?'d':'h',T=euT(d.r.eud,k);euGerak(d.r,1e3+d.t,k,Math.min(d.t,T));if(!C.d)d.r.body.rotation.x=-1.4*Math.min(1,d.t/.55);const q=Math.min(1,Math.max(0,(d.t-T-.6)/1.4));d.q.opacity=1-q;d.q.depthWrite=q<.5;if(q>=1||d.z!==undefined&&d.z!==z){SC.remove(d.r.o);d.off=1}else d.z=z}if(MONC.mati.some(d=>d.off))MONC.mati=MONC.mati.filter(d=>!d.off)}
// Boss (nama "L.."): nama kuning besar tanpa palang nyawa, dan kadang-kadang bercakap. Dua ayat ini sahaja yang diketahui daripada klien.
const MON_CAKAP=['You`re outmatched and outclassed.','This battle is beneath me.'];
// Lingkaran merah asal di kaki monster yang disasar
const bosLing={};
function bosTanah(){const m=P.target,on=m&&!m.dead&&m.slot>=0&&mobs.includes(m);let r=bosLing.m;if(!on){if(r)r.visible=false;return}if(!r){const t=new T3.TextureLoader().load('ui/a-ring-boss.webp');t.encoding=T3.sRGBEncoding;r=bosLing.m=new T3.Mesh(new T3.PlaneGeometry(2,2).rotateX(-Math.PI/2),new T3.MeshBasicMaterial({map:t,transparent:true,blending:T3.AdditiveBlending,depthWrite:false}));r.renderOrder=2}if(r.parent!==SC)SC.add(r);r.visible=true;r.position.set(m.x,floorY(m.x,m.y)+.04,m.y);r.scale.setScalar(Math.max(1,.9+m.rd));r.rotation.y=T*.6}
function bosCakap(m){if(!(m.el||m.ketua)||m.dead||dist(m,P)>10||!(m.agg===2||P.target===m))return;if(m.cakapT===undefined||T-m.cakapT>25){m.cakapT=T;m.ayat=MON_CAKAP[Math.random()*2|0];if(typeof ONL!=='undefined')ONL.cakapMon?.(m.n+' Lvl '+m.lv,m.ayat)}}
function gelembung(x,y,s){G.font='12px Arial,"Liberation Sans",Roboto,sans-serif';G.textAlign='left';const L=[];let b='';for(const k of BHS.t(s).split(' ')){if(b&&G.measureText(b+' '+k).width>148){L.push(b);b=k}else b=b?b+' '+k:k}L.push(b);const w=162,h=L.length*17+18;x=Math.round(x-w-34);y=Math.round(y-h-6);G.fillStyle='#0c0c08a8';G.fillRect(x,y,w,h);G.fillStyle='#fff';L.forEach((k,i)=>G.fillText(k,x+5,y+15+i*17))}
function monLabel(m,put){const d=dist(m,P);if(d>13&&P.target!==m)return;if(m.el||m.ketua){const a=put(m.x,m.y,m.tg*TG*BW/1.8+.12,m.n,monWarna(m),16.5);bosCakap(m);if(m.ayat&&T-m.cakapT<4)gelembung(a[0],a[1],m.ayat);if(m.stun>0)tag(a[0],a[1]-18,'stunned','#9fe8ff',13);return}const a=put(m.x,m.y,m.tg*TG*BW/1.8+.12,m.n,monWarna(m),13);palangMon(a[0],a[1],m.hp/m.max);if(m.stun>0)tag(a[0],a[1]-16,'stunned','#9fe8ff',13)}
// ---------- Ganjaran tanpa akaun ----------
const monExp=m=>(bal('mon.exp')+m.lv*bal('mon.expLv')+m.max*bal('mon.expHp')),monEmas=m=>(bal('mon.gold')+m.lv*bal('mon.goldLv')+m.max*bal('mon.goldHp'));
function monRespawn(m,saat){const id=z,i=m.slot,g=(m.gen||0)+1;fx.push({l:saat,t:0,done:()=>{if(z===id&&!mobs.some(q=>q.slot===i)){const n=monBaru(i);n.gen=g;const p=monRayau(n);n.x=p[0];n.y=p[1];mobs.push(n)}}})}
const monKelas=m=>m.ketua?3:m.el?2:1;
function eoMonRebah(m){monRebah(m);streak=streakT>0?streak+1:1;streakT=3;const k=monKelas(m);gain(monExp(m)*eoExp());if(!CUS.on){for(const i in m.rp||{}){const q=P.pets.find(q=>q.id===i);if(q)nwExp(q,monExp(m)*eoExp()*bal('pet.own')*Math.min(1,m.rp[i]/m.max))}m.rp=null}const B=EO_BOS[m.k],g=Math.round((B?B[1]+Math.random()*(B[2]-B[1]):monEmas(m)*rand(.8,1.3))*bal('rate.gold')),n=k===3?12:k===2?4:1;for(let i=0;i<n;i++)lay({g:Math.max(1,Math.ceil(g/n))},m);quest('kill',m.k);if(!B)eoUbatJatuh();if(!CUS.on)nwSoul(k>1?bal('pet.soulBoss'):1);
 if(!B&&Math.random()<bal('mon.egg.'+k)&&P.telur.length<TELUR_MAX){const L=Object.keys(EOE).filter(i=>EOE[i][1]!=='s'),j=L[Math.random()*L.length|0];P.telur.push({id:idBaru(),k:j});dapat(1,PET[j].telur)}
 eoMati(m);monRespawn(m,k===2&&!bal('mon.re.2')?B?B[0]:bal('mon.re.1'):bal('mon.re.'+k))}
// ---------- Pukulan ----------
// HITK memberitahu punca pukulan semasa: ['b'] serangan biasa, ['p', id] Eudemon, ['s', id skill, bahagian kuasa]. Server mengira kerosakan sendiri daripada stat watak di server.
let HITK=null;const monPemukul=()=>/^[pq]$/.test(HITK?.[0]||'')&&pets.find(p=>p.d.id===HITK[1].split(':')[0])||P;
{const a=hurt;hurt=function(m,d,c){if(!(m.slot>=0))return a(m,d,c);if(m.dead)return;if(!CUS.on){const b=m.agg;a(m,d,c);if(!m.dead){m.sasar=null;if(b!==2)m.aim=monPemukul()}return}if(!ONL.aktif)return;m.hit=.15;m.warna=c;if(m.agg!==2){m.agg=2;m.sasar??=CUS.id;m.aim=monPemukul()}const k=HITK||['b'];MONC.q.push([m.slot,k[0]+(k[1]!==undefined?':'+k[1]:''),k[2]===undefined?1:Math.round(k[2]*1e4)/1e4]);if(MONC.q.length>120)MONC.q.shift();if(!MONC.t)MONC.t=setTimeout(monHantar,MONC.sibuk?120:300)}}
const monZon=()=>z==='cronus'?{}:{p_zon:z}; // server V7.3 dan lebih lama hanya mengenali Cronus, jadi nama map dihantar di map lain sahaja (V7.4)
async function monHantar(){MONC.t=0;if(MONC.sibuk||!MONC.q.length||!CUS.on)return;if(!cuV7()){MONC.q=[];if(!MONC.lama){MONC.lama=1;toast('The game server needs the new version before Cronus monsters can be defeated.')}return}if(MONC.tiada&&z!=='cronus'){MONC.q=[];if(performance.now()-MONC.tolak>8e3){MONC.tolak=performance.now();toast('Monsters on this map can be defeated after the next server update')}return}const L=MONC.q.splice(0,60).filter(v=>(EO_MONS[v[0]][3]||'cronus')===z);if(!L.length)return;MONC.sibuk=1;const bf=[...Object.values(P.bf||{}).filter(b=>b.t>0&&(b.o.atk||b.o.krit)).map(b=>b.o.id),...(P.suis?[P.suis.o.id]:[])];
 try{const r=await cuRpc('cu_mon_pukul',{p_watak:CUS.id,p_x:+P.x.toFixed(2),p_y:+P.y.toFixed(2),p_pukul:L,p_buff:bf,...monZon()});if(r.tiada&&z!=='cronus')MONC.tiada=1;if(r.d)monJawab(r.d);else if(r.e&&!r.putus&&performance.now()-MONC.tolak>8e3){MONC.tolak=performance.now();toast(r.e)}}finally{MONC.sibuk=0;if(MONC.q.length&&!MONC.t)MONC.t=setTimeout(monHantar,60)}}
const monCari=i=>mobs.find(m=>m.slot===i&&!m.dead);
function monJawab(d){for(const[i,dm,cr]of d.h){const m=monCari(i)||{x:P.x,y:P.y};num(m,dm,ANGKA,cr);if(cr){hs=Math.max(hs,.045);shk=Math.min(9,shk+2)}beep(cr?260:190,.07,'square',.025,80)}
 monKeadaan(d.m,0);const kira=d.m.filter(v=>v[1]<=0);if(kira.length)send0('mh',{m:d.m});else if(performance.now()-MONC.siar>700||!MONC.siar){MONC.siar=performance.now();send0('mh',{m:d.m})}if(d.dapat)monDapat(d.dapat);if(d.xm!==undefined&&!MONC.q.length)P.xm=+d.xm;if(d.watak)cuTerap(d.watak)}

// Pemberitahuan pantas daripada pemain lain: hanya HP yang lebih rendah dalam generasi yang sama dipercayai untuk paparan; server membetulkannya dalam dua saat
function monKhabar(p){if(!Array.isArray(p?.m)||p.m.length>60)return;monKeadaan(p.m.filter(v=>{const m=Array.isArray(v)&&v.slice(0,4).every(Number.isFinite)&&monCari(v[0]);return m&&v[3]===m.gen&&v[1]<m.hp}),0)}
const send0=(e,p)=>window.ONL?.hantar?.(e,p);
// Ganjaran yang sudah dikira oleh server: emas jatuh di tempat monster rebah, barang ditunjukkan sebagai tulisan
function monDapat(D){for(const q of D){const m=EO_MONS[q.s],at=(m[3]||'cronus')!==z?{x:P.x,y:P.y}:q.at||MONC.jasad?.[q.s]||{x:m[1],y:m[2]};if(q.xp>0)dapat(q.xp,'exp');for(const i in q.px||{})nwDapat(P.pets.find(p=>p.id===i),+q.px[i]);if(!nwServer())nwSoul(EO_MON[m[0]][6]>1?bal('pet.soulBoss'):1);if(q.emas>0){const n=q.emas>400?5:1;let g=q.emas;for(let i=0;i<n;i++){const h=i===n-1?g:Math.floor(q.emas/n);g-=h;if(h>0)lay({g:h,cu:1},at)}}(P.mati||=[]).push({x:at.x,y:at.y,t:T});for(const j of q.jatuh||[]){if(j.k){dapat(1,eoNama(j));beep(700,.2,'sine',.05,1100)}else if(j.telur)dapat(1,PET[euK(j.telur)].telur);else dapat(j.n,EOI[j.id][0])}}}
// Keadaan daripada server: [tempat, HP, saat sebelum muncul semula, generasi, sasaran]. semua=1: tempat yang tiada dalam senarai adalah penuh dan hidup.
function monKeadaan(L,semua){const Q=new Set(monNo());if(!Q.size)return;const ada=new Set();for(const[i,hp,baki,gen,ss]of L){if(!Q.has(i))continue;ada.add(i);let m=mobs.find(q=>q.slot===i&&!q.dead);if(hp<=0){MONC.tunggu||={};if(baki>0)MONC.tunggu[i]=performance.now()+baki*1e3;if(m&&(gen===undefined||gen>=m.gen)){const at={x:m.x,y:m.y};m.gen=gen;monRebah(m);MONC.jasad||={};MONC.jasad[i]=at}continue}
  if(!m){m=monBaru(i);m.gen=gen;const p=monRayau(m);m.x=p[0];m.y=p[1];mobs.push(m)}if(gen<m.gen)continue;m.gen=gen;m.hp=Math.min(m.max,hp);if(ss){if(ss!==CUS.id){if(m.sasar!==ss){m.sasar=ss;m.aim=null}if(ONL.rem?.has(ss)&&m.agg!==3)m.agg=2}else if(m.agg!==3&&m.agg!==2&&hp<m.max&&Math.hypot(P.x-m.hx,P.y-m.hy)<bal('mon.leash')){m.sasar=ss;m.agg=2}else if(m.agg===2&&m.sasar!==ss){m.sasar=ss;m.aim=null}}else if(m.agg===2&&m.sasar!==CUS.id)m.agg=3}
 if(semua)for(const i of Q){if(ada.has(i))continue;const m=mobs.find(q=>q.slot===i&&!q.dead);if(!m){const n=monBaru(i),p=monRayau(n);n.x=p[0];n.y=p[1];mobs.push(n)}else if(m.hp<m.max&&!MONC.sibuk&&!MONC.q.some(q=>q[0]===i)){m.hp=m.max;if(m.agg===2){m.agg=3;m.sasar=null}}}}
async function monBaca(){if(!CUS.on||!playing||!monNo().length||MONC.tiada&&z!=='cronus'||document.hidden||!ONL.w||MONC.baca||!cuV7())return;const sepi=!ONL.rem?.size&&!mobs.some(m=>m.agg===2),n=performance.now(),id=z;if(sepi&&n-MONC.diam<8e3&&MONC.zon===z)return;MONC.zon=z;MONC.diam=n;MONC.baca=1;try{const r=await cuRpc('cu_mon_baca',{p_watak:CUS.id,...monZon()});if(r.tiada&&z!=='cronus')MONC.tiada=1;if(r.d&&id===z){monKeadaan(r.d.m,1);if(r.d.dapat?.length){for(const q of r.d.dapat)q.at=MONC.jasad?.[q.s];monDapat(r.d.dapat)}if(r.d.xm!==undefined)P.xm=+r.d.xm;if(r.d.watak)cuTerap(r.d.watak);else nwTerap(r.d.np)}}finally{MONC.baca=0}}
setInterval(monBaca,2e3);
