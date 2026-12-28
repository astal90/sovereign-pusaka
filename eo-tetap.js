// Settings (gear) dan Mailbox (sampul surat) di sisi peta mini, bingkai dan tab ikut screenshot klien. Dimuat sebelum eo-win.js.
// Hanya kawalan yang benar-benar berfungsi ditunjukkan. Resolution dan Login Security klien tidak dibuat: game mengikut saiz skrin, dan tiada log masuk kedua.
let tetapT='grafik';
const SAL_SEMBANG=[['pub','Pub','Players on this map'],['siar','World','Messages to every player'],['sis','Sys','System messages']];
const salTutup=()=>{try{return JSON.parse(localStorage.getItem('rimba-saluran')||'[]')}catch(e){return[]}};
function salPakai(){const e=$('log'),t=salTutup();if(e)for(const[k]of SAL_SEMBANG)e.classList.toggle('x-'+k,t.includes(k))}
function tetapanUI(){const F=asalUI('tetapan',['tetap2'],tetapT),[A]=F;A.tajuk(140,20,200,26,'Settings');A.tutup(441,17);
 A.tab('mini',30,58,85,24,85,[['grafik','Graphics'],['bunyi','Sound'],['kunci','Hotkey'],['sembang','Chat'],['pet','Eudemon']],tetapT,k=>{tetapT=k;tetapanUI()});
 const l=A.sk(34,89,417,344);let kt=l;
 const bab=(s)=>{uiEl('div','stj',l,s);kt=uiEl('div','skt',l)},baris=(n,k)=>{const r=uiEl('div','atb2',kt),d=uiEl('div','',r);uiEl('b','',d,n);if(k)uiEl('small','',d,k);return r},
  suis=(n,k,on,f)=>{const b=uiEl('button','atn',baris(n,k));b.setAttribute('role','checkbox');b.setAttribute('aria-checked',!!on);b.setAttribute('aria-label',n);b.onclick=()=>{f();tetapanUI()}},
  pilih=(n,k,t,f)=>{const b=uiEl('button','ab merah',baris(n,k),t);b.onclick=f},
  rel=(n,v,max,L,f)=>{const d=uiEl('div','rel',kt),i=uiEl('input','',d);i.type='range';i.min=0;i.max=max;i.step=1;i.value=v;i.setAttribute('aria-label',n);const t=uiEl('div','',d);for(const s of L)uiEl('span','',t,s);i.onchange=()=>f(+i.value,t);return t};
 if(tetapT==='grafik'){const gfx=v=>{GFX=v<0?2:v-1;$('bGfx').click();tetapanUI()};
  bab('Game Effect');rel('Game Effect',qual,2,['Smooth','Balanced','High-quality'],gfx);suis('Automatic','The game chooses and lowers the quality if the device is slow',GFX<0,()=>gfx(GFX<0?qual:-1));
  suis('Battery saver','On: 30 frames per second, cooler phone. Off: smoother but warmer',JIMAT,()=>setJimat(!JIMAT));
  bab('Block Effect');suis('Mantle','Show the mantle on every character on this screen',EO_MANTEL,()=>setMantel(!EO_MANTEL));
  bab('Language');pilih('Bahasa / Language',BHS.kod==='ms'?'Tekan untuk tukar ke English':'Tap to switch to Bahasa Melayu',BHS.kod==='ms'?'Bahasa Melayu':'English',()=>{BHS.set(BHS.kod==='ms'?'en':'ms');tetapanUI()})}
 else if(tetapT==='bunyi'){bab('Sound');suis('Sound','Sound effects in the game',!muted,()=>$('bSnd').click());
  for(const[k,n]of[['muzik','Music volume'],['kesan','Effects volume']]){bab(n);const v=byKuat(k),t=rel(n,Math.round(v/5),20,['0%',v+'%','100%'],(q,t)=>{byKuat(k,q*5);t.children[1].textContent=q*5+'%'})}}
 else if(tetapT==='kunci'){bab('Actions');const K=(k,n)=>{const r=uiEl('div','kun',kt);uiEl('span','',r,n);uiEl('kbd','',r,k)};for(const[n,,k]of Object.values(FUNGSI))K(k==='Spc'?'Space':k,n);K('F1 - F10','Skill bar, top row');K('1 - 9','Skill bar, bottom row');K('W A S D','Walk');K('Esc','Close window');
  bab('Windows');for(const[k,n]of[['I','Bag'],['G','Character'],['C','Wardrobe'],['P','Eudemon'],['K','Skill'],['B','Hatch'],['O','PK Mode'],['L','Quest'],['J','Eudemon Knight'],['N','Mall'],['M','Map'],['Enter','Chat']])K(k,n)}
 else if(tetapT==='sembang'){bab('Chat window');const o=$('onl'),lip=o?.querySelector('.lip');if(!lip)uiEl('p','stt',kt,'Sign in to an account to use chat');else{suis('Show chat','Show the messages at the lower left of the screen',!o.classList.contains('lipat'),()=>lip.click());
   bab('Channels');for(const[k,n,d]of SAL_SEMBANG)suis(n,d,!salTutup().includes(k),()=>{const t=salTutup(),q=t.includes(k)?t.filter(v=>v!==k):[...t,k];try{localStorage.setItem('rimba-saluran',JSON.stringify(q))}catch(e){}salPakai()})}}
 else{bab('Eudemon');suis('Pickup pet','The pet picks up gold and items around you. Choose one in Wardrobe, Pet',P.kutip,()=>{P.kutip=P.kutip?0:1;cuSimpan(true);save()})}
 const app=location.protocol==='app:';let x=36;const but=(s,w,f)=>{A.b('merah',x,449,w,26,s,f);x+=w+8};
 if(app)but('Exit Game',92,async()=>{save();if(ONL.aktif)await Promise.race([cuSimpan(true),new Promise(r=>setTimeout(r,3000))]);window.close()});
 but('Change character',122,()=>tukarWatak());if(ONL.aktif)but('Delete Char.',112,padamWatakUI);
 A.t(app?386:300,454,app?64:150,18,(app?'':'Pusaka ')+(window.VERSI_GAME||''),'kc knn');F.pulih()}
