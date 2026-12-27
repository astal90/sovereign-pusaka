// Team dan Trade (V12, server V7.3). Server memegang keahlian, tawaran, kunci, pengesahan dan pertukaran (alat/sql/pasukan.sql); klien hanya menghantar permintaan dan memaparkan jawapannya.
// Dimuat selepas online.js. Isyarat 'tt' dalam saluran zon hanya menyuruh peranti lain membaca semula daripada server; kandungannya tidak pernah dipercayai.
// Peraturan ini milik game ini (Game Balance > Team & Trade). Gambar panji dan baris ahli daripada klien: data/interface/style01/newteam dan team.
const TT={team:null,jemput:[],d:null,did:null,ada:1,sibuk:0,t0:0,dt0:0,lain:new Set(),tolak:new Set(),ahliK:null};
const ttSedia=()=>CUS.on&&playing&&P&&ONL.aktif;
const ttIsyarat=(id,k)=>ONL.hantar?.('tt',{to:id,k});
const ttNama=id=>TT.team?.ahli.find(q=>q.id===id)?.nama||'';
window.ttAhli=id=>!!TT.team&&id!==CUS.id&&TT.team.ahli.some(q=>q.id===id);
window.ttTiba=p=>{if(!ttSedia()||p.to!==CUS.id)return;if(p.k==='team')ttBaca(1);else if(p.k==='dagang')dgBaca(1);else if(p.k==='bangkit')ttBangkit(p.i)};
const ttTiada=r=>{if(r.tiada){TT.ada=0;return 1}return 0};
const ttMinta=()=>{if(!CUS.on){toast('Sign in to an account to use this');return 0}if(!ONL.aktif){toast('This character is being played on another device');return 0}if(!TT.ada){toast('Team and Trade open after the next server update');return 0}return 1};
const ttB=(o,n)=>{const b=document.createElement('b');b.dataset.asli=1;b.textContent=n;o.append(b);return b}; // nama pemain tidak diterjemah
// ---------- Team ----------
function ttTerap(d){const lama=TT.team,k0=lama&&new Map(lama.ahli.map(q=>[q.id,q.nama]));TT.team=d.team;TT.beza=Date.parse(d.masa)-Date.now();TT.jemput=d.jemput.filter(j=>!TT.tolak.has(j.id));
 if(d.team){const k1=new Set(d.team.ahli.map(q=>q.id));if(k0){for(const q of d.team.ahli)if(!k0.has(q.id))toast(q.nama+' joined the team');for(const[id,n]of k0)if(!k1.has(id))toast(n+' left the team');if(lama.ketua!==d.team.ketua)toast(ttNama(d.team.ketua)+' is the team leader now')}else if(d.team.ahli.length>1&&TT.mula)toast('You joined the team')}else if(lama)toast('You are not in a team now');
 TT.mula=1;ttHud();ttTanya();if(open==='team')teamUI()}
