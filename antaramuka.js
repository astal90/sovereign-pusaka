// Antara muka: bar skill, bingkai status, kotak kesan, peta mini, beg dan kedai.
// Susun atur ikut gambar dalam ui/. Kedudukan ditulis dalam piksel gambar asal.
const uiEl=(t,c,o,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;if(o)o.append(e);return e};
const nombor=v=>Math.floor(v).toLocaleString('en-US');
// ---------- Ikon ----------
function lukis(k){const c=document.createElement('canvas');c.width=c.height=112;const g=c.getContext('2d'),G='#ffe3a0',D='#8a5a1c';g.scale(2,2);g.translate(28,26);
 if(k==='auto'){L(g,'M-13-3A13 13 0 0 1 11-7M13 3A13 13 0 0 1-11 7',G,4);S(g,'M6-13L15-6 5-2ZM-6 13L-15 6-5 2Z',G)}
 if(k==='beg'){L(g,'M-6-10C-6-19 6-19 6-10',G,3.4);S(g,'M-14-10H14L17 12Q17 16 13 16H-13Q-17 16-17 12Z','#b9762c');S(g,'M-14-10H14L15 1Q0 8-15 1Z',G);S(g,'M-3 0H3V8H-3Z',D)}
 if(k==='baju')S(g,'M-7-15Q0-9 7-15L18-8 13 1 9-2V16H-9V-2L-13 1-18-8Z',G);
 if(k==='naik'){S(g,'M-13-16C-20 4-10 16 0 16 10 16 20 4 13-16L6-16C10 0 6 8 0 8-6 8-10 0-6-16Z',G)}
 if(k==='pet'){E(g,0,7,9,7.5,G);for(const[x,y]of[[-12,-2],[-5,-10],[5,-10],[12,-2]])E(g,x,y,3.8,5,G)}
 if(k==='skill'){S(g,'M-17-13Q-8-16 0-10 8-16 17-13V12Q8 9 0 14-8 9-17 12Z',G);ln(g,0,-9,0,12,D,2);for(const y of[-6,0,6]){ln(g,-12,y,-5,y+1,D,1.6);ln(g,12,y,5,y+1,D,1.6)}}
 if(k==='bunyi'||k==='senyap'){S(g,'M-16-5H-9L0-13V13L-9 5H-16Z',G);k==='bunyi'?L(g,'M5-6Q9 0 5 6M10-11Q17 0 10 11',G,3):L(g,'M6-6L16 6M16-6L6 6','#ff8d7a',3.4)}
 if(k==='grafik'){for(const[x,y]of[[-11,5],[0,-6],[11,2]]){ln(g,x,-14,x,14,D,3.4);E(g,x,y,4.6,4.6,G)}}
 if(k==='pulang'){S(g,'M0-16L18 0H12V15H-12V0H-18Z',G);S(g,'M-4 15V5H4V15Z',D)}
 if(k==='lompat'){S(g,'M0-16L13-2H5V7H-5V-2H-13Z',G);L(g,'M-11 14Q0 9 11 14',G,3)}
 if(k==='sembang'){S(g,'M-17-13H17V7H-3L-11 15V7H-17Z',G);for(const x of[-8,0,8])E(g,x,-3,2.4,2.4,D)}
 if(k==='karakter'){E(g,0,-8,7.5,8,G);S(g,'M-15 16C-15 4-8 2 0 2 8 2 15 4 15 16Z',G)}
 if(k==='tetapan'){for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);S(g,'M-3.6-18H3.6L5-10H-5Z',G);g.restore()}E(g,0,0,12.5,12.5,G);E(g,0,0,5,5,D)}
 if(k==='zirah'){S(g,'M-8-15Q0-9 8-15L18-9 15 2 10 0 9 16Q0 20-9 16L-10 0-15 2-18-9Z','#9fb2bd');S(g,'M-6-4Q0-1 6-4L5 8Q0 11-5 8Z','#e4edf2');L(g,'M-9 12Q0 16 9 12','#f0c060',3)}
 if(k==='misteri'){S(g,'M-15-4H15V15H-15Z','#a5404e');S(g,'M-17-10H17V-3H-17Z','#d4606c');S(g,'M-3-10H3V15H-3Z',G);L(g,'M0-10C-12-22-14-8 0-10 14-8 12-22 0-10',G,3)}
 return c}
const ikonC={};
function salin(c,src){const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(src,0,0,c.width,c.height)}
// Lukis model 3D (senjata, tunggangan) sekali, simpan, dan ulang jika teksturnya belum sampai
function ikon3d(c,key,bina){if(ikonC[key]){salin(c,ikonC[key]);return}const q=document.createElement('canvas');q.width=q.height=160;let n=0;
 const cuba=()=>{const{r,o,tex}=bina(),ok=!tex||tex.image?.complete!==false&&tex.image;q.getContext('2d').clearRect(0,0,160,160);portrait(q,r,o);salin(c,q);if(ok)ikonC[key]=q;else if(n++<40)setTimeout(cuba,150)};cuba()}
function ikonSenjata(c,k){ikon3d(c,'w'+k,()=>{const m=wpnMesh(k)||R('ikon-'+k,()=>({w:['',0,0,0,WEAP[k]()]})).o,a=new T3.Group(),b=new T3.Group();m.rotation.set(0,k==='kipas'||k==='kapak'?0:.5,0);b.add(m);b.updateMatrixWorld(true);const x=new T3.Box3().setFromObject(b),s=x.getSize(new T3.Vector3()),t=x.getCenter(new T3.Vector3());m.position.sub(t);b.rotation.z=-Math.PI/4;a.add(b);return{r:{o:a},o:{y:0,d:Math.max(s.y,s.x)*2.25,yaw:0},tex:m.material?.map}})}
// kunci ikon: 'i4' ikon skill/alat, 'w:besi' senjata, 'm:rusa' tunggangan, selain itu lukis()
function ikonKe(c,k){delete c.dataset.eu;if(euIkon(c,k))return;if(k[0]==='w'&&k[1]===':')ikonSenjata(c,k.slice(2));else if(k[0]==='m'&&k[1]===':')ikon3d(c,k,()=>{const an=animal(k.slice(2),1);aAnimal(an,.4,0);return{r:an,o:{y:.8,d:6.6,yaw:1},tex:an.tex}});else if(/^i\d+$/.test(k)){const q=document.createElement('canvas');q.width=q.height=112;icon(q.getContext('2d'),+k.slice(1),1);salin(c,q)}else if(k.startsWith('p:')){const[,id,st]=k.split(':');ikon3d(c,k,()=>{const an=animal(id,+st);aAnimal(an,1,0);return{r:an,o:PMODEL[an.pm]?.ik,tex:an.tex}})}else if(k.startsWith('e:'))ikonEO(c,+k.slice(2));else if(k.startsWith('b:')){const id=k.slice(2);ikon3d(c,k+P.cls+P.sex,()=>{const h=human(rupa(id,0));aHuman(h,.4,{});const t=h.hero?.mesh?.material?.map;return{r:h,o:{y:1.02,d:3.9,yaw:.35},tex:t}})}else salin(c,ikonC[k]||=lukis(k))}
// Rupa watak pemain dengan baju tertentu
const rupa=(id,senjata)=>({...CLS[P.cls].look,...BAJU[id][4],hero:1,bare:id==='asal'?1:0,sex:P.sex||'l',w:senjata?wp().k:0,...(senjata&&typeof eoLook==='function'?eoLook():{})});
const kunciItem=i=>i.slot==='senjata'?'w:besi':i.slot==='baju'?'zirah':'azimat';
// ---------- Bar skill ----------
// Bar gaya EO: gambar ui/bar-*.webp, susun atur dalam bar-eo.css. BAR: [id, gambar, tulisan, x dari tengah BP, y dari bawah, lebar, tinggi, bulatan]
const BAR=[['bBp','','BP',0,38,159,56],['bQuest','quest','Quest',-292,58,48,46,1],['bSosial','sosial','Social',-241,58,48,46,1],['bTeam','team','Team',-190,58,48,46,1],['bTrade','trade','Trade',-139,58,48,46,1],['bMall','mall','',-86,53,63,63],
 ['bWear','karakter','Character',133,58,48,46,1],['bBag','beg','Bag',184,58,48,46,1],['bPet','pet','Eudemon',235,58,48,46,1],['bSkill','skill','Skills',285,58,48,46,1],['bDivin','divin','Divinity',336,58,48,46,1],['bLain','lain','Others',387,58,48,46,1]];
