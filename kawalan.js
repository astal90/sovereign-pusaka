// Kawalan versi dan maintenance. SERVER yang membuat keputusan (cu.pintu dalam SQL): setiap RPC gameplay ditolak dengan
// details UPDATE_REQUIRED atau MAINTENANCE. Fail ini hanya menghantar versi kandungan dan menutup game apabila server menolak,
// termasuk semasa pemain sudah berada dalam game. Skrin yang sama untuk Android, Windows dan Web.
const KAWAL=(()=>{const V=Number(window.VERSI_GAME)||0,K={tutup:'',versi:V,mula:0},$k=(t,c,p,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;p&&p.append(e);return e};
 // X-Client-Info memang dihantar oleh supabase-js pada setiap permintaan, jadi tiada header baharu yang boleh disekat oleh CORS
 K.header={'X-Client-Info':'sovereign-pusaka/'+V};
 const platform=()=>location.protocol==='app:'?'exe':location.hostname==='appassets.androidplatform.net'?'apk':'web';
 let kad=null,semula=0,sb=null,asal=null;
 const tanya=async()=>{try{const r=await asal('cu_pelayan');return r&&!r.error&&r.data||null}catch(e){return null}};
 // Web: ambil semula semua skrip dan gaya terus dari laman, kemudian muat semula, supaya cache pelayar tidak mengekalkan versi lama
 async function segarWeb(b){b.disabled=true;await Promise.all([...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>fetch(e.src||e.href,{cache:'reload'}).catch(()=>0)));location.reload()}
 function lukis(j,d){const f=platform();if(!kad){kad=$k('div','',document.body);kad.id='kawal';kad.setAttribute('role','alertdialog');kad.setAttribute('aria-modal','true')}kad.textContent='';const k=$k('div','kad',kad);
  if(j==='kemas'){$k('h2','',k,'Update required');$k('p','',k,'This version of the game can no longer enter the server. Your account and characters are safe.');
   $k('p','',k,f==='web'?'Press the button to load the latest version.':'Close the game completely, connect to the internet and open it again.');
   if(f!=='web')$k('p','',k,f==='exe'?'If this message is still here, install the latest Windows version.':'If this message is still here, install the latest APK over this one. Do not uninstall the game.');
   if(f!=='apk'){const b=$k('button','utama',k,f==='web'?'Update now':'Close game');b.onclick=()=>f==='web'?segarWeb(b):window.close()}
   const n=$k('small','',k);n.translate=false;n.textContent=(V||'?')+(d.min?' < '+d.min:'')}
  else{$k('h2','',k,'Server maintenance');$k('p','',k,d.mesej||'The server is under maintenance. Please try again later.');$k('p','',k,'The game opens again by itself when the server is ready.');
   const b=$k('button','utama',k,'Try again');b.onclick=async()=>{b.disabled=true;await cuba();b.disabled=false};
   // Owner boleh masuk semasa maintenance, jadi akaun lain mesti boleh dilog keluar dari skrin ini
   const o=$k('button','lain',k,'Sign out');o.onclick=async()=>{o.disabled=true;try{await sb.auth.signOut()}catch(e){}location.reload()}}
  const b=kad.querySelector('button');if(b)b.focus()}
 async function cuba(){const r=await tanya();if(!r||K.tutup!=='selenggara')return;if(r.lama)return tutup('kemas',r);if(!r.selenggara)location.reload()}
 function tutup(j,d={}){if(K.tutup===j||K.tutup==='kemas')return;K.tutup=j;K.mesej=j==='kemas'?'Update required':'Server maintenance';lukis(j,d);
  try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}try{sb&&sb.removeAllChannels&&sb.removeAllChannels()}catch(e){}
  clearInterval(semula);if(j==='selenggara')semula=setInterval(cuba,2e4)}
 K.semak=e=>{if(!e)return;if(e.details==='UPDATE_REQUIRED')tutup('kemas',{min:+e.hint||0});else if(e.details==='MAINTENANCE')tutup('selenggara',{mesej:/ \/ The server is under/.test(e.message)?'':e.message})};
 // Dipanggil oleh online.js sebaik sambungan dibuat: semua RPC melalui sini
 K.pasang=c=>{sb=c;asal=c.rpc.bind(c);c.rpc=(...a)=>K.tutup?Promise.resolve({data:null,error:{code:'CU001',message:K.mesej}}):Promise.resolve(asal(...a)).then(r=>{K.semak(r&&r.error);return r});
  // null = tiada talian atau server belum ada pengawal; server tetap memutuskan pada panggilan seterusnya
  // Sebelum login hanya versi yang disekat: server belum tahu sama ada ini Owner. Selepas login, senarai watak sendiri ditolak semasa maintenance.
  const lihat=async awal=>{if(K.tutup)return;const r=await tanya();if(r)r.lama?tutup('kemas',r):r.selenggara&&!awal&&tutup('selenggara',r)};
  K.lihat=lihat;setInterval(()=>{if(!document.hidden&&typeof CUS==='object'&&CUS.on)lihat()},6e4);return K.mula=lihat(1)};
 // Game berhenti di belakang skrin: tiada pergerakan, serangan atau kekunci
 {const a=update;update=dt=>{if(!K.tutup)a(dt)}}
 for(const n of['keydown','keyup'])addEventListener(n,e=>{if(K.tutup&&!(kad&&kad.contains(e.target)))e.stopImmediatePropagation()},true);
 const s=$k('style','',document.head);s.textContent='#kawal{position:fixed;inset:0;z-index:100000;display:flex;overflow:auto;padding:12px;background:#0d0a1af2;color:#fff4e0;font:500 16px/1.45 "Baloo 2",system-ui,sans-serif}#kawal .kad{margin:auto;width:min(440px,100%);background:#2d1a33;border:2px solid #e8b84a;border-radius:14px;padding:18px 20px;text-align:center;box-sizing:border-box}#kawal h2{color:#ffd45e;font-size:22px;margin:0 0 10px}#kawal p{margin:0 0 10px}#kawal button{width:100%;min-height:46px;font-size:17px;margin:6px 0 10px}#kawal .lain{background:none;color:#cdb8d6;text-decoration:underline;min-height:36px;margin:0;font-size:15px}#kawal small{opacity:.6}@media(max-height:420px){#kawal .kad{padding:10px 16px}#kawal p{margin-bottom:6px;font-size:14px}}';
 return K})();
