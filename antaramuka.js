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
const BAR=[['bBp','','BP',0,38,159,56],['bQuest','quest','Quest',-273,58,48,46,1],['bTeam','team','Team',-215,58,48,46,1],['bTrade','trade','Trade',-157,58,48,46,1],['bMall','mall','',-97,53,63,63],['bVip','vip','VIP',105,66,51,51],
 ['bWear','karakter','Wardrobe',171,58,48,46,1],['bBag','beg','Bag',232,58,48,46,1],['bPet','pet','Eudemon',293,58,48,46,1],['bSkill','skill','Skill',353,58,48,46,1],['bLain','lain','Others',414,58,48,46,1],['bPolish','polish','Polish',0,60,46,46]];
// Telefon: butang serang besar di sudut, skill F1-F4 pada lengkung dalam, yang lain pada lengkung luar. [jarak dari kanan, jarak dari bawah, saiz]
const BUSUR=(()=>{const A=58,o=[],t=(r,a,s)=>[A+r*Math.cos(a*Math.PI/180),A+r*Math.sin(a*Math.PI/180),s];for(let i=0;i<4;i++)o[i]=t(92,-4+i*31.3,46);[9,6,4,8,5].forEach((b,i)=>o[b]=t(144,8+i*20.5,38));o[7]=[A,A,80];return o})();
// Petak kekunci: j 12-19 baris bawah, 20-27 baris atas
function letak(e,j){e.style.setProperty('--kx',(j-12)%8-3.5);e.style.setProperty('--ky',j>19?1:0);e.classList.add('sg');e.style.order=j}
// Petak: baris atas F1-F4, F, R, T, X; baris bawah Q, E. Bulatan ialah butang menu.
const TEMPAT=[20,21,22,23,12,13,25,24,26,27];
$('bChat').onclick=()=>toast('Sign in to an account to use chat');window.tukarWatak=()=>{save();location.reload()};$('bAkaun').onclick=()=>open==='tetapan'?shut():panel('tetapan');
for(const[id,g,l,x,y,w,h,rim]of BAR){const e=$(id);if(g)uiEl('i','g',e).style.backgroundImage=`url(ui/bar-${g}.webp)`;if(l)uiEl('span','l',e,l);if(rim)e.classList.add('rim');[['--mx',x],['--my',y],['--mw',w],['--mh',h]].forEach(([k,v])=>e.style.setProperty(k,v))}
// Butang tindakan pantas: petak ketiga hingga kelima di PC, lengkung luar di telefon. Yang lain dalam menu Others.
const PANTAS=[['bAuto','auto','Auto',14,'Z'],['bJump','lompat','Jump',15,'Spc'],['bHome','pulang','Home',16,'H']].map(([id,k,l,j,q],i)=>{const e=$(id),c=uiEl('canvas','',e),a=(20+i*13)*Math.PI/180;c.width=c.height=112;salin(c,lukis(k));uiEl('span','l',e,l);uiEl('span','k',e,q);letak(e,j);e.style.setProperty('--r',58+188*Math.cos(a)+'px');e.style.setProperty('--b',58+188*Math.sin(a)+'px');e.style.setProperty('--s','36px');return e});
for(const[id,k,l]of[['bMount','naik','Mount'],['bChat','sembang','Chat'],['bSnd','bunyi','Sound'],['bGfx','grafik','Graphics'],['bAkaun','tetapan','Settings']]){const e=$(id),c=uiEl('canvas','',e);c.width=c.height=112;salin(c,lukis(k));uiEl('span','l',e,e.dataset.l||l)}
$('bLain').onclick=()=>{$('lain').hidden=!$('lain').hidden};addEventListener('pointerdown',e=>{if(!e.target.closest?.('#lain,#bLain'))$('lain').hidden=true},true);for(const id of['bMount','bChat','bAkaun'])$(id).addEventListener('click',()=>{$('lain').hidden=true});
$('bQuest').onclick=()=>open==='log'?shut():questUI();$('bMall').onclick=()=>open==='mall'?shut():mallUI();$('bBp').onclick=()=>open==='equip'?shut():equipUI();for(const id of['bTeam','bTrade','bVip','bPolish'])$(id).onclick=()=>belum();
$('bWear').onclick=()=>open==='almari'?shut():panel('baju');$('bMount').onclick=()=>panel('naik');
$('bSnd').onclick=()=>{muted=!muted;const e=$('bSnd');salin(e.children[0],lukis(muted?'senyap':'bunyi'));e.children[1].textContent=muted?'Muted':'Sound'};
function skillbar(){const b=$('slots');b.replaceChildren(...PANTAS);BTN.length=0;const names=[...[0,1,2,3].map(i=>slotSk(i)?.[0]||'Empty skill slot'),'Potion','Summon or rest eudemons','Merge','Attack','Ride','Switch weapon'],key=['F1','F2','F3','F4','Q','E','R','F','T','X'],f=[0,1,2,3].map(i=>()=>{if(choose(i))skill(slotKini()[i])}).concat(potion,panggilPet,merge,strike,ride,swap);
 names.forEach((n,i)=>{const e=uiEl('button','',b);e.title=n+' ('+key[i]+')';e.setAttribute('aria-label',n);const c=uiEl('canvas','',e);c.width=c.height=112;const w=uiEl('span','cdw',e),cd=uiEl('span','cd',w);uiEl('span','k',e,key[i]);const t=uiEl('span','n',e);e.onclick=()=>{f[i]();e.blur()};letak(e,TEMPAT[i]);BUSUR[i].forEach((v,n)=>e.style.setProperty(['--r','--b','--s'][n],v.toFixed(1)+'px'));icon(c.getContext('2d'),i);BTN.push({e,cd,t,f:f[i]})});choose(slotSk(sel)?sel:0,1)}