// Petak ikut klien: baris atas F1 hingga F10 dan petak klik kanan tetikus, baris bawah 1 hingga 9. F9 dan F10 ditambah atas permintaan pemilik (klien asal ada F1 hingga F8).
const N_SK=11,KANAN=10,skKod=i=>i===KANAN?'':'F'+(i+1);
// Telefon: butang serang besar di sudut, empat skill sehalaman pada lengkung dalam, fungsi pada lengkung luar. [jarak dari kanan, jarak dari bawah, saiz]
const BUSUR=(()=>{const A=58,t=(r,a,s)=>[A+r*Math.cos(a*Math.PI/180),A+r*Math.sin(a*Math.PI/180),s],sk=[0,1,2,3].map(i=>t(92,-4+i*31.3,46)),f=[];[5,2,0,4,1].forEach((b,i)=>f[b]=t(144,8+i*20.5,38));f[3]=[A,A,80];[6,7,8].forEach((b,i)=>f[b]=t(188,20+i*13,36));return{sk,f,tukar:t(67,124,30)}})();
const busur=(e,v)=>v.forEach((n,i)=>e.style.setProperty(['--r','--b','--s'][i],n.toFixed(1)+'px'));
function letak(e,x,y){e.style.setProperty('--kx',x);e.style.setProperty('--ky',y);e.classList.add('sg');e.style.order=x+(y?20:0)}
$('bChat').onclick=()=>toast('Sign in to an account to use chat');window.tukarWatak=()=>{save();location.reload()};$('bAkaun').onclick=()=>open==='tetapan'?shut():panel('tetapan');
for(const[id,g,l,x,y,w,h,rim]of BAR){const e=$(id);if(g)uiEl('i','g',e).style.backgroundImage=`url(ui/${/sosial|divin/.test(g)?'a-b':'bar'}-${g}.webp)`;if(l)uiEl('span','l',e,l);if(rim)e.classList.add('rim');[['--mx',x],['--my',y],['--mw',w],['--mh',h]].forEach(([k,v])=>e.style.setProperty(k,v))}
// Fungsi yang boleh diletak dalam petak 1 hingga 9: [nama, gambar klien, kekunci lama, tindakan]. Auto, Jump dan Home memakai butang asal game (#bAuto, #bJump, #bHome).
const FUNGSI={potion:['Potion','','Q',()=>potion()],pet:['Summon or rest eudemons','a-f-pet','E',()=>panggilPet()],merge:['Merge','a-f-gabung','R',()=>merge()],attack:['Attack','a-f-serang','F',()=>strike()],ride:['Ride','a-f-naiki','T',()=>ride()],swap:['Switch weapon','a-f-tukar','X',()=>swap()],auto:['Auto','a-f-auto','Z','bAuto'],jump:['Jump','a-f-lompat','Spc','bJump'],home:['Home','','H','bHome']};
const PETAK_ASAL=['potion','pet','merge','attack','ride','swap','auto','jump','home'].map(k=>'f:'+k);
const PANTAS=document.createElement('div');PANTAS.id='pantas';PANTAS.hidden=true;document.body.append(PANTAS);for(const k of['auto','jump','home'])PANTAS.append($(FUNGSI[k][3]));
// Isi petak disimpan pada peranti bagi setiap watak: 'f:<fungsi>', 's:<id skill>', 'i:<id barang>' atau ''
const petakKunci=()=>'sp-petak-'+(CUS.on?CUS.id:'tempatan-'+P.cls);let petakV=null,petakK='';
function petakKini(){const k=petakKunci();if(petakK===k)return petakV;petakK=k;let v;try{v=JSON.parse(localStorage.getItem(k))}catch(e){}return petakV=Array.isArray(v)&&v.length===9?v.map(q=>/^(f:[a-z]+|[si]:\d+|)$/.test(q)&&(q[0]!=='f'||FUNGSI[q.slice(2)])?q:''):[...PETAK_ASAL]}
function petakSimpan(){try{localStorage.setItem(petakKunci(),JSON.stringify(petakV))}catch(e){}skillbar()}
const skNombor=id=>CLS[P.cls].sk.findIndex(s=>s[5].id===+id);
const gambarKe=(c,u)=>{const im=new Image();im.onload=()=>{const g=c.getContext('2d'),k=Math.min(c.width/im.width,c.height/im.height);g.imageSmoothingQuality='high';g.clearRect(0,0,c.width,c.height);g.drawImage(im,(c.width-im.width*k)/2,(c.height-im.height*k)/2,im.width*k,im.height*k)};im.src='ui/'+u+'.webp'};
function petakIkon(c,q){const id=q.slice(2);if(q[0]==='s'){const i=skNombor(id);if(i>=0)skIkon(c,CLS[P.cls].sk[i][5].ik)}else if(q[0]==='i')ikonKe(c,eoIkon(+id));else if(id==='potion')ikonKe(c,eoIkon(eoUbat()||HP_ASAS));else if(id==='home')ikonKe(c,eoIkon(TP));else gambarKe(c,FUNGSI[id][1])}
function petakGuna(n){const q=petakKini()[n],id=q.slice(2);if(!q)return;if(q[0]==='s'){const i=skNombor(id);if(i>=0&&P.sk[i].lv)skill(i)}else if(q[0]==='i'){if(!eo().it[id]){toast('You have no more of this item');return}const r=eoPakaiBarang(id);if(r)eoBuatKini(r)}else{const f=FUNGSI[id][3];typeof f==='string'?$(f).click():f()}}
// Baris atas PC: 8 petak kekunci F dan satu petak klik kanan, sama banyak dengan petak 1-9 di bawah. Anak panah menggeser baris supaya F9 dan F10 kelihatan; semua kekunci F1-F10 berfungsi pada bila-bila masa.
let halF=0;function skHalaman(n){halF=n?1:0;for(const q of BTN)if(q.i<KANAN){const x=q.i-halF*2;letak(q.e,x,1);q.e.classList.toggle('luar',x<0||x>7)}const e=$('slots').querySelector('.half');if(e){e.classList.toggle('on',!!halF);e.title=e.ariaLabel=halF?'Show F1 to F8':'Show F3 to F10'}}
let muka=0;function mukaSkill(n){muka=(n+3)%3;$('slots').dataset.muka=muka}
for(const[id,k,l]of[['bMount','naik','Mount'],['bChat','sembang','Chat'],['bSnd','bunyi','Sound'],['bGfx','grafik','Graphics'],['bAkaun','tetapan','Settings']]){const e=$(id),c=uiEl('canvas','',e);c.width=c.height=112;salin(c,lukis(k));uiEl('span','l',e,e.dataset.l||l)}
$('bLain').onclick=()=>{$('lain').hidden=!$('lain').hidden};addEventListener('pointerdown',e=>{if(!e.target.closest?.('#lain,#bLain'))$('lain').hidden=true},true);for(const id of['bMount','bChat','bAkaun'])$(id).addEventListener('click',()=>{$('lain').hidden=true});
$('bQuest').onclick=()=>open==='log'?shut():questUI();$('bMall').onclick=()=>open==='mall'?shut():mallUI();$('bBp').onclick=()=>open==='equip'?shut():equipUI();$('bDivin').onclick=()=>belum();$('bSosial').onclick=()=>$('bChat').click();$('gear').onclick=()=>$('bAkaun').click();
$('bWear').onclick=()=>open==='equip'?shut():equipUI();$('bMount').onclick=()=>panel('naik');
$('bSnd').onclick=()=>{muted=!muted;const e=$('bSnd');salin(e.children[0],lukis(muted?'senyap':'bunyi'));e.children[1].textContent=muted?'Muted':'Sound'};
function skillbar(){const b=$('slots');for(const k of['bAuto','bJump','bHome'])PANTAS.append($(k));b.replaceChildren();BTN.length=0;mukaSkill(muka);
 const buat=(n,k,f,x,y,v)=>{const e=uiEl('button','',b);e.title=n+(k?' ('+k+')':'');e.setAttribute('aria-label',n);const c=uiEl('canvas','',e);c.width=c.height=112;const w=uiEl('span','cdw',e),cd=uiEl('span','cd',w);uiEl('span','k',e,k);const t=uiEl('span','n',e);e.onclick=()=>{f();e.blur()};letak(e,x,y);busur(e,v);return{e,c,cd,t,f}};
 for(let i=0;i<N_SK;i++){const s=slotSk(i),k=skKod(i),q=buat(s?.[0]||(i===KANAN?'Right mouse skill':'Empty skill slot'),k||'right mouse',()=>{const j=slotKini()[i];if(j<0)return choose(i);if(i!==KANAN)choose(i,1);skill(j)},i===KANAN?8:i,1,BUSUR.sk[i%4]);q.e.classList.add('sks','m'+(i/4|0));if(i===KANAN){q.e.classList.add('kanan');q.e.querySelector('.k').textContent=''}q.i=i;if(s)skIkon(q.c,s[5].ik);q.e.dataset.petak='s'+i;seretIkut(q.e,()=>{const j=slotKini()[i];return j<0?null:{q:'s:'+CLS[P.cls].sk[j][5].id,dari:'s'+i}});BTN.push(q)}
 petakKini().forEach((v,n)=>{const f=v[0]==='f'?FUNGSI[v.slice(2)]:null,sk=v[0]==='s'?CLS[P.cls].sk[skNombor(v.slice(2))]:null,nama=f?f[0]:sk?sk[0]:v?EOI[v.slice(2)]?.[0]||'':'Empty slot',lama=typeof f?.[3]==='string'?$(f[3]):null;let q;
  if(lama){lama.replaceChildren();const c=uiEl('canvas','',lama);c.width=c.height=112;uiEl('span','k',lama,n+1);uiEl('span','l',lama,nama);letak(lama,n,0);busur(lama,BUSUR.f[n]);b.append(lama);q={e:lama,c,f:()=>lama.click()};lama.title=nama+' ('+(n+1)+', '+f[2]+')'}
  else q=buat(nama,n+1+(f?', '+f[2]:''),()=>petakGuna(n),n,0,BUSUR.f[n]),q.e.querySelector('.k').textContent=n+1;
  q.v=v;q.e.classList.add('ptb');q.e.dataset.petak='p'+n;if(v)petakIkon(q.c,v);seretIkut(q.e,()=>petakKini()[n]?{q:petakKini()[n],dari:'p'+n}:null);BTN.push(q)});
 const h=uiEl('button','tukar',b);h.title=h.ariaLabel='Next skills';busur(h,BUSUR.tukar);h.onclick=()=>{mukaSkill(muka+1);h.blur()};const hf=uiEl('button','half',b);hf.onclick=()=>{skHalaman(!halF);hf.blur()};skHalaman(halF);choose(slotSk(sel)?sel:0,1)}