// Padam watak: nama watak mesti ditaip. Server menyemak pemilik dan nama sekali lagi (cu_watak_padam, peraturan sedia ada).
function padamWatakUI(){const F=asalUI('tetapan',['tetap2'],'padam'),[A]=F;A.tajuk(140,20,200,26,'Delete Char.');A.tutup(441,17);const l=A.sk(48,100,390,310),nama=ONL.w.nama;
 uiEl('p','stt',l,'This deletes the character forever, with its eudemons, equipment, gold and EP. It cannot be undone.');const p=uiEl('p','stt',l,'Type the name of this character to continue:'),n=uiEl('b','',p,' '+nama);n.dataset.asli=1;const i=uiEl('input','nms',l);i.maxLength=14;i.autocomplete='off';i.spellcheck=false;i.setAttribute('aria-label','Character name');for(const ev of['keydown','keyup'])i.addEventListener(ev,e=>e.stopPropagation());
 const r=uiEl('p','stt',l);r.style.color='#ff9d8a';const b=A.b('merah',250,449,190,26,'Delete this character',async()=>{if(i.value!==nama||b.disabled)return;b.disabled=true;const{e}=await cuRpc('cu_watak_padam',{p_watak:ONL.w.id,p_nama:nama});if(e){r.textContent=e;b.disabled=false;return}ONL.aktif=false;location.reload()},true);i.oninput=()=>{b.disabled=i.value!==nama};A.b('merah',36,449,100,26,'Cancel',()=>{tetapT='grafik';tetapanUI()})}