// ---------- Kotak kesan di bawah bingkai: satu kotak bagi setiap kesan yang sedang ada ----------
function kesan(){const r=[];
 if(P.merge)r.push(['gabung','i6','','Merged with '+namaPet(P.merge.d)+', lasts until you separate']);
 return r}
function lukisKesan(){const b=$('status'),r=kesan(),k=r.map(v=>v[0]+v[1]).join();if(b.dataset.k!==k){b.dataset.k=k;b.textContent='';for(const v of r){const e=uiEl('button','',b);e.title=v[3];e.setAttribute('aria-label',v[3]);const c=uiEl('canvas','',e);c.width=c.height=96;ikonKe(c,v[1]);uiEl('span','',e);e.onclick=()=>toast(v[3])}}r.forEach((v,i)=>{const s=b.children[i].lastChild;if(s.textContent!==v[2])s.textContent=v[2]})}
// ---------- Pet di atas skrin: Panggil, Simpan dan Gabung ----------
let petH=0;
function petbar(){const b=$('pets'),kad=innerWidth>760&&innerHeight>520?160:113,atas=innerWidth>760,had=atas?$('map').offsetLeft-$('me').offsetWidth-34:innerWidth-$('quest').offsetWidth-6,muat=Math.max(1,Math.min(5,Math.floor(had/kad))),ms=Math.max(1,Math.ceil(P.pets.length/muat));petH=Math.min(petH,ms-1);
 const isi=P.pets.slice(petH*muat,petH*muat+muat),kunci=[petH,muat,...isi.map(q=>[q.id,q.n,q.lv,q.s,stage(q),Math.round(q.xp/need(q.lv)*143),P.on.includes(q.id),P.merge?.d===q])].join();if(b.dataset.k===kunci)return;b.dataset.k=kunci;b.textContent='';
 for(const q of isi){const on=P.on.includes(q.id),gb=P.merge?.d===q,n=namaPet(q),e=uiEl('div','pt'+(on?' on':'')+(gb?' gb':''),b),f=uiEl('button','pg',e);f.title='Manage '+n;f.setAttribute('aria-label','Manage '+n);f.onclick=()=>panel('pet');const c=uiEl('canvas','',f);c.width=c.height=112;ikonKe(c,'p:'+q.k+':'+stage(q));uiEl('span','lp',e,q.lv);
  const t=uiEl('div','nm',e);uiEl('b','',t,n+tandaBintang(q)).style.color=UNSUR[q.u].c;const x=uiEl('i','',uiEl('div','xp',t));x.style.width=Math.min(100,q.xp/need(q.lv)*143)+'%';t.title='Eudemon EXP';
  const a=uiEl('div','ak',e),bt=(s,f,c)=>{const k=uiEl('button',c,a,s);k.title=s+' '+n;k.onclick=()=>{f();k.blur()}};bt(on?'Rest':'Summon',()=>summon(q),on?'sp':'');if(on)bt(gb?'Split':'Merge',()=>merge(q),'gbg')}
 if(ms>1){const h=uiEl('div','hl',b),k=(s,d,l)=>{const e=uiEl('button','',h,s);e.setAttribute('aria-label',l);e.onclick=()=>{petH=(petH+d+ms)%ms;petbar()}};k('▲',-1,'Previous eudemon');uiEl('span','',h,petH+1);k('▼',1,'Next eudemon')}}