// Sejuk, bilangan dan keadaan setiap petak
const skPetak=(b,j)=>{const k=j<0?null:CLS[P.cls].sk[j],o=k?.[5];let q=0,n='';b.e.classList.toggle('kosong',!k);if(k){q=o.xp?1-(P.xm||0)/100:P.cds[j]/Math.max(.1,skCd(k));n=o.xp?(P.xm>=100?'':Math.floor(P.xm||0)+'%'):P.cds[j]>0?Math.ceil(P.cds[j]):'';b.e.classList.toggle('xps',!!o.xp&&P.xm>=100)}return[q,n]};
function petakHud(b){const{e,cd,t,v}=b;let q=0,n='';if(b.i!==undefined){[q,n]=skPetak(b,slotKini()[b.i])}else if(v[0]==='s')[q,n]=skPetak(b,skNombor(v.slice(2)));else if(v[0]==='i'){n=eo().it[v.slice(2)]||0;q=P.pcd/4}else if(v==='f:potion'){q=P.pcd/4;n=cuUbat()}else if(v==='f:pet'){n=P.on.length+'/'+hadPet();e.classList.toggle('sel',P.on.length>0)}else if(v==='f:ride')e.classList.toggle('sel',!!P.ride);else if(v==='f:merge'){q=P.mcd/3;e.classList.toggle('sel',!!P.merge)}if(cd){cd.style.height=Math.max(0,Math.min(1,q))*100+'%';t.textContent=n}}
// ---------- Seret ke petak seperti dalam klien ----------
// Tetikus: tekan dan tarik. Sentuh: tahan seketika, kemudian tarik (dalam tetingkap Skill dan Bag boleh terus ditarik). Lepas di luar petak: petak asal dikosongkan.
let SRT=null;
function seretIkut(e,ambil,terus){e.addEventListener('pointerdown',v=>{if(v.button||SRT)return;const q=ambil();if(!q)return;const s=SRT={q,x:v.clientX,y:v.clientY,id:v.pointerId,on:0,boleh:v.pointerType!=='touch'||!!terus,e,had:v.pointerType==='touch'?12:6};if(!s.boleh)s.t=setTimeout(()=>{s.boleh=1;if(SRT===s)seretMula(s)},380)});e.addEventListener('dragstart',v=>v.preventDefault())}
function seretMula(s){if(s.on)return;s.on=1;const c=s.g=document.createElement('canvas');c.id='seret';c.width=c.height=112;petakIkon(c,s.q.q);document.body.append(c);document.body.classList.add('menyeret');c.style.transform=`translate(${s.x-20}px,${s.y-20}px)`;if(joy){joy.on=joy.x=joy.y=0}}
addEventListener('pointermove',v=>{const s=SRT;if(!s||v.pointerId!==s.id)return;const d=Math.hypot(v.clientX-s.x,v.clientY-s.y);if(!s.on){if(d<s.had)return;if(!s.boleh){clearTimeout(s.t);SRT=null;return}seretMula(s)}v.preventDefault();v.stopPropagation();s.g.style.transform=`translate(${v.clientX-20}px,${v.clientY-20}px)`;const p=document.elementFromPoint(v.clientX,v.clientY)?.closest?.('[data-petak]');if(p!==s.p){s.p?.classList.remove('sasar');p?.classList.add('sasar');s.p=p}},true);
addEventListener('touchmove',v=>{if(SRT?.on)v.preventDefault()},{passive:false,capture:true});
function seretTamat(v,batal){const s=SRT;if(!s||v.pointerId!==s.id)return;SRT=null;clearTimeout(s.t);if(!s.on)return;s.g.remove();s.p?.classList.remove('sasar');document.body.classList.remove('menyeret');const tahan=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',tahan,{capture:true,once:true});setTimeout(()=>removeEventListener('click',tahan,true),60);if(batal)return;const p=document.elementFromPoint(v.clientX,v.clientY);taruh(s.q,p?.closest?.('[data-petak]')?.dataset.petak||'',!!p?.closest?.('#slots,#bar,#panel'))}
addEventListener('pointerup',v=>seretTamat(v),true);addEventListener('pointercancel',v=>seretTamat(v,1),true);
// q: isi yang ditarik, ke: 's0'-'s10' (petak skill), 'p0'-'p8' (petak 1-9) atau '' (luar petak)
function taruh({q,dari},ke,dalam){if(ke===dari)return;const v=petakKini(),kosong=()=>{if(!dari)return;if(dari[0]==='p')v[+dari.slice(1)]='';else slotKosong(+dari.slice(1))};
 if(!ke){if(dari&&!dalam){kosong();petakSimpan()}return}
 const n=+ke.slice(1);if(ke[0]==='s'){if(q[0]!=='s'){toast('Only skills fit in this box. Use boxes 1 to 9.');return}const i=skNombor(q.slice(2)),lama=slotKini()[n];if(i<0)return;slotTulis(i,n+1);if(dari?.[0]==='s'&&lama>=0)slotTulis(lama,+dari.slice(1)+1);else if(dari?.[0]==='p')v[+dari.slice(1)]=lama>=0?'s:'+CLS[P.cls].sk[lama][5].id:''}
 else{const lama=v[n];v[n]=q;if(dari?.[0]==='p')v[+dari.slice(1)]=lama;else if(dari?.[0]==='s'&&lama[0]==='s'){const j=skNombor(lama.slice(2));if(j>=0)slotTulis(j,+dari.slice(1)+1)}else if(dari?.[0]==='s')slotKosong(+dari.slice(1))}
 save();petakSimpan();beep(700,.06,'square',.025,900);if(open==='skill')skillUI()}
// ---------- Kotak kesan di bawah bingkai: satu kotak bagi setiap kesan yang sedang ada ----------
function kesan(){const r=[];
 if(P.merge)r.push(['gabung','i6','','Merged with '+namaPet(P.merge.d)+', lasts until you separate']);
 return r}
function lukisKesan(){const b=$('status'),r=kesan(),k=r.map(v=>v[0]+v[1]).join();if(b.dataset.k!==k){b.dataset.k=k;b.textContent='';for(const v of r){const e=uiEl('button','',b);e.title=v[3];e.setAttribute('aria-label',v[3]);const c=uiEl('canvas','',e);c.width=c.height=96;ikonKe(c,v[1]);uiEl('span','',e);e.onclick=()=>toast(v[3])}}r.forEach((v,i)=>{const s=b.children[i].lastChild;if(s.textContent!==v[2])s.textContent=v[2]})}
// ---------- Pet di atas skrin: Panggil, Simpan dan Gabung ----------
let petH=0;
function petbar(){const b=$('pets'),kad=145,atas=innerWidth>760,had=atas?$('map').offsetLeft-$('me').offsetWidth-52:innerWidth-$('quest').offsetWidth-6,muat=Math.max(1,Math.min(5,Math.floor(had/kad))),ms=Math.max(1,Math.ceil(P.pets.length/muat));petH=Math.min(petH,ms-1);
 const isi=P.pets.slice(petH*muat,petH*muat+muat),kunci=[petH,muat,...isi.map(q=>[q.id,q.n,q.lv,q.s,stage(q),Math.round(q.xp/need(q.lv)*88),P.on.includes(q.id),P.merge?.d===q,P.ride,P.mounts.length,Math.round(nwBaki(q)*88),nwMati(q)?nwA(q).s:-1])].join();if(b.dataset.k===kunci)return;b.dataset.k=kunci;b.textContent='';
 for(const q of isi){const on=P.on.includes(q.id),gb=P.merge?.d===q,n=namaPet(q),md=nwMati(q),e=uiEl('div','pt'+(on?' on':'')+(gb?' gb':'')+(md?' mati':''),b),f=uiEl('button','pg',e);f.title='Manage '+n;f.setAttribute('aria-label','Manage '+n);f.onclick=()=>panel('pet');const c=uiEl('canvas','',f);c.width=c.height=112;ikonKe(c,'p:'+q.k+':'+stage(q));uiEl('span','lp',e,q.lv);
  const t=uiEl('div','nm',e);uiEl('b','',t,md?'Soul '+(nwA(q).s||0)+'/'+bal('pet.souls'):n+tandaBintang(q)).style.color=md?'#9fc8ff':UNSUR[q.u].c;const x=uiEl('i','',uiEl('div','xp',t));x.style.width=Math.min(100,q.xp/need(q.lv)*100)+'%';t.title='Eudemon EXP';
  const hp=uiEl('div','dr');t.insertBefore(hp,t.lastChild);hp.title=md?'Dead':on?'Summoned':'Resting';hp.style.setProperty('--h',nwBaki(q).toFixed(3));
  // butang di bawah kad seperti klien: nombor petak, Sum atau Dism, sayap (Merge) dan kuda (Ride)
  const bt=(k,l,f,s)=>{const q=uiEl('button',k,e,s);q.title=q.ariaLabel=l;q.onclick=v=>{v.stopPropagation();f();q.blur()};return q};
  uiEl('span','no',e,P.pets.indexOf(q)+1);const a=uiEl('div','ak',e);
  a.append(bt(on?'dism':'sum',(on?'Rest':'Summon')+' '+n,()=>summon(q),on?'Dism':'Sum'));if(on||gb)a.append(bt('sayap'+(gb?' on':''),(gb?'Split':'Merge')+' '+n,()=>merge(q)));if(on&&P.on.indexOf(q.id)===0&&P.mounts.length)a.append(bt('kuda'+(P.ride?' on':''),P.ride?'Dismount':'Ride',()=>{ride();petbar()}))}
 if(ms>1){const h=uiEl('div','hl',b),k=(s,d,l)=>{const e=uiEl('button','',h,s);e.setAttribute('aria-label',l);e.onclick=()=>{petH=(petH+d+ms)%ms;petbar()}};k('▲',-1,'Previous eudemon');uiEl('span','',h,petH+1);k('▼',1,'Next eudemon')}}
// Tarikh dan masa sebenar pada papan atas peta mini
function masa(){const d=new Date(),q=v=>String(v).padStart(2,'0'),s=d.getDate()+'-'+(d.getMonth()+1)+', '+q(d.getHours())+':'+q(d.getMinutes());if($('masa').textContent!==s)$('masa').textContent=s;const k=Math.floor(P.x)+'  '+Math.floor(P.y);if($('koord').textContent!==k)$('koord').textContent=k}
// ---------- Tombol gerak (skrin sentuh) ----------
// Sentuh dan seret di bahagian kiri skrin: tombol pudar muncul di bawah jari, dan hilang bila dilepaskan. Ketik tanpa seret masih dikira ketikan biasa pada dunia.
(()=>{const T=$('tombol'),R=46;let id=null,x0=0,y0=0,ev=null,ulang=0,ketik=0;
 const tamat=()=>{id=null;joy.on=joy.x=joy.y=0;T.className='';T.firstChild.style.transform=''};
 addEventListener('pointerdown',e=>{if(ulang||!playing||P.dead||e.pointerType!=='touch')return;
  if(id!==null){const b=e.target.closest?.('#slots button,#bar button');if(b){ketik=performance.now();e.preventDefault();b.click()}return}
  if(e.target.id!=='view'||jumpNext||e.clientX>innerWidth*.42||e.clientY<innerHeight*.32)return;e.stopPropagation();e.preventDefault();id=e.pointerId;ev=e;x0=Math.max(R+8,e.clientX);y0=Math.min(innerHeight-R-8,e.clientY);T.style.left=x0+'px';T.style.top=y0+'px';T.className='guna'},true);
 addEventListener('pointermove',e=>{if(e.pointerId!==id)return;e.stopPropagation();if(P.dead)return tamat();const dx=e.clientX-x0,dy=e.clientY-y0,l=Math.hypot(dx,dy);if(!joy.on){if(Math.hypot(e.clientX-ev.clientX,e.clientY-ev.clientY)<9)return;joy.on=1;shut();setAuto(0)}const k=Math.min(1,R/(l||1));T.firstChild.style.transform=`translate(${dx*k}px,${dy*k}px)`;joy.x=l<8?0:dx/l;joy.y=l<8?0:dy/l},true);
 for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId!==id)return;e.stopPropagation();const ketikan=!joy.on&&n==='pointerup',a=ev;tamat();if(ketikan){ulang=1;const o={pointerId:a.pointerId,pointerType:'touch',clientX:a.clientX,clientY:a.clientY,bubbles:true};$('view').dispatchEvent(new PointerEvent('pointerdown',o));$('view').dispatchEvent(new PointerEvent('pointerup',o));ulang=0}},true);
 // jari kedua: butang sudah ditekan di atas, jadi klik asli (kalau pelayar menghantarnya) diabaikan
 addEventListener('click',e=>{if(e.isTrusted&&performance.now()-ketik<500){e.stopPropagation();e.preventDefault()}},true);addEventListener('blur',tamat)})();
