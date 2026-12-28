// Tetingkap asal klien (binaan ujian peribadi). Setiap bingkai ialah gambar asal ui/a-*.webp pada saiz asal: 1 piksel klien = 1 piksel CSS.
// Kedudukan kawalan ikut ini/GUI.ini klien; id dialog ditulis di sebelah setiap bingkai. Gambar dibuat oleh alat/asal_gambar.py.
// Dimuat selepas ui-eo.js dan sebelum eo-win.js.
const ASAL={
 kedai:[800,471],     // 1535, kad barang 1152
 gudang:[429,319],    // 590
 beg:[410,232,'eo-beg-bg'], // Bag Chronicles, sama seperti tetingkap Bag dalam screenshot klien
 mall:[987,717],character:[1024,589], // bingkai Chronicles, kedudukan ikut screenshot klien
 watak:[284,425],     // 131
 batu:[284,425],      // 132
 tempa2:[628,649],tpalat:[92,366], // Forging Center dan jalur Equipment
 quest:[800,569],     // 1128 dan 117
 tugas:[800,569],     // 1293
 team:[314,389],      // 390
 dagang:[284,425],    // 137
 kecil:[204,305],     // 394
 butir:[374,495],senarai:[374,495], // 434
kompos:[510,417],   // 776
 tetap2:[485,508],peti:[562,508], // Settings (setupnew) dan Mailbox
 peta:[551,403],      // 325, peta dunia 825 di dalamnya
 petdagang:[439,489,'eo-pet-bg'], // tetingkap Eudemon yang terbuka di sebelah Trade
 petasenarai:[253,281],panji:[263,369],neraca:[356,255]};
const ASAL_MIN=.72; // skala paling kecil yang masih boleh dibaca. Di bawah ini tetingkap ditatal, tidak dikecilkan lagi
let asalF=null;
// Telefon sentiasa melintang (perintah 2026-12-27) dan bingkai mesti ikut design asal (2026-12-28): seluruh tetingkap dikecilkan serentak sehingga muat. Tiada bahagian bingkai dibuang atau disusun semula.
const POTONG={};
const ASAL_T=1.08,ASAL_CAP=1.35,FONL=()=>typeof FON!=='undefined'&&FON&&innerHeight<600&&innerWidth>innerHeight;
const potN=(v,L)=>L.reduce((a,[m,p])=>a-Math.max(0,Math.min(p,v-m)),v); // kedudukan selepas potongan
// Ukuran semua bingkai sebuah tetingkap pada skrin telefon ini
function asalUkur(bingkai){const vw=innerWidth-4,vh=innerHeight-4,F=bingkai.map(n=>{const[W,H]=ASAL[n],P0=POTONG[n]||{};let r=Math.max(0,Math.ceil(H-vh/ASAL_T));const Y=(P0.y||[]).map(([m,p])=>{const v=Math.min(p,r);r-=v;return[m,v]}).filter(v=>v[1]),h=potN(H,Y);
  return{n,W,H,Y,h,mx:P0.x?P0.x[0][1].reduce((a,v)=>a+v[1],0):0,P0,s:Math.min(ASAL_T,vh/h),t:bingkai.length>1&&P0.tindih||0}});
 const jarak=(F.length-1)*4;let D=(F.reduce((a,f)=>a+(f.W-f.t)*f.s,0)+jarak-vw),M=F.reduce((a,f)=>a+f.mx*f.s,0),k=D>0&&M?Math.min(1,D/M):0;
 for(const f of F){const q=f.P0.langkah?(k?1:0):k;const J=Math.round(f.mx*q);f.X=(f.P0.x||[]).map(([y,L])=>{let b=J;return[y,L.map(([m,p],i)=>{const v=i<L.length-1?Math.min(b,Math.round(p*q)):b;b-=v;return[m,v]}).filter(v=>v[1])]});f.w=f.X.length?potN(f.W,f.X[0][1]):f.W}
 return F}