async function ttBaca(paksa){if(!ttSedia()||!TT.ada||TT.sibuk&&!paksa)return;TT.sibuk=1;TT.t0=performance.now();const id=CUS.id;try{const r=await cuRpc('cu_pasukan',{p_watak:id,p_aksi:'baca',p_arg:{z,x:+P.x.toFixed(1),y:+P.y.toFixed(1),hp:P.dead?0:+Math.max(.001,Math.min(1,P.hp/stats().hp)).toFixed(3)}});if(id!==CUS.id)return;if(r.d)ttTerap(r.d);else ttTiada(r)}finally{TT.sibuk=0}}
async function ttBuat(aksi,arg={}){if(!ttMinta()||TT.buat)return 0;TT.buat=1;const dulu=TT.team?.ahli.map(q=>q.id)||[];try{const r=await cuRpc('cu_pasukan',{p_watak:CUS.id,p_aksi:aksi,p_arg:arg},2);if(ttTiada(r)){toast('Team and Trade open after the next server update');return 0}if(r.e){toast(r.e);ttBaca(1);return 0}ttTerap(r.d);for(const id of new Set([...dulu,...(r.d.team?.ahli.map(q=>q.id)||[]),arg.id]))if(id&&id!==CUS.id)ttIsyarat(id,'team');return 1}finally{TT.buat=0}}
const ttJemput=async(id,n)=>{if(await ttBuat('jemput',{id}))toast('Invitation sent to '+n)};
// Bingkai ahli di sebelah kiri, di bawah potret
function ttHud(){let b=$('tim');if(!b){b=uiEl('div','',$('hud'));b.id='tim'}const L=TT.team?.ahli.filter(q=>q.id!==CUS.id)||[],k=L.map(q=>q.id+q.nama+q.lv+(q.id===TT.team.ketua)).join();b.hidden=!L.length;
 if(b.dataset.k!==k){b.dataset.k=k;b.textContent='';for(const q of L){const e=uiEl('button','',b);e.setAttribute('aria-label',q.nama+' Lv'+q.lv);const n=ttB(e,(q.id===TT.team.ketua?'★ ':'')+q.nama);uiEl('small','',e,'Lv'+q.lv);const h=uiEl('div','th',e);uiEl('i','',h);uiEl('span','tz',e);e.onclick=()=>teamUI()}}
 L.forEach((q,i)=>{const e=b.children[i],w=ONL.rem?.get(q.id),h=w?w.dead?0:(w.h??100)/100:q.hp;e.querySelector('i').style.width=Math.round(h*100)+'%';e.classList.toggle('mati',h<=0);e.classList.toggle('luar',!q.ada);const s=!q.ada?'Offline':h<=0?'Fallen':q.z!==z&&Z[q.z]?Z[q.z].n:'',t=e.querySelector('.tz');if(t.textContent!==s)t.textContent=s})}
// Jemputan dan permintaan Trade: kad kecil di tengah atas. Satu pada satu masa.
function ttTanya(){let b=$('ttt');const d=TT.d,minta=d&&d.status==='jemput'&&d.saya==='b'&&!TT.tolak.has(d.id),j=TT.jemput[0],k=minta?'d'+d.id:j?'j'+j.id:'';if(!k){b?.remove();return}if(b?.dataset.k===k)return;b?.remove();b=uiEl('div','eos ew',document.body);b.id='ttt';b.dataset.k=k;b.setAttribute('role','alertdialog');beep(720,.16,'sine',.05,980);
 const n=minta?d.lain:j,t=uiEl('p','',b);ttB(t,n.nama);uiEl('span','',t,'Lv'+n.lv);uiEl('small','',b,minta?'wants to trade with you.':'invites you to a team of '+j.ahli+'.');const a=uiEl('div','eak',b);
 eoBt(a,'Accept',()=>{b.remove();if(minta)dgBuat('terima').then(v=>v&&tradeUI());else ttBuat('terima',{id:j.id}).then(v=>v&&teamUI())});eoBt(a,'Decline',()=>{b.remove();if(minta){TT.tolak.add(d.id);dgBuat('batal')}else{TT.tolak.add(j.id);TT.jemput=TT.jemput.filter(q=>q!==j);ttBuat('tolak',{id:j.id})}},0,'q')}
const ttDekat=()=>[...(ONL.rem?.values()||[])].filter(q=>q.n).sort((a,b)=>dist(a,P)-dist(b,P));
function teamUI(){if(!ttMinta())return;const T0=TT.team,{b,tatal}=eosWin('team','Team'),aku=T0?.ketua===CUS.id,p=uiEl('div','tpj',b);uiEl('b','',p,T0?T0.ahli.length+' / '+T0.had+' members':'You are not in a team');uiEl('small','',p,T0?'Members near each other share the EXP of every monster, with '+Math.round(T0.bonus*100)+'% more for each other member. Gold and items stay with whoever did the most damage.':'Invite a player near you, or make a team and wait for others.');
 if(T0){for(const q of T0.ahli){const r=uiEl('div','tah'+(q.ada||q.id===CUS.id?'':' luar'),b),c=uiEl('div','tn',r);const n=ttB(c,q.nama);uiEl('small','',c,EN.kelas[q.kelas]+' Lv'+q.lv);uiEl('span','tk',c,q.id===T0.ketua?'Leader':'');uiEl('span','tz',c,q.id===CUS.id?'You':!q.ada?'Offline':Z[q.z]?.n||'');
   if(aku&&q.id!==CUS.id){eoBt(r,'Make leader',()=>ttBuat('ketua',{id:q.id}));eoBt(r,'Remove',()=>ttBuat('buang',{id:q.id}),0,'q')}else if(q.id!==CUS.id&&ONL.rem.has(q.id))eoBt(r,'Trade',()=>dgMinta(q.id,q.nama))}
  const a=uiEl('div','eak',b);eoBt(a,'Leave team',()=>ttBuat('keluar'),0,'q')}
 else eoBt(uiEl('div','eak',b),'Make a team',()=>ttBuat('cipta'));
 if(!T0||aku&&T0.ahli.length<T0.had){uiEl('h4','',b,'Players nearby');const L=ttDekat().filter(q=>!ttAhli(q.rp)).slice(0,20);for(const q of L){const r=uiEl('div','tah',b),c=uiEl('div','tn',r),n=ttB(c,q.n);uiEl('small','',c,EN.kelas[q.c]+' Lv'+q.lv);eoBt(r,'Invite',()=>ttJemput(q.rp,q.n))}if(!L.length)uiEl('p','not',b,'No other player is in this area now.')}
 uiEl('p','not',b,'Team rules here were made for this game. The client files do not hold the original numbers.');tatal()}