// Settings dan Mailbox: eo-tetap.js
// ---------- Versi: app hanya mengambil versi baru semasa dibuka, jadi beritahu pemain yang sedang main bila ada yang baru ----------
const VERSI={kini:0,baru:0,web:0,url:'https://astal90.github.io/semangat-rimba/version.json',tutup:0},versiTeks=v=>v?String(v).replace(/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/,'$1.$2.$3.$4$5'):'?';
const bacaVersi=u=>fetch(u,{cache:'no-store'}).then(r=>r.ok?r.json():0).then(j=>j&&j.v||0).catch(()=>0);
async function semakVersi(){VERSI.web=1;return;if(!VERSI.kini)VERSI.kini=await bacaVersi('version.json');const v=await bacaVersi(VERSI.url+'?t='+Date.now());VERSI.web=v;if(VERSI.kini&&v>VERSI.kini){VERSI.baru=v;versiUI()}}
function versiUI(){if($('versiBaru')||VERSI.tutup===VERSI.baru)return;const e=uiEl('div','',document.body);e.id='versiBaru';e.setAttribute('role','status');const web=/^https?:$/.test(location.protocol)&&location.hostname!=='appassets.androidplatform.net',exe=location.protocol==='app:';
 uiEl('span','',e,web?'A new version of the game is available.':'A new version of the game is available. Close and reopen the game to get it.');
 if(web||exe){const b=uiEl('button','',e,web?'Reload':'Close game');b.onclick=()=>{if(playing)save();web?location.reload():setTimeout(()=>window.close(),600)}}
 const x=uiEl('button','q',e,'Later');x.onclick=()=>{VERSI.tutup=VERSI.baru;e.remove()}}