// Susun: sebaris jika muat, jika tidak bertingkat. Saiz asal dikekalkan selagi muat; tetingkap yang lebih tinggi daripada skrin ditatal pada saiz asal.
function asalMuat(){const p=$('panel');if(p.hidden||!p.classList.contains('asl')||!asalF)return;const vw=innerWidth-4,vh=innerHeight-4,d=p.firstChild;
 if(asalF.pot){if(p.contains(document.activeElement)&&/INPUT|SELECT/.test(document.activeElement.tagName))return;const F=asalF.pot,W=c=>F.reduce((a,f)=>a+(f.w-f.t)*Math.min(c,vh/f.h),0)+(F.length-1)*4;let a=.3,b=ASAL_CAP;for(let i=0;i<20;i++){const c=(a+b)/2;W(c)>vw?b=c:a=c}
  d.style.width='max-content';F.forEach((f,i)=>{const e=d.children[i],z=Math.min(a,vh/f.h);e.style.zoom=z;e.style.setProperty('--zf',z);e.style.marginRight=f.t?-f.t+'px':''});p.classList.remove('lebih');return}
 const l=asalF.map(q=>q[0]),t=asalF.map(q=>q[1]),W=l.reduce((a,b)=>a+b,(l.length-1)*4),sebaris=l.length<2||W*.8<=vw&&!p.classList.contains('storage'),w=sebaris?W:Math.max(...l),h=sebaris?Math.max(...t):t.reduce((a,b)=>a+b,(t.length-1)*4);
 let s=Math.min(1,vw/w);if(s<ASAL_MIN)s=ASAL_MIN;if(h*s>vh&&vh/h>=.86)s=Math.min(s,vh/h);d.style.flexDirection=sebaris?'row':'column';d.style.width=w+'px';d.style.zoom=s;p.style.setProperty('--z',s);p.classList.toggle('lebih',w*s>innerWidth)}
addEventListener('resize',asalMuat);
// Buka tetingkap. bingkai: senarai nama dalam ASAL. Pulangkan satu alat bagi setiap bingkai.
function asalUI(id,bingkai,kunci=''){const p=$('panel'),sama=open===id&&p.dataset.t===id+kunci,tt=sama?[...p.querySelectorAll('.ask')].map(q=>q.scrollTop):[],px=sama?[p.scrollLeft,p.scrollTop]:0,L=FONL();open=id;p.hidden=false;p.className='eos ew asl '+(L?'fon ':'')+id;p.dataset.t=id+kunci;p.textContent='';asalF=bingkai.map(n=>ASAL[n]);const U=L?asalF.pot=asalUkur(bingkai):null;
 const luar=uiEl('div','abw',p),F=bingkai.map((n,i)=>{const[W,H]=ASAL[n],d=uiEl('div','abk '+n,luar),u=U?.[i],g=`background-image:url(ui/${ASAL[n][2]||'a-'+n}.webp)`;if(!u||u.w===W&&u.h===H){d.style.cssText=`width:${W}px;height:${H}px;${g}`;return asalAlat(d)}
  d.style.cssText=`width:${u.w}px;height:${u.h}px`;asalKeping(d,u,g);return asalAlat(d,u)});
 const x=uiEl('button','atx',p);x.title='Close';x.setAttribute('aria-label','Close');x.onclick=shut;asalMuat();const pulih=()=>{const s=p.querySelectorAll('.ask');tt.forEach((v,i)=>{if(s[i])s[i].scrollTop=v});if(px){p.scrollLeft=px[0];p.scrollTop=px[1]}};if(!sama)p.scrollTop=p.scrollLeft=0;return Object.assign(F,{p,luar,pulih})}
// Gambar asal disusun semula daripada kepingan di antara potongan. Setiap keping lebih 1 piksel supaya sambungan tidak kelihatan.
function asalKeping(d,u,g){const seg=(n,L)=>{const o=[];let a=0;for(const[m,p]of L){o.push([a,m]);a=m+p}o.push([a,n]);return o},jalur=[];{let a=0;for(const[y,L]of u.X.length?u.X:[[u.H,[]]]){jalur.push([a,Math.min(y,u.H),L]);a=y}}
 for(const[y0,y1,L]of jalur)for(const[a,b]of seg(u.H,u.Y)){const t=Math.max(a,y0),e=Math.min(b,y1);if(e<=t)continue;for(const[l,r]of seg(u.W,L)){const k=uiEl('i','abp',d);k.style.cssText=`left:${potN(l,L)}px;top:${potN(t,u.Y)}px;width:${r-l+(r<u.W)}px;height:${e-t+(e<u.H)}px;${g};background-size:${u.W}px ${u.H}px;background-position:${-l}px ${-t}px`}}}