// Tarikh dan masa sebenar pada papan atas peta mini
function masa(){const d=new Date(),q=v=>String(v).padStart(2,'0'),s=d.getDate()+'-'+(d.getMonth()+1)+', '+q(d.getHours())+':'+q(d.getMinutes());if($('masa').textContent!==s)$('masa').textContent=s}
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
// ---------- Tetapan ----------
function tetapanUI(){open='tetapan';const p=$('panel');p.className='';p.hidden=false;p.textContent='';const h=uiEl('header','',p);uiEl('h2','',h,'Settings');const x=uiEl('button','q',h,'Close');x.onclick=shut;
 const baris=(n,k,t,f)=>{const r=uiEl('div','row',p),d=uiEl('div','',r);uiEl('b','',d,n);uiEl('small','',d,k);const b=uiEl('button','',r,t);b.onclick=f};
 baris('Sound','Sound effects in the game',muted?'Off':'On',()=>{$('bSnd').click();tetapanUI()});
 baris('Graphics quality','Choose Low if the game feels slow',$('bGfx').dataset.l==='Graphics'?'Auto':$('bGfx').dataset.l||'Auto',()=>{$('bGfx').click();tetapanUI()});
 baris('Mantle','Show the mantle on every character on this screen',EO_MANTEL?'On':'Off',()=>{setMantel(!EO_MANTEL);tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Auto pickup','Pick up gold and items that drop around you',P.kutip?'On':'Off',()=>{P.kutip=P.kutip?0:1;save();tetapanUI()});
 baris('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()});
 baris('Battery saver','On: 30 frames per second, cooler phone. Off: smoother but warmer',JIMAT?'On':'Off',()=>{setJimat(!JIMAT);tetapanUI()});
 baris('Account','Save the game, then return to character selection','Change character',()=>tukarWatak());
 const v=uiEl('small','versi',p,'Sovereign: Pusaka, version 0.13.1');semakVersi().then(()=>{if(0)v.textContent='Version '+versiTeks(VERSI.kini)+(VERSI.baru?' (new version available: '+versiTeks(VERSI.baru)+')':VERSI.web?' (latest)':' (could not check for a new version)')})}
// ---------- Versi: app hanya mengambil versi baru semasa dibuka, jadi beritahu pemain yang sedang main bila ada yang baru ----------
const VERSI={kini:0,baru:0,web:0,url:'https://astal90.github.io/semangat-rimba/version.json',tutup:0},versiTeks=v=>v?String(v).replace(/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/,'$1.$2.$3.$4$5'):'?';
const bacaVersi=u=>fetch(u,{cache:'no-store'}).then(r=>r.ok?r.json():0).then(j=>j&&j.v||0).catch(()=>0);
async function semakVersi(){VERSI.web=1;return;if(!VERSI.kini)VERSI.kini=await bacaVersi('version.json');const v=await bacaVersi(VERSI.url+'?t='+Date.now());VERSI.web=v;if(VERSI.kini&&v>VERSI.kini){VERSI.baru=v;versiUI()}}
function versiUI(){if($('versiBaru')||VERSI.tutup===VERSI.baru)return;const e=uiEl('div','',document.body);e.id='versiBaru';e.setAttribute('role','status');const web=/^https?:$/.test(location.protocol)&&location.hostname!=='appassets.androidplatform.net',exe=location.protocol==='app:';
 uiEl('span','',e,web?'A new version of the game is available.':'A new version of the game is available. Close and reopen the game to get it.');
 if(web||exe){const b=uiEl('button','',e,web?'Reload':'Close game');b.onclick=()=>{if(playing)save();web?location.reload():setTimeout(()=>window.close(),600)}}
 const x=uiEl('button','q',e,'Later');x.onclick=()=>{VERSI.tutup=VERSI.baru;e.remove()}}
// Binaan ujian: tiada semakan versi, supaya tak bercampur dengan versi awam
// ---------- Cari jalan: senarai tempat dalam peta semasa ----------
function cariUI(){open='cari';const p=$('panel');p.className='cari';p.hidden=false;p.textContent='';const h=uiEl('header','',p);uiEl('h2','',h,'Find path');const x=uiEl('button','q',h,'Close');x.onclick=shut;uiEl('small','map',p,W.d.n);uiEl('button','dn',p,'World Map').onclick=()=>panel('dunia');
 const L=tempatPeta();for(const[k,t]of[['npc','People'],['raksasa','Monster areas'],['pintu','Gates to other maps']]){const q=L.filter(a=>a.k===k);if(!q.length)continue;uiEl('h3','',p,t);const g=uiEl('div','snr',p);for(const a of q){const b=uiEl('button','q '+k,g);uiEl('span','',b,a.n);if(a.lv>1||k==='raksasa')uiEl('small','',b,'Lv'+a.lv);b.onclick=()=>{shut();pergi(a);toast('Walking to '+a.n)}}}}
// ---------- Peta Dunia: tekan nama kawasan untuk pergi. Di gerbang teleport terus sampai, di tempat lain watak berjalan ikut pintu. ----------
// [zon, nama, x, y] pada gambar map/dunia.webp (1448x1086); zon kosong = belum dibuka
const DUNIA=[['cronus','Cronus',415,590],['kota','Pusaka City',415,660],['rimba','Misty Jungle',328,283],['gurun','Ember Desert',1190,700],['paya','Dark Swamp',658,728],['ais','Ice Land',1168,215],['api','Volcano',1320,395],['','Breeze Island',912,912],['','Heart Lake',938,390],['','Lost Land',1155,547],['','Cloud Palace',745,228],['market','Market',738,528]];
function duniaUI(){const p=$('panel'),tp=!!P.gerbang;open='dunia';p.hidden=false;p.className='dunia';p.textContent='';const d=uiEl('div','pt',p),nota=uiEl('div','nota',p,tp?'Teleport gate: tap an area to go there at once.':'Tap an area to walk there.'),x=uiEl('button','q x',p,'Close');x.onclick=shut;
 for(const[id,n,a,b]of DUNIA){const e=uiEl('button',id===z?'sini':'',d);e.style.left=a/14.48+'%';e.style.top=b/10.86+'%';e.setAttribute('aria-label',n);if(id===z)uiEl('span','',e,'You are here');else if(id&&P.lv<Z[id].lv)uiEl('span','kunci',e,'Lv'+Z[id].lv);
  e.onclick=()=>{if(!id){nota.textContent=n+' is not open yet.';return}if(id===z){nota.textContent='You are already in '+n+'.';return}if(P.dead)return;if(P.lv<Z[id].lv){nota.textContent=n+' requires level '+Z[id].lv+'.';return}shut();if(tp){goal=null;P.ride=0;enter(id,...Z[id].mula)}else{setAuto(0);P.target=null;goal={z:id,x:Z[id].mula[0]+.5,y:Z[id].mula[1]+.5};travel();if(goal)toast('Walking to '+n)}}}}
$('mini').onclick=()=>{if(playing)open==='dunia'?shut():panel('dunia')};$('mini').title='Open the World Map';
// ---------- Peta mini bulat, berpusat pada pemain ----------
let petaZ=2.4;const petaK=()=>240/(N*TW),petaS=()=>petaZ*N/(N>400?80:46);
$('zin').onclick=()=>{petaZ=Math.min(5,petaZ*1.35);if(P)hud()};$('zout').onclick=()=>{petaZ=Math.max(1.1,petaZ/1.35);if(P)hud()};
function petaXY(x,y){const f=(x,y)=>{const[a,b]=iso(x,y);return[(a+W.OX)*petaK(),12+b*petaK()]},[a,b]=f(x,y),[c,d]=f(P.x,P.y);return[(a-c)*petaS()+120,(b-d)*petaS()+120]}
function petaTitik(x,y,c,r){const[a,b]=petaXY(x,y);if(Math.hypot(a-120,b-120)<124)E($('mini').getContext('2d'),a,b,r,r,c)}
function peta(){const g=$('mini').getContext('2d'),[a,b]=iso(P.x,P.y);g.clearRect(0,0,240,240);const k=petaK(),s=petaS();g.drawImage(W.mi,120-(a+W.OX)*k*s,120-(12+b*k)*s,240*s,144*s);
 for(const p of W.d.ports)petaTitik(p[0],p[1],'#7af0dc',8);for(const q of W.d.npcs)petaTitik(q[2],q[3],'#ffd45e',6.5);for(const q of mobs)petaTitik(q.x,q.y,'#ff6a5a',q.k==='raja'?10:5);petaTitik(P.x,P.y,'#1a1018',9);petaTitik(P.x,P.y,'#fff',6.5)}
// ---------- Kemas kini bingkai ----------
function hud(){bpKini();const s=stats(),w=(i,v)=>$(i).style.width=Math.max(0,Math.min(100,v*100))+'%',x=P.xp/need(P.lv);$('mname').textContent=CLS[P.cls].n;$('lvn').textContent=P.lv;w('hp',P.hp/s.hp);w('mp',P.mp/s.mp);w('xp',x);$('xpt').textContent='EXP '+(x*100).toFixed(1)+'%';$('hpt').textContent=Math.ceil(P.hp)+' / '+Math.round(s.hp);$('mpt').textContent=Math.floor(P.mp)+' / '+Math.round(s.mp);
 BTN.forEach(({e,cd,t},i)=>{let q=0,n='';if(i<4){const j=slotKini()[i],k=j<0?null:CLS[P.cls].sk[j],o=k&&k[5];e.classList.toggle('kosong',!k);if(k){q=o.xp?1-(P.xm||0)/100:P.cds[j]/Math.max(.1,skCd(k));n=o.xp?(P.xm>=100?'XP':Math.floor(P.xm||0)+'%'):P.cds[j]>0?Math.ceil(P.cds[j]):'★'+P.sk[j].lv;e.classList.toggle('xps',!!o.xp&&P.xm>=100)}}else if(i===4){q=P.pcd/4;n=cuUbat()}else if(i===5){n=P.on.length+'/'+hadPet();e.classList.toggle('sel',P.on.length>0)}else if(i===8)e.classList.toggle('sel',!!P.ride);else if(i===6){q=P.mcd/3;n='';e.classList.toggle('sel',!!P.merge)}cd.style.height=q*100+'%';t.textContent=n});
 const m=P.target;$('foe').textContent=m?m.n+' '+Math.max(0,m.hp)+' / '+m.max:'';petDetik();lukisKesan();petbar();masa();peta()}
// ---------- Tetingkap bergambar (beg dan kedai) ----------
const belum=()=>toast('This feature is not available yet');
function tetingkap(cls,img,W0,H0){const p=$('panel');p.hidden=false;p.className='win '+cls;p.textContent='';const d=uiEl('div','dlm',p);d.style.backgroundImage='url(ui/'+img+'.webp)';
 const di=(e,x,y,w,h)=>{e.style.cssText+=`;left:${x/W0*100}%;top:${y/H0*100}%;width:${w/W0*100}%;height:${h/H0*100}%`;return e};
 return{d,di,btn:(x,y,w,h,label,f,c='')=>{const b=di(uiEl('button',c,d),x,y,w,h);b.title=label;b.setAttribute('aria-label',label);b.onclick=f;return b},teks:(x,y,w,h,s,c)=>di(uiEl('div',c,d,s),x,y,w,h)}}
// Kad butiran: ikon, nama, keterangan dan butang tindakan
function butir(ikon,nama,warna,baris,aksi){$('butir')?.remove();const t0=performance.now(),b=uiEl('div','',$('panel').firstChild);b.id='butir';b.setAttribute('role','dialog');const h=uiEl('div','hd',b),c=uiEl('canvas','',h);c.width=c.height=128;ikonKe(c,ikon);const q=uiEl('div','',h),n=uiEl('b','',q,nama);n.style.color=warna||'var(--gold)';for(const s of baris)if(s)uiEl('small','',q,s);
 const a=uiEl('div','act',b);for(const[s,f,off,lain]of aksi){const e=uiEl('button',lain?'q':'',a,s);e.disabled=!!off;e.onclick=()=>{if(performance.now()-t0>250)f()}}const x=uiEl('button','q',a,'Close');x.onclick=()=>b.remove()}
// Wardrobe: eo-almari.js. Mall dan kedai NPC: eo-win.js.
for(const n of['kompos','eo-pet-bg','eo-pet-kad','eo-pet-emas','eo-hatch-bg','eo-beg-bg','eo-skill-bg','eo-pk-bg','kotak','tab-merah'])new Image().src='ui/'+n+'.webp';