// Binaan ujian: tiada semakan versi, supaya tak bercampur dengan versi awam
// ---------- Peta (dialog 325): Current dan World dalam bingkai bigmap, PathFinding dalam bingkai senarai. Susunan ikut screenshot klien ----------
const petaA=new Image;petaA.src='ui/a-saya.webp';
let petaMon=0,petaPos=null;
function petaUI(id,kini){const[A]=petaUI.F=asalUI(id,['peta']);
 [['kawasan','Current',37],['dunia','World',114]].forEach(([k,n,x])=>{const b=A.b('ptab'+(kini===k?' on':''),x,33,72,22,n,()=>panel(k));b.setAttribute('aria-pressed',kini===k)});
 const x=A.di(uiEl('button','ptx',A.d),523,10);x.title='Close';x.setAttribute('aria-label','Close');x.onclick=shut;return A}
// anak panah pemain menghala ke arah watak berjalan
function petaSaya(g,x,y,s){if(!petaA.complete)return;const w=rigs.get(P.ride?P.eq:P)?.yaw||0,[a,b]=iso(Math.sin(w),Math.cos(w)),[c,d]=iso(0,0);g.save();g.translate(x,y);g.rotate(Math.atan2(b-d,a-c)+Math.PI/2);g.drawImage(petaA,-s/2,-s/2,s,s);g.restore()}
const petaBerlian=(g,a,b,r,c)=>{g.beginPath();g.moveTo(a,b-r-1.5);g.lineTo(a+r+1.5,b);g.lineTo(a,b+r+1.5);g.lineTo(a-r-1.5,b);g.closePath();g.fillStyle='#07140a';g.fill();g.beginPath();g.moveTo(a,b-r);g.lineTo(a+r,b);g.lineTo(a,b+r);g.lineTo(a-r,b);g.closePath();g.fillStyle=c;g.fill()};
const PETA_NPC='#2bf04e',PETA_PINTU='#ffd21e',PETA_MON='#ff4a34';
// Peta kawasan semasa: NPC hijau, pintu kuning, anak panah pemain. Tekan untuk berjalan, tahan butang kanan (telefon: seret) untuk menggerakkan peta.
function kawasanUI(){const baru=open!=='kawasan',A=petaUI('kawasan','kawasan'),d=A.k(18,57,516,332,'pkw'),c=uiEl('canvas','',d),VW2=516,VH2=332,R=petaKotak(W),u=W.mi.width/240,f=Math.max(VW2/R[2],VH2/R[3])*1.7,g=c.getContext('2d');c.width=VW2*2;c.height=VH2*2;
 A.t(150,60,250,18,W.d.n,'tg pnm2');
 const kot=A.di(uiEl('button','pcek'+(petaMon?' on':''),A.d),372,30,24,24);kot.setAttribute('role','checkbox');kot.setAttribute('aria-checked',!!petaMon);kot.setAttribute('aria-label','Show Monsters Map');kot.onclick=()=>{petaMon=!petaMon;kot.classList.toggle('on',petaMon);kot.setAttribute('aria-checked',!!petaMon);lukis()};A.t(404,30,82,28,'Show Monsters Map','pk2');
 A.t(26,355,140,42,matchMedia('(pointer:coarse)').matches?'Drag the map with your finger. Tap a place to walk there.':'Click and hold the right mouse button to drag the mini-map.','pk2');
 const mi=(x,y)=>{const[a,b]=iso(x,y);return[((a+W.OX)*petaK()*u-R[0])*f,((12+b*petaK())*u-R[1])*f]},sel=(a,b)=>{const p=((a+petaPos[0])/f+R[0])/u/petaK()-W.OX,q=(((b+petaPos[1])/f+R[1])/u-12)/petaK(),m=p/(TW/2),n=q/(TH/2);return{x:(m+n)/2,y:(n-m)/2}},kepit=()=>{petaPos[0]=Math.max(0,Math.min(R[2]*f-VW2,petaPos[0]));petaPos[1]=Math.max(0,Math.min(R[3]*f-VH2,petaPos[1]))};
 if(baru||!petaPos){const q=mi(P.x,P.y);petaPos=[q[0]-VW2/2,q[1]-VH2/2]}kepit();
 const lukis=kawasanUI.lukis=()=>{if(!c.isConnected)return;g.setTransform(2,0,0,2,0,0);g.fillStyle='#000';g.fillRect(0,0,VW2,VH2);g.drawImage(W.mi,...R,-petaPos[0],-petaPos[1],R[2]*f,R[3]*f);const t=(x,y,w,r)=>{const q=mi(x,y);petaBerlian(g,q[0]-petaPos[0],q[1]-petaPos[1],r,w);return q};
  if(petaMon){g.font='11px Arial,sans-serif';g.textAlign='center';for(const q of W.d.mobs){const a=t(q[2],q[3],PETA_MON,2.6),s=q[5]||MOB[q[0]]?.[0];if(s&&q[6]!==0){g.fillStyle='#000';g.fillText(s,a[0]-petaPos[0]+1,a[1]-petaPos[1]-5);g.fillStyle='#fff';g.fillText(s,a[0]-petaPos[0],a[1]-petaPos[1]-6)}}}
  for(const q of W.d.npcs)t(q[2],q[3],PETA_NPC,2.6);for(const q of W.d.ports)t(q[0],q[1],PETA_PINTU,3.2);const a=mi(P.x,P.y);petaSaya(g,a[0]-petaPos[0],a[1]-petaPos[1],17)};lukis();
 const kd=uiEl('div','pkd',d);let tk=null;const tmp=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*VW2,(e.clientY-r.top)/r.height*VH2]};
 c.oncontextmenu=e=>e.preventDefault();c.onpointerdown=e=>{e.preventDefault();tk={a:tmp(e),p:[...petaPos],seret:e.button===2,sentuh:e.pointerType!=='mouse',kanan:e.button===2};try{c.setPointerCapture(e.pointerId)}catch(_){}};
 c.onpointermove=e=>{const q=tmp(e);if(tk){const dx=q[0]-tk.a[0],dy=q[1]-tk.a[1];if(tk.sentuh&&Math.hypot(dx,dy)>7)tk.seret=true;if(tk.seret){petaPos=[tk.p[0]-dx,tk.p[1]-dy];kepit();lukis()}}
  if(e.pointerType==='mouse'){const s=sel(...q);kd.hidden=0;kd.textContent='co-ordinates: '+Math.floor(s.x)+','+Math.floor(s.y);kd.style.left=Math.min(q[0]+12,VW2-150)+'px';kd.style.top=Math.max(2,q[1]-20)+'px'}};
 c.onpointerleave=()=>{kd.hidden=1};kd.hidden=1;c.onpointercancel=()=>{tk=null};
 c.onpointerup=e=>{const t=tk;tk=null;if(!t||t.kanan||t.seret&&t.sentuh)return;const s=sel(...tmp(e));if(s.x<1||s.y<1||s.x>=N-1||s.y>=N-1||P.dead)return;shut();pergi(s)}}