// Alat dalam satu bingkai: teks, butang bergambar, kawasan tatal
function asalAlat(d,u){const letak=(e,x,y,w,h)=>{e.style.left=x+'px';e.style.top=y+'px';if(w)e.style.width=w+'px';if(h)e.style.height=h+'px';return e},LX=y=>u.X.find(v=>y<v[0])?.[1]||[],
 // dalam bingkai yang dipotong: kawasan mengecil bersama gambar, manakala butang (tetap=1) hanya beralih
 di=!u?letak:(e,x,y,w,h,tetap)=>{const X=LX(y),y1=potN(y,u.Y);if(!w||tetap){const r=x+(w||30);let g=0;for(const[m,p]of X)g+=r>=m+p?p:Math.max(0,Math.min(p,x-m));return letak(e,x-g,y1,w,h)}const x1=potN(x,X);return letak(e,x1,y1,potN(x+w,X)-x1,h&&potN(y+h,u.Y)-y1)},
 lebar=u?u.w:0,q={d,u,letak,di,k:(x,y,w,h,c='')=>di(uiEl('div',c,d),x,y,w,h),t:(x,y,w,h,s,c='')=>di(uiEl('div','att '+c,d,s),x,y,w,h),tajuk:(x,y,w,h,s,c='')=>{const e=uiEl('div','atj '+c,d,s);if(u&&Math.abs(x+w/2-u.W/2)<16){const l=Math.min(w,lebar-150);return letak(e,(lebar-l)/2,y,l,h)}return di(e,x,y,w,h)},
  g:(n,x,y,w,h)=>{const e=di(uiEl('i','agb',d),x,y,w,h);e.style.backgroundImage=`url(ui/a-${n}.webp)`;return e},
  tutup:(x,y,kecil)=>{const b=di(uiEl('button',kecil?'atk':'atb',d),x,y);b.title='Close';b.setAttribute('aria-label','Close');b.onclick=shut;return b},
  b:(jenis,x,y,w,h,s,f,off)=>{const b=di(uiEl('button','ab '+jenis,d,s),x,y,w,h,1);b.disabled=!!off;b.onclick=f;return b},
  tab:(jenis,x,y,w,h,jarak,L,kini,f)=>L.map(([k,n],i)=>{const b=q.b(jenis+(k===kini?' on':''),x+i*jarak,y,w,h,n,()=>f(k));if(u){const z=Math.min(1,(lebar-x-24)/(L.length*jarak));letak(b,x+i*jarak*z,potN(y,u.Y),w*z)}b.setAttribute('aria-pressed',k===kini);return b}),
  sk:(x,y,w,h,c='')=>di(uiEl('div','ask '+c,d),x,y,w,h),
  halaman:(x,y,w,m,n,f)=>{const a=q.b('kiri',x,y,21,38,'',()=>f(m-1),m<=0),b=q.b('kanan',x+w-21,y,21,38,'',()=>f(m+1),m>=n-1);a.setAttribute('aria-label','Previous page');b.setAttribute('aria-label','Next page');q.t(x+21,y,w-42,38,m+1+'/'+n,'tg')}};return q}
// Petak barang di atas gambar: v = {k ikon, n nombor, r warna, l label, f fungsi, c kelas}
function asalPetak(q,v,x,y,w,h){const b=q.di(uiEl('button','apt '+(v.c||''),q.d),x,y,w,h);b.title=b.ariaLabel=v.l;if(v.r)b.style.setProperty('--r',v.r);eoCv(v.k,b);if(v.n!==undefined&&v.n!=='')uiEl('span','n',b,v.n);b.onclick=v.f;return b}
// Barang permainan sebagai petak
const asalAlatan=(i,f,c)=>({k:eoIkon(i.id),n:i.p?'+'+i.p:'',r:eoQ(i)?EOQC[eoQ(i)]:'',l:eoNama(i),f,c}),asalTimbun=(id,n,f)=>({k:eoIkon(id),n,l:EOI[id][0]+' x'+n,f}),asalLama=(i,f)=>({k:kunciItem(i),n:i.p?'+'+i.p:'',r:RAR[i.r][1],l:itemName(i),f});
// Beg di sebelah tetingkap lain: bingkai Bag Chronicles, 10 x 4 petak, emas dan EP di bawah. semula() melukis semula pada halaman baharu
const asalM={};
function asalBeg(q,id,tajuk,L,semula,kosong){const T=asalM[id+'t']||0,A=[L.filter(v=>!v.bh),[],L.filter(v=>v.bh),[],[]];tidyIsih('b',A[0]);tidyIsih('b',A[2]);const I=A[T],n=Math.max(1,Math.ceil(I.length/40)),m=asalM[id]=Math.min(asalM[id]||0,n-1),g=(e,v,x,y,w,h)=>{e.style.backgroundImage=`url(ui/eo-${v}.webp)`;return q.di(e,x,y,w,h)};
 ['Item '+(P.bag.length+eo().bag.length)+'/'+EO_CFG.beg,'Quest 0','MAT '+A[2].length,'D.Fire 0','Curio 0'].forEach((s,i)=>{const b=g(uiEl('button','tkb bgt',q.d,s),'beg-tab'+(i===T?'-on':''),12+i*73,9,73,23);b.setAttribute('aria-pressed',i===T);b.onclick=()=>{asalM[id+'t']=i;asalM[id]=0;semula()}});g(uiEl('button','tkb',q.d),'tutup',374,-3,34,35).onclick=shut;q.d.lastChild.setAttribute('aria-label','Close');
 for(let j=0;j<40;j++){const x=22+j%10*35.6,y=38+(j/10|0)*36.4,v=I[m*40+j];g(uiEl('i','agb',q.d),'beg-petak',x,y,34,34);if(v)asalPetak(q,v,x,y,34,34)}if(!I.length)q.t(60,100,290,24,T?'Empty':kosong,'tg');
 q.g('emas',16,195,35,22).title='Gold';q.t(60,196,109,20,enNo(P.gold),'kot');q.g('ep',197,197,21,18).title='EP';q.t(226,196,108,20,enNo(eo().ep),'kot');const td=g(uiEl('button','tkb gdt',q.d,'Tidy'),'beg-tidy',364,195,37,22);td.onclick=()=>{tidyBuat('b',L);asalM[id]=0;semula()};
 const u=(d,x,y,l)=>{const b=g(uiEl('button','tkb',q.d),d<0?'atas':'bawah',x,y,17,13);b.setAttribute('aria-label',l);b.title=l;b.disabled=m+d<0||m+d>=n;b.onclick=()=>{asalM[id]=m+d;semula()}};u(-1,384,127,'Previous page');q.t(377,143,31,16,m+1+'/'+n,'tg');u(1,384,162,'Next page')}