// Menu kecil apabila pemain lain ditekan
window.pemainUI=q=>{$('pmn')?.remove();const b=uiEl('div','eos ew',document.body);b.id='pmn';const t=uiEl('p','',b),n=ttB(t,q.n);uiEl('small','',t,(CLS[q.c]?.n||'')+' Lv'+q.lv);const a=uiEl('div','eak',b),x=()=>b.remove();if(!ttAhli(q.rp))eoBt(a,'Invite to team',()=>{x();ttMinta()&&ttJemput(q.rp,q.n)});eoBt(a,'Trade',()=>{x();dgMinta(q.rp,q.n)});eoBt(a,'Close',x,0,'q');setTimeout(x,9e3)};
// Holy Recovery: hidupkan semula ahli Team yang tumbang. Penerima hanya menerimanya daripada ahli Team yang disahkan oleh server.
const ttIsyaratBangkit=id=>ONL.hantar?.('tt',{to:id,k:'bangkit',i:CUS.id});
const ttTumbang=r=>ttDekat().find(q=>q.dead&&ttAhli(q.rp)&&dist(q,P)<=r);
function ttBangkit(i){const q=ONL.rem.get(i);if(!P.dead||!ttAhli(i)||q?.c!=='thousandfaces'||dist(q,P)>14)return;P.dead=0;P.deadT=0;deadUI(0);P.hp=stats().hp*.5;P.mp=Math.max(P.mp,stats().mp*.5);burst(P.x,P.y,'#fff2b0',40);toast(q.n+' brought you back to life')}
// ---------- Trade ----------
function dgTerap(d){const lama=TT.d;if(!d.id){TT.d=null;if(lama&&open==='trade')shut();ttTanda();ttTanya();return}
 if(lama&&lama.id===d.id&&(lama.status==='siap'||lama.status==='batal'))return;TT.d=d;
 if(d.status==='siap'){cuTerap(d.watak);TT.did=null;TT.d=null;toast('Trade complete');if(!muted)beep(900,.18,'sine',.05,1400);if(open==='trade')shut();save()}
 else if(d.status==='batal'){TT.did=null;TT.d=null;if(!TT.tolak.has(d.id)&&(lama?.status!=='jemput'||d.saya==='a'))toast(d.sebab);if(open==='trade')shut()}
 else{TT.did=d.id;if(d.status==='buka'&&lama?.status==='jemput'&&d.saya==='a')tradeUI();else if(open==='trade'&&!$('eok'))tradeUI()}
 ttTanda();ttTanya()}