// Path finding: lajur di tepi kanan, di bawah peta mini dan kotak quest. Kumpulan ikut klien, hanya yang ada tempatnya dalam peta ini. Tekan kumpulan untuk membuka tempatnya.
const JALAN=[['Quests',a=>/^(ketua|ajar)$/.test(a.f)],['Stores',a=>/^(suri|besi)$/.test(a.f)],['HuntMonsters',a=>a.k==='raksasa'],['Eudemons',a=>/^(nenek|latih)$/.test(a.f)],['Warehouse',a=>/^(gudang|eud)$/.test(a.f)],['Skill Trainer',a=>a.f==='skill'],['City Teleporter',a=>a.f==='pintu'],['Portals',a=>a.k==='pintu'],['Other people',()=>1]];
let jalanK='';
function cariUI(){const p=$('panel'),sama=open==='cari'&&p.classList.contains('jln'),tt=sama?p.querySelector('.jls')?.scrollTop:0;if(!sama)jalanK='';open='cari';p.hidden=false;p.className='eos jln';p.textContent='';asalF=null;
 const u=uiEl('div','jlu',p),h=uiEl('div','jlk',u);uiEl('b','',h,'Path finding');const q=uiEl('button','jlq',h);q.title=q.ariaLabel='Help';const x=uiEl('button','jlx',h);x.title=x.ariaLabel='Close';x.onclick=shut;const nota=uiEl('p','jln-nota',u,'Choose a group, then a place. Your character walks there by itself.');nota.hidden=true;q.onclick=()=>{nota.hidden=!nota.hidden};
 const s=uiEl('div','jls',u),D=W.d,L=tempatPeta().map(a=>({...a,f:a.k==='npc'?D.npcs.find(n=>n[0]===a.npc)?.[6]?.[8]||a.npc:'',j:Math.hypot(a.x-P.x,a.y-P.y)})),siap=new Set;let anak=null;
 for(const[n,f]of JALAN){const I=L.filter(a=>!siap.has(a)&&f(a));if(!I.length)continue;I.forEach(a=>siap.add(a));const b=uiEl('button','jlb'+(jalanK===n?' on':''),s,n);b.setAttribute('aria-expanded',jalanK===n);b.onclick=()=>{jalanK=jalanK===n?'':n;cariUI()};if(jalanK===n)anak=[b,I]}
 // Tempat dalam kumpulan: panel kedua di sebelah kiri, sebaris dengan butangnya. Monster yang sama nama dan level ditulis sekali dan membawa ke tempat yang paling dekat.
 if(anak){const[b,I]=anak,d=uiEl('div','jla',p),e=uiEl('div','jls',d),nl=a=>a.n+(a.k!=='npc'&&(a.lv>1||a.k==='raksasa')?' Lvl '+a.lv:''),M=new Map;for(const a of I.sort((a,b)=>a.j-b.j)){const k=a.k==='raksasa'?nl(a):nl(a)+a.x+','+a.y;if(!M.has(k))M.set(k,a)}const A=[...M.values()].sort((a,b)=>(a.lv||0)-(b.lv||0));
  for(const a of A){const c=uiEl('button','jlb',e),k=A.filter(q=>nl(q)===nl(a)).length>1;uiEl('span','',c,a.n);const x=nl(a).slice(a.n.length)+(k?' ('+Math.floor(a.x)+','+Math.floor(a.y)+')':'');if(x)c.append(x);c.onclick=()=>{shut();pergi(a)}}
  letakJalan();s.scrollTop=tt||0;const t=p.getBoundingClientRect(),y=b.getBoundingClientRect().top-t.top-8,m=t.height-d.offsetHeight;d.style.top=Math.max(0,Math.min(y,m))+'px'}
 else{letakJalan();s.scrollTop=tt||0}}