// Telefon: tulisan dalam bingkai penuh dinaikkan kepada saiz yang boleh dibaca, kemudian dikecilkan semula sedikit demi sedikit hanya jika kotaknya tidak muat.
const FT_MAHU=11.5,FT_MIN=8;
function fonTeks(){const p=$('panel');if(p.hidden||!FONL()||!/\b(asl|win|krt)\b/.test(p.className))return;
 const Z=new Map,zum=e=>{if(e===document.body||!e)return 1;let z=Z.get(e);if(z===undefined){z=(+getComputedStyle(e).zoom||1)*zum(e.parentElement);Z.set(e,z)}return z},T=[];
 for(const e of p.querySelectorAll('*')){if(e.closest('#eok,#butir'))continue;if(![...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&!e.matches('input,select'))continue;if(e.style.fontSize&&e.dataset.ft)e.style.fontSize='';T.push([e,0,0])}
 for(const t of T){t[1]=parseFloat(getComputedStyle(t[0]).fontSize);t[2]=zum(t[0])}
 const naik=T.filter(t=>t[1]*t[2]<FT_MAHU-.05);for(const t of naik){t[3]=Math.min((t[0].closest('.ksr,.kja')?9.5:FT_MAHU)/t[2],t[1]*1.95);t[0].dataset.ft=1;t[0].style.fontSize=t[3]+'px'}
 // kotak: butang, petua berkedudukan tetap dan sel; muat = tiada tulisan terkeluar
 const K=new Map;for(const t of naik){const k=t[0].closest('button,.att,.atj,.skb,.lb,.nmp,.alg,.aln,.kpv')||t[0];(K.get(k)||K.set(k,[]).get(k)).push(t)}
 const lebih=k=>{if(k.closest('.ask,.ebd,.ktl,.ktp')&&!k.matches('button'))return k.scrollWidth>k.clientWidth+1&&getComputedStyle(k).whiteSpace==='nowrap';const r=k.getBoundingClientRect();if(!r.height)return 0;const alir=!k.matches('button')&&getComputedStyle(k).position==='static',g=document.createRange();g.selectNodeContents(k);const q=g.getBoundingClientRect();return!alir&&(q.height>r.height+1.5||q.bottom>r.bottom+2&&!k.matches('.ptk'))||q.width>r.width-(k.matches('.lb,.skb,.att')?3:-1)||[...k.children].some(c=>c.scrollWidth>c.clientWidth+1&&c.clientWidth&&!/CANVAS|I/.test(c.tagName))};
 let L=[...K];for(let n=0;n<16&&L.length;n++){L=L.filter(([k])=>lebih(k));for(const[k,q]of L)for(const t of q){const m=(k.matches('.alk,.ala,.mt')?7.5:FT_MIN)/t[2];t[3]=Math.max(t[3]*.95,Math.min(m,t[3]));t[0].style.fontSize=t[3]+'px'}}}
{let nanti=0;const jln=()=>{if(nanti)return;nanti=1;queueMicrotask(()=>{nanti=0;fonTeks()})};new MutationObserver(m=>{if(m.some(v=>v.addedNodes.length))jln()}).observe($('panel'),{childList:true,subtree:true});addEventListener('resize',()=>setTimeout(fonTeks,30))}