// ---------- Mailbox: surat sistem daripada server. Lampiran dituntut sekali sahaja; server yang memberi barang. ----------
const SURAT={L:null,t:'baru',m:0,k:0,sibuk:0,akhir:0};
async function suratAmbil(){if(!ONL.aktif||!ONL.w||SURAT.sibuk)return;if(!nwServer()){SURAT.e='The game server needs the new version.';if(open==='surat')suratUI();return}SURAT.sibuk=1;const{d,e}=await cuRpc('cu_surat',{p_watak:ONL.w.id});SURAT.sibuk=0;SURAT.akhir=performance.now();if(!e&&Array.isArray(d))SURAT.L=d;else if(!SURAT.L)SURAT.L=e?null:[];SURAT.e=e||'';$('mel').classList.toggle('ada',!!SURAT.L?.some(v=>!v.baca||v.lampiran&&!v.tuntut));if(open==='surat')suratUI()}
const suratLampiran=v=>v.lampiran?[...(v.lampiran.gold?[['Gold',v.lampiran.gold,'e:9002']]:[]),...Object.entries(v.lampiran.barang||{}).map(([id,n])=>[EOI[id]?.[0]||id,n,eoIkon(+id)])]:[];
function suratUI(){const F=asalUI('surat',['peti'],SURAT.t),[A]=F,S=(SURAT.L||[]).filter(v=>!!v.baca===(SURAT.t==='baca')||v.id===SURAT.k&&SURAT.t==='baru'),baru=(SURAT.L||[]).filter(v=>!v.baca).length;A.tajuk(178,20,200,26,'Mailbox');A.tutup(518,17);
 A.tab('mini',30,58,118,24,118,[['baru','Inbox ('+baru+')'],['baca','Read']],SURAT.t,k=>{SURAT.t=k;SURAT.m=SURAT.k=0;suratUI()});A.g('m-peti',31,86,236,349);
 const n=Math.max(1,Math.ceil(S.length/6)),m=SURAT.m=Math.min(SURAT.m,n-1),l=A.k(33,88,232,310);if(!S.length)uiEl('p','stt tg',l,!ONL.aktif?'Sign in to an account to receive letters.':SURAT.e?SURAT.e:SURAT.L?'No letters.':'Loading...');
 for(const v of S.slice(m*6,m*6+6)){const b=uiEl('button','srb'+(v.id===SURAT.k?' on':'')+(v.baca?' baca':'')+(v.lampiran&&!v.tuntut?' lam':''),l);uiEl('b','',b,v.tajuk);uiEl('small','',b,v.dari+' · '+new Date(v.masa).toLocaleDateString('en-GB'));b.onclick=async()=>{SURAT.k=v.id;if(!v.baca){v.baca=1;cuRpc('cu_surat_baca',{p_watak:ONL.w.id,p_surat:v.id}).then(({e})=>{if(e)v.baca=0;suratAmbil()})}suratUI()}}
 A.halaman(90,397,118,m,n,k=>{SURAT.m=k;suratUI()});
 const v=(SURAT.L||[]).find(v=>v.id===SURAT.k);if(v){A.t(284,92,240,20,v.tajuk,'pnm2');A.t(284,113,240,16,v.dari+', '+new Date(v.masa).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'}),'kc');A.g('m-garis',282,132,240,2);const q=A.sk(284,140,242,190,'');uiEl('div','sri',q,v.isi);
  const L=suratLampiran(v);L.slice(0,6).forEach(([nm,c,k],i)=>asalPetak(A,{k,n:enNo(c),l:nm+' x'+enNo(c),f:()=>toast(nm+' x'+enNo(c))},286+i*39,342,34,34));
  if(L.length)A.b('merah',284,398,112,26,v.tuntut?'Claimed':'Claim',async()=>{if(SURAT.sibuk)return;SURAT.sibuk=1;const{d,e}=await cuRpc('cu_surat_tuntut',{p_watak:ONL.w.id,p_surat:v.id});SURAT.sibuk=0;if(e)toast(e);else{v.tuntut=1;if(d?.watak)cuTerap(d.watak)}suratAmbil()},!!v.tuntut);
  A.b('merah',412,398,112,26,'Delete',async()=>{const{e}=await cuRpc('cu_surat_buang',{p_watak:ONL.w.id,p_surat:v.id});if(e)return toast(e);SURAT.k=0;suratAmbil()},!v.baca||L.length&&!v.tuntut)}
 F.pulih()}
$('mel').onclick=()=>{if(!playing)return;if(open==='surat')return shut();SURAT.k=0;suratUI();suratAmbil()};
setInterval(()=>{if(playing&&ONL.aktif&&!document.hidden&&(!SURAT.akhir||performance.now()-SURAT.akhir>12e4))suratAmbil()},5e3);