// Bawah kotak quest; naik jika kotak itu dilipat
function letakJalan(){const p=$('panel');if(open!=='cari'||!p.classList.contains('jln'))return;let y=0;for(const id of['cari','quest','qtab']){const r=$(id)?.getBoundingClientRect();if(r?.width)y=Math.max(y,r.bottom)}p.style.setProperty('--jy',Math.round(y+4)+'px')}
addEventListener('resize',letakJalan);
// Kotak quest (PC): anak panah di sisinya melipat dan membukanya. Pilihan diingati pada peranti ini.
{const b=uiEl('button','',$('hud'));b.id='qtab';const set=v=>{document.body.classList.toggle('qlipat',v);b.title=b.ariaLabel=v?'Show quest':'Hide quest';b.setAttribute('aria-expanded',!v);letakJalan()};let v=false;try{v=localStorage.getItem('rimba-quest')==='0'}catch(e){}set(v);b.onclick=()=>{v=!v;try{localStorage.setItem('rimba-quest',v?'0':'1')}catch(e){}set(v)}}
// ---------- Peta Dunia: tekan nama kawasan untuk pergi. Di gerbang teleport terus sampai, di tempat lain watak berjalan ikut pintu. ----------
// Gambar dan namanya ialah peta dunia klien bahasa Inggeris (alat/peta_screenshot.py). [zon, nama, x%, y%, julat level, tulis] - tulis=1: nama itu tiada pada peta klien, jadi ditulis di tempat pilihan kita
const DUNIA=[['cronus','Cronus',25.3,32,'1-15'],['wetland01','Misty Marsh',19.4,41.5,'15-35'],['gob-decis','Gobi Desert',21.3,59.5,'35-55'],['fenland01','Dark Marsh',27,51.2,'55-73'],['island','Avita Island',33.7,43.6,'70-83'],['iceland','Icyland',27,19.5,'75-93'],['volcano','Volcano',39.8,37.5,'85-98'],['training','Lost Land',49.6,43.2,''],['market','Market',14,29,'',1],['treecity','Elven City',26,78.5,'',1]];
let duniaTp=0; // 1: dibuka oleh penjaga teleport, terus sampai seperti di gerbang
function duniaUI(){const tp=!!P.gerbang||!!duniaTp;duniaTp=0;const A=petaUI('dunia','dunia'),d=A.k(21,60,510,328,'pdn'),nota=A.t(26,364,500,20,'','tg pnt'),beritahu=s=>{nota.textContent=s;nota.hidden=!s};beritahu(tp?'Teleport gate: tap an area to go there at once.':'');
 for(const[id,n,a,b,lv,tulis]of DUNIA){const ada=!!Z[id],e=uiEl('button','pdk'+(tulis?' tls':''),d);e.style.left=a+'%';e.style.top=b+'%';if(tulis)uiEl('b','',e,n);else{e.title=n;e.setAttribute('aria-label',n+(lv?' Lv '+lv:''))}
  e.onclick=()=>{if(!ada)return beritahu(n+' is not open yet.');if(id===z)return beritahu('You are already in '+n+'.');if(P.dead)return;if(P.lv<Z[id].lv)return beritahu(n+' requires level '+Z[id].lv+'.');shut();if(tp){goal=null;P.ride=0;enter(id,...Z[id].mula)}else{setAuto(0);P.target=null;goal={z:id,x:Z[id].mula[0]+.5,y:Z[id].mula[1]+.5};travel()}}}petaUI.F.pulih()}
$('mini').onclick=()=>{if(playing)open==='kawasan'?shut():panel('kawasan')};$('mini').title='Open the Map';
// ---------- "Approaching the destination...": kelihatan selagi watak berjalan sendiri ke tempat yang dipilih ----------
let tujuP=null;{const a=travel;travel=function(){a();tujuP=P.path}}
function tujuHud(){const on=playing&&!P.dead&&!!P.path.length&&P.path===tujuP;let e=$('tuju');if(!on){if(e&&!e.hidden)e.hidden=true;return}if(!e){e=uiEl('div','',$('hud'),'Approaching the destination...');e.id='tuju';e.setAttribute('role','status')}e.hidden=false}
// ---------- Channeling: Town Portal dan pulang ke bandar. Saat ditetapkan dalam Game Balance (nilai kita). Bergerak membatalkannya. ----------
let KN=null;
function kanal(siap){if(KN||P.dead)return;const s=bal('tp.sec');if(!(s>0))return siap();goal=null;P.path=[];P.target=null;setAuto(0);shut();const e=uiEl('div','',$('hud'));e.id='kanal';e.setAttribute('role','progressbar');uiEl('i','',e);uiEl('b','',e,'Channeling..');KN={e,siap,t:performance.now(),s,z,x:P.x,y:P.y};if(EOEF.t.chuansong)(function ulang(k){if(KN!==k)return;efMain('chuansong',{ikut:P,hidup:()=>KN===k&&!P.dead});setTimeout(ulang,55e3,k)})(KN)}
function kanalTamat(){const k=KN;KN=null;k?.e.remove();return k}
function kanalHud(){if(!KN)return;const k=KN,q=(performance.now()-k.t)/1e3/k.s;if(P.dead||z!==k.z||Math.hypot(P.x-k.x,P.y-k.y)>.12||P.path.length||P.jmp){kanalTamat();if(!P.dead)toast('Channeling was interrupted.');return}k.e.firstChild.style.width=Math.min(1,q)*100+'%';if(q>=1){kanalTamat();k.siap()}}
const pulangTerus=home;home=function(){if(!P.dead)kanal(pulangTerus)};
// Ayat ketibaan yang berjalan di bawah kad pet. Hanya ayat Elven City yang kita ketahui; kawasan lain memaparkan namanya sahaja.
const TIBA={treecity:'Elven City: Green is her fate, and the sky, her backbone.'};
function tibaBaris(id){$('tiba')?.remove();const s=TIBA[id];if(!s)return;const e=uiEl('div','',$('hud'));e.id='tiba';uiEl('span','',e,s).onanimationend=()=>e.remove()}
{const a=enter;enter=function(id,...q){a(id,...q);if(playing){petaPos=null;if(TIBA[id]){$('toast').textContent='';tibaBaris(id)}else $('tiba')?.remove()}}}
// ---------- Peta mini bulat, berpusat pada pemain ----------
let petaZ=2.4;const petaK=()=>240/(N*TW),petaS=()=>petaZ*N/(N>400?80:46);
// Empat butang bingkai seperti klien: Settings, Mailbox, Zoom in/out (peta mini, tiga jarak bergilir) dan Map (M)
const PETA_ZUM=[2.4,4.2,1.3];$('zin').onclick=()=>{if(playing)/^(kawasan|dunia)$/.test(open||'')?shut():panel('kawasan')};$('zout').onclick=()=>{petaZ=PETA_ZUM[(PETA_ZUM.indexOf(petaZ)+1)%3];if(P)hud()};
function petaXY(x,y){const f=(x,y)=>{const[a,b]=iso(x,y);return[(a+W.OX)*petaK(),12+b*petaK()]},[a,b]=f(x,y),[c,d]=f(P.x,P.y);return[(a-c)*petaS()+120,(b-d)*petaS()+120]}
function petaTitik(x,y,c,r){const[a,b]=petaXY(x,y);if(Math.hypot(a-120,b-120)<124)petaBerlian($('mini').getContext('2d'),a,b,r,c)}
function peta(){const g=$('mini').getContext('2d'),[a,b]=iso(P.x,P.y);g.clearRect(0,0,240,240);const k=petaK(),s=petaS();g.drawImage(W.mi,120-(a+W.OX)*k*s,120-(12+b*k)*s,240*s,144*s);
 for(const q of W.d.npcs)petaTitik(q[2],q[3],PETA_NPC,6);for(const p of W.d.ports)petaTitik(p[0],p[1],PETA_PINTU,7);petaSaya(g,120,120,36);if(open==='kawasan'&&(peta.n=(peta.n||0)+1)%6===0)kawasanUI.lukis?.()}