function ttTanda(){$('bTrade').classList.toggle('ada',TT.d?.status==='buka')}
async function dgBaca(paksa){if(!ttSedia()||!TT.ada||TT.dsibuk&&!paksa)return;TT.dsibuk=1;TT.dt0=performance.now();const id=CUS.id,n=TT.dn=(TT.dn||0)+1;try{const r=await cuRpc('cu_dagang',{p_watak:id,p_aksi:'baca',p_arg:TT.did?{dagang:TT.did}:{}});if(id!==CUS.id||n!==TT.dn)return;if(r.d)dgTerap(r.d);else ttTiada(r)}finally{TT.dsibuk=0}}
// Setiap tindakan membawa id Trade, dan nombor versi tawaran yang sedang dipaparkan. Server menolaknya jika tawaran sudah berubah.
async function dgBuat(aksi,arg={}){if(!ttMinta()||TT.dbuat)return 0;TT.dbuat=1;const lain=TT.d?.lain.id||arg.id;TT.dn=(TT.dn||0)+1;try{if(aksi==='sah')await cuBaris(cuHantarBunuh);const r=await cuRpc('cu_dagang',{p_watak:CUS.id,p_aksi:aksi,p_arg:{...(TT.did?{dagang:TT.did}:{}),...arg}},2);if(ttTiada(r)){toast('Team and Trade open after the next server update');return 0}if(r.e){toast(r.e);TT.dbuat=0;dgBaca(1);return 0}ttIsyarat(lain,'dagang');dgTerap(r.d);return 1}finally{TT.dbuat=0}}
async function dgMinta(id,n){if(!ttMinta())return;if(TT.d?.status==='buka')return tradeUI();if(await dgBuat('minta',{id}))toast('Trade request sent to '+n)}
const dgKini=()=>({alat:TT.d.tawar.alat.map(i=>i.k),barang:{...TT.d.tawar.barang},emas:+TT.d.tawar.emas});
const dgTawar=f=>{const t=dgKini();f(t);dgBuat('tawar',t)};
function dgBil(id,maks,n0,f){let n=n0;eoKad(eoIkon(id),EOI[id][0],'',['You have '+enNo(maks)],[['Offer',()=>{$('eok')?.remove();n>=0&&n<=maks?f(n):toast('Invalid quantity')}]],d=>{const i=uiEl('input','ein',d);i.type='number';i.min=0;i.max=maks;i.value=n0;i.setAttribute('aria-label','Quantity');i.oninput=()=>{n=i.value===''?-1:Math.floor(+i.value)};eoInput(i,()=>i.blur())})}
function dgPetak(o,t,saya){const g=uiEl('div','egd',o);for(const i of t.alat)petakEO(g,i,eoNama(i),()=>eoKad(eoIkon(i.id),eoNama(i),EOQC[eoQ(i)],[eoAsal(i),...eoBaris(i)],saya?[['Take back',()=>{$('eok')?.remove();dgTawar(v=>{v.alat=v.alat.filter(k=>k!==i.k)})}]]:[]));
 for(const id in t.barang){const q=uiEl('button','epk',g);q.title=q.ariaLabel=EOI[id][0]+' x'+t.barang[id];eoCv(eoIkon(id),q);uiEl('span','n',q,t.barang[id]);q.onclick=()=>saya?dgBil(id,eo().it[id]||0,t.barang[id],n=>dgTawar(v=>{if(n)v.barang[id]=n;else delete v.barang[id]})):eoKad(eoIkon(id),EOI[id][0],'',[EOI[id][6],'Quantity: '+t.barang[id]],[])}
 for(let k=t.alat.length+Object.keys(t.barang).length;k<bal('trade.slots');k++)uiEl('div','epk ksg',g)}