// ---------- Kemas kini bingkai ----------
function hud(){bpKini();const s=stats(),w=(i,v)=>$(i).style.width=Math.max(0,Math.min(100,v*100))+'%',x=P.xp/need(P.lv);$('mname').textContent=CLS[P.cls].n;$('lvn').textContent=P.lv;w('hp',P.hp/s.hp);w('mp',P.mp/s.mp);w('xp',x);w('xp2',x);$('xm').style.setProperty('--xm',Math.min(100,P.xm||0)+'%');$('xp2t').textContent=(x*100).toFixed(1)+'%';$('xmt').textContent='XP '+Math.floor(P.xm||0)+'%';$('xpt').textContent='Exp:'+(x*100).toFixed(3)+'%';$('hpt').textContent=Math.ceil(P.hp)+' / '+Math.round(s.hp);$('mpt').textContent=Math.floor(P.mp)+' / '+Math.round(s.mp);
 BTN.forEach(petakHud);
 const m=P.target;petDetik();lukisKesan();petbar();masa();peta();tujuHud();kanalHud()}
// ---------- Tetingkap bergambar (beg dan kedai) ----------
const belum=()=>toast('This feature is not available yet');
// ph (telefon melintang): ukuran baharu W x H, kepingan gambar asal [sumber x,y,w,h, letak x,y,w,h] dan m, peta kedudukan asal kepada kedudukan baharu
function tetingkap(cls,img,W0,H0,ph){const p=$('panel'),A0=W0,B0=H0;p.hidden=false;p.className='win '+(FONL()?'fon ':'')+cls;p.textContent='';const d=uiEl('div','dlm',p),pc=v=>v*100+'%';
 if(ph){W0=ph.W;H0=ph.H;for(const[sx,sy,sw,sh,dx,dy,dw=sw,dh=sh]of ph.kep)uiEl('i','abp',d).style.cssText=`left:${pc(dx/W0)};top:${pc(dy/H0)};width:calc(${pc(dw/W0)} + .5px);height:calc(${pc(dh/H0)} + .5px);background-image:url(ui/${img}.webp);background-size:${pc(A0/sw)} ${pc(B0/sh)};background-position:${pc(A0>sw?sx/(A0-sw):0)} ${pc(B0>sh?sy/(B0-sh):0)}`;
  p.style.setProperty('--a',W0/H0);p.style.setProperty('--n',W0);p.style.setProperty('--c1',A0/W0+'cqw')}else{d.style.backgroundImage='url(ui/'+img+'.webp)';for(const k of['--a','--n','--c1'])p.style.removeProperty(k)}
 const di=(e,x,y,w,h)=>{if(ph?.m)[x,y]=ph.m(x,y);e.style.cssText+=`;left:${x/W0*100}%;top:${y/H0*100}%;width:${w/W0*100}%;height:${h/H0*100}%`;return e};
 return{d,di,btn:(x,y,w,h,label,f,c='')=>{const b=di(uiEl('button',c,d),x,y,w,h);b.title=label;b.setAttribute('aria-label',label);b.onclick=f;return b},teks:(x,y,w,h,s,c)=>di(uiEl('div',c,d,s),x,y,w,h)}}
// Kad butiran: ikon, nama, keterangan dan butang tindakan
function butir(ikon,nama,warna,baris,aksi){$('butir')?.remove();const t0=performance.now(),b=uiEl('div','',$('panel'));b.id='butir';b.setAttribute('role','dialog');const h=uiEl('div','hd',b),c=uiEl('canvas','',h);c.width=c.height=128;ikonKe(c,ikon);const q=uiEl('div','',h),n=uiEl('b','',q,nama);n.style.color=warna||'var(--gold)';for(const s of baris)if(s)uiEl('small','',q,s);
 const a=uiEl('div','act',b);for(const[s,f,off,lain]of aksi){const e=uiEl('button',lain?'q':'',a,s);e.disabled=!!off;e.onclick=()=>{if(performance.now()-t0>250)f()}}const x=uiEl('button','q',a,'Close');x.onclick=()=>b.remove()}
// Wardrobe: eo-almari.js. Mall dan kedai NPC: eo-win.js.
for(const n of['a-kompos','a-peta','a-saya','eo-pet-bg','eo-pet-kad','eo-pet-emas','eo-hatch-bg','eo-beg-bg','eo-skill-bg','eo-pk-bg','kotak','tab-merah'])new Image().src='ui/'+n+'.webp';
// ---------- Butang bar bawah bercahaya: semasa ditekan dan selagi tetingkapnya terbuka, seperti klien ----------
const BUTANG_BUKA={bQuest:['log'],bTeam:['team'],bTrade:['trade'],bMall:['mall'],bWear:['equip'],bBag:['bag'],bPet:['pet','hatch','knight','kompos'],bSkill:['skill'],bSosial:[],bDivin:[],bLain:['tetapan']};
{let o0;const kemas=()=>{if(open===o0)return;o0=open;for(const k in BUTANG_BUKA)$(k).classList.toggle('buka',BUTANG_BUKA[k].includes(open))};setInterval(kemas,120);
for(const[id]of BAR)$(id).addEventListener('pointerdown',()=>{const e=$(id);e.classList.add('tekan');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('tekan'),520)})}