function tradeUI(){if(!ttMinta())return;const d=TT.d;if(!d||d.status!=='buka'){const{b,tatal}=eosWin('trade','Trade');if(d?.status==='jemput'&&d.saya==='a'){const p=uiEl('p','not',b);p.textContent=BHS.t('Waiting for')+' '+d.lain.nama+'...';eoBt(uiEl('div','eak',b),'Cancel request',()=>dgBuat('batal'),0,'q')}
  uiEl('h4','',b,'Players nearby');const L=ttDekat().slice(0,20);for(const q of L){const r=uiEl('div','tah',b),c=uiEl('div','tn',r),n=ttB(c,q.n);uiEl('small','',c,EN.kelas[q.c]+' Lv'+q.lv);eoBt(r,'Trade',()=>dgMinta(q.rp,q.n),d?.status==='jemput')}if(!L.length)uiEl('p','not',b,'No other player is in this area now.');uiEl('p','not',b,'EP, eudemons, worn gear and basic starter gear cannot be traded.');tatal();return}
 const{b,tatal}=eosWin('trade','Trade'),e=eo(),w=uiEl('div','tdg',b),sisi=(nama,t,kunci,sah,saya)=>{const s=uiEl('div','tds'+(kunci?' kunci':''),w),h=uiEl('div','tdh',s),n=ttB(h,nama);uiEl('span','',h,sah?'Confirmed':kunci?'Locked':'Choosing');dgPetak(s,t,saya&&!kunci);const g=uiEl('div','tde',s);uiEl('span','',g,'Gold');if(saya&&!kunci){const i=uiEl('input','ein',g);i.type='number';i.min=0;i.max=e.gold||P.gold;i.value=t.emas;i.setAttribute('aria-label','Gold');const f=()=>{const v=Math.floor(+i.value||0);if(v===+t.emas)return;if(v<0||v>CUS.w.e.gold){toast('Not enough gold');i.value=t.emas;return}dgTawar(q=>{q.emas=v})};i.onchange=f;eoInput(i,()=>i.blur())}else uiEl('b','',g,enNo(+t.emas))};
 sisi(P.n&&typeof P.n==='string'?P.n:ONL.w.nama,d.tawar,d.kunci,d.sah,1);sisi(d.lain.nama+' Lv'+d.lain.lv,d.tawarLain,d.kunciLain,d.sahLain,0);
 const a=uiEl('div','eak',b);if(!d.kunci)eoBt(a,'Lock my offer',()=>dgBuat('kunci',{versi:d.versi}));else{eoBt(a,'Unlock',()=>dgBuat('kunci',{versi:d.versi,buka:true}),0,'q');eoBt(a,d.sah?'Waiting for the other player':'Confirm trade',()=>dgBuat('sah',{versi:d.versi}),d.sah||!d.kunciLain)}eoBt(a,'Cancel trade',()=>dgBuat('batal'),0,'q');
 uiEl('p','not',b,!d.kunci?'Tap your items below to offer them, then lock. Nothing moves until both of you lock and confirm.':!d.kunciLain?'Your offer is locked. Wait for the other player to lock.':'Both offers are locked. Check both sides, then confirm.');
 if(!d.kunci){uiEl('h4','',b,'Your bag');const g=uiEl('div','egd',b),ada=new Set(d.tawar.alat.map(i=>i.k)),penuh=()=>d.tawar.alat.length+Object.keys(d.tawar.barang).length>=bal('trade.slots')&&(toast('Too many items in one trade'),1);let n=0;
  for(const i of e.bag)if(!ada.has(i.k)&&!eoAsasi(i)){n++;petakEO(g,i,eoNama(i),()=>penuh()||dgTawar(t=>{t.alat.push(i.k)}))}for(const id in e.it)if(EOI[id]&&!d.tawar.barang[id]){n++;const q=uiEl('button','epk',g);q.title=q.ariaLabel=EOI[id][0]+' x'+e.it[id];eoCv(eoIkon(id),q);uiEl('span','n',q,e.it[id]);q.onclick=()=>penuh()||(e.it[id]===1?dgTawar(t=>{t.barang[id]=1}):dgBil(id,e.it[id],1,v=>v&&dgTawar(t=>{t.barang[id]=v})))}if(!n)uiEl('p','',g,'Nothing in your bag can be traded.')}
 tatal()}
// ---------- Sambungan ----------
$('bTeam').onclick=()=>open==='team'?shut():teamUI();$('bTrade').onclick=()=>open==='trade'?shut():tradeUI();
setInterval(()=>{if(!ttSedia()||!TT.ada){if(TT.siapa&&!CUS.on)TT.siapa=null;return}if(TT.siapa!==CUS.id){Object.assign(TT,{siapa:CUS.id,team:null,jemput:[],d:null,did:null,mula:0});TT.t0=TT.dt0=-1e9}const t=performance.now(),q=TT.jemput[0];
 if(q&&Date.parse(q.tamat)<Date.now()+(TT.beza||0)){TT.jemput.shift();ttTanya()}
 if(t-TT.t0>(TT.team?6e3:2e4))ttBaca();if(t-TT.dt0>(TT.d?2500:2e4))dgBaca();if(TT.team)ttHud()},500);
