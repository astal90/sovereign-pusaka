// Eudemon Chronicles (0.10, binaan ujian peribadi). Dimuat selepas pet.js dan sebelum skrip utama index.html.
// Model, gerakan, potret, ikon telur dan had kadar tumbuh datang dari fail klien (eo-eudemon-data.js, eud/<rupa>.js). Harga, saiz evolve dan cara kuasa dikira ialah nilai kita.
// Padanan jenis ke rupa (dan rupa setiap peringkat evolusi) ialah jadual 3DsimpleRole.ini klien. Fail model dimuatkan hanya apabila Eudemon itu perlu dilukis.
for(const k in PET)delete PET[k];
for(const k in EOE){const e=EOE[k];PET[k]={n:e[0],telur:e[0]+' Egg',g:e[1],at:1}}
const EU_ASAL='1071000',EU_KUMP={w:'Warrior',m:'Mage',s:'Special'};             // telur percuma pertama: Warrior P-Atk
const EU_SAIZ=[.8,.9,1],EU_TINGGI=2.5,EU_RENDAH=1;                               // saiz ikut peringkat; had tinggi supaya yang besar tidak menutup skrin (watak = 1.8)
const euAda=k=>Object.hasOwn(EOE,k),euRupa=(k,s)=>EOE[k][5][Math.min(3,Math.max(1,s||1))-1],euF=L=>{const h=EOR[L][0];return h>EU_TINGGI?EU_TINGGI/h:h<EU_RENDAH?EU_RENDAH/h:1};
const euK=k=>Object.hasOwn(PET,k)?k:EU_ASAL;                                        // pet lama game ini (Pocong) dan jenis yang tidak dikenali menjadi Warrior P-Atk
// Pet, telur dan tetasan Pocong dalam simpanan ditukar; level, bintang, unsur, nama dan kadar tumbuh kekal. kLama menyimpan jenis asal.
function euTukarLama(){let n=0;for(const l of[P.pets,P.telur,P.tetas])for(const q of l||[])if(q.k==='pocong'){q.kLama='pocong';q.k=EU_ASAL;n++}return n}
// ---------- Harga dan rak telur ----------
const euHarga=k=>EOE[k][1]==='s'?{ep:1,c:bal('price.eggSp')}:{ep:0,c:bal('price.egg')},euBaki=h=>h.ep?eo().ep:P.gold,euMata=h=>h.ep?'EP':'gold';
const euHargaTeks=k=>{const h=euHarga(k);return h.c.toLocaleString('en-US')+' '+euMata(h)};
function euBeli(k){if(CUS.on)return cuTx('telur_beli',{k});const h=euHarga(k);return Promise.resolve(eoTx(h.ep?'Bought an egg':'',null,e=>{eoJika(P.telur.length<TELUR_MAX,'Your egg inventory is full.');eoJika(euBaki(h)>=h.c,'Not enough '+euMata(h));if(h.ep)e.ep-=h.c;else P.gold-=h.c;P.telur.push({id:idBaru(),k});return[1,PET[k].telur+' bought']}))}
const euRak=()=>Object.keys(EOE).map(k=>{const h=euHarga(k);return{k:'t:'+k,n:PET[k].telur,d:EU_KUMP[EOE[k][1]]+' eudemon. '+euJenis(k)+' attack. Hatches in '+TETAS/60e3+' minutes with a random element',c:h.c,ep:h.ep,penuh:P.telur.length>=TELUR_MAX&&'Your egg inventory is full. Hatch one first.',tx:()=>euBeli(k)}});
// ---------- Ikon: potret dan telur asal klien ----------
const EU_GBR={};function euGbr(f,ok){let g=EU_GBR[f];if(!g){g=EU_GBR[f]=new Image();g.src='ui/'+f+'.webp'}g.complete&&g.naturalWidth?ok(g):g.addEventListener('load',()=>ok(g),{once:true})}
const euRp=(k,s,rp)=>typeof EO_RUPA!=='undefined'&&EO_RUPA[rp]?.[2].includes(k)?EO_RUPA[rp][1]:euRupa(k,s);
function euIkon(c,k){const[t,id,st,rp]=k.split(':');if(t!=='t'&&t!=='p'||!Object.hasOwn(EOE,id))return 0;const i=t==='t'?EOE[id][4]:EOE[id][2][Math.min(3,Math.max(1,+st||1))-1],n=t==='t'?32:96;
 if(i<0||+rp){if(t==='t')return euIkon(c,'p:'+id+':1');const L=euRp(id,+st,+rp),h=EOR[L][0],S=2/Math.max(h,1.2);ikon3d(c,k,()=>{const r=animal(id,+st,0,+rp);aAnimal(r,.4,0);return{r,o:{s:S,y:h*S*.6,d:4.6,yaw:.5},tex:EUM[L]?.t||{}}});return 1}
 c.dataset.eu=k;euGbr(t==='t'?'eud-telur':'eud-muka',g=>{if(c.dataset.eu!==k)return;const x=c.getContext('2d'),w=c.width,h=c.height,m=t==='t'?.12*w:0;x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';x.drawImage(g,i%10*n,(i/10|0)*n,n,n,m,m,w-2*m,h-2*m)});return 1}
// ---------- Bentuk atribut ikut spesies ----------
// Had kadar tumbuh klien: [HP awal, Min P-Atk, Max P-Atk, Min M-Atk, Max M-Atk, P-Def, M-Def]. Di sini ia hanya memberi BENTUK (fizikal atau sihir, tahan atau tidak), bukan formula asal.
// Urutan hasil sama seperti ATR: HP, Min P-Atk, Max P-Atk, P-Def, Min M-Atk, Max M-Atk, M-Def.
const euW={};function euBentuk(k){if(euW[k])return euW[k];const c=EOE[k]?.[3];if(!c)return euW[k]=[1,.88,.88,.88,.88,.88,.88];const a=v=>Math.min(1,Math.max(0,v)/100);return euW[k]=[c[0]>0?Math.min(1.1,c[0]/6250):1,a(c[1]),a(c[2]),a(c[5]),a(c[3]),a(c[4]),a(c[6])]}
// Atribut utama setiap spesies: jadual EudRbnTypeInfo.ini klien [HP, P-Atk, P-Def, M-Atk, M-Def]. Saint Dragon tiada atribut utama (teks klien 142531).
const euU={};function euUtama(k){return euU[k]??=[[0],[1,2],[3],[4,5],[6]].flatMap((l,i)=>EOE[k]?.[6]?.[i]==='1'?l:[])}
const euJenis=k=>{const w=euBentuk(k),p=w[2],m=w[5];return p>m*1.5?'Physical':m>p*1.5?'Magic':'Physical and magic'};
// ---------- Model ----------
// Kunci angka = Eudemon (eud/), kunci 'm<rupa>' = monster dan tunggangan (mon/)
const EUM={},EU_TUNGGU=[],euFail=id=>typeof id==='string'&&id[0]==='m'?'mon/'+id.slice(1):'eud/'+id;
function eoEudMuat(id,n=0){if(EUM[id]&&!n)return;EUM[id]=1;const s=document.createElement('script');s.src=euFail(id)+'.js';s.onload=()=>s.remove();s.onerror=()=>{s.remove();if(n<4)setTimeout(()=>eoEudMuat(id,n+1),3e3*(n+1))};document.head.append(s)}
function eoEudTiba(id,H){const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,f=(a,q)=>Float32Array.from(a,v=>v*q),g=new T3.BufferGeometry(),set=(n,a,s,z)=>g.setAttribute(n,new T3.BufferAttribute(a,s,z)),n=H.n,j=new Uint8Array(raw(H.j)),w=new Uint8Array(raw(H.w)),J=new Uint8Array(n*4),W=new Uint8Array(n*4);
 for(let i=0;i<n;i++){J[i*4]=j[i*2];J[i*4+1]=j[i*2+1];W[i*4]=w[i*2];W[i*4+1]=w[i*2+1]}
 set('position',f(new Int16Array(raw(H.pos)),H.ps/32000),3);set('normal',f(new Int8Array(raw(H.nor)),1/127),3);set('uv',f(new Uint16Array(raw(H.uv)),(H.us||1)/65535),2);set('skinIndex',J,4);set('skinWeight',W,4,true);g.setIndex(new T3.BufferAttribute(new Uint16Array(raw(H.i)),1));
 const t=new T3.TextureLoader().load(euFail(id)+'.webp',()=>{for(const r of EU_TUNGGU.splice(0))r()});t.flipY=false;t.encoding=T3.sRGBEncoding;t.anisotropy=4;if(H.us)t.wrapS=t.wrapT=T3.RepeatWrapping;
 const c={};for(const k in H.c){const q=H.c[k];c[k]={n:q.n,t:q.t,s:q.s/32000,q:new Int16Array(raw(q.q)),p:new Int16Array(raw(q.p)),z:q.z&&new Uint16Array(raw(q.z))}}
 if(id[0]!=='m')id=+id;EUM[id]={g,t,c,nb:H.nb,m:new T3.MeshStandardMaterial({map:t,roughness:.8,side:T3.DoubleSide,...(H.al?{alphaTest:.1,transparent:true}:{alphaTest:.5})})};euRigTunggu.forEach(r=>r.eud===id&&euPasang(r));for(const r of[...euRigTunggu])if(r.mesh)euRigTunggu.delete(r)}
const euRigTunggu=new Set();
function euPasang(r){const G=EUM[r.eud];if(!G?.g||r.mesh)return;const B=Array.from({length:G.nb},()=>new T3.Bone()),q=new T3.SkinnedMesh(G.g,G.m);for(const b of B)q.add(b);q.bind(new T3.Skeleton(B,B.map(()=>new T3.Matrix4())),new T3.Matrix4());q.frustumCulled=false;q.castShadow=true;r.body.add(q);r.mesh=q;r.B=B;r.Q=new Float32Array(G.nb*8);r.Q0=new Float32Array(G.nb*8);r.kl='';euGerak(r,0,'i',0)}
function euRig(k,s,u,rp){const o=new T3.Group(),body=new T3.Group(),L=euRp(k,s,rp),r={o,body,eud:L,st:s,pm:k,B:[]},h=Math.min(EOR[L][0],3);o.add(body);if(u&&UNSUR[u]){const c=glowS(UNSUR[u].c,h*1.4,.26);c.position.y=h*.42;c.renderOrder=-1;body.add(c)}
 if(EUM[L]?.g)euPasang(r);else{euRigTunggu.add(r);eoEudMuat(L)}r.tex=EUM[L]?.t;return r}
// Pose pada masa x (saat) klip k; bertukar klip dicampur 0.15 saat. FPS 30 ialah andaian yang sama seperti gerakan watak
const EU_FPS=30,euT=(id,k)=>(EUM[id].c[k].n-1)/EU_FPS;
function euGerak(r,t,k,x){const C=EUM[r.eud].c[k],N=C.t.length,Q=r.Q,nb=r.B.length;if(r.kl!==k){r.Q0.set(Q);r.tk=r.kl?t:-9;r.kl=k}
 const F=Math.min(C.n-1,x*EU_FPS);let i=0;while(i<N-1&&C.t[i+1]<=F)i++;const j=Math.min(i+1,N-1),v=j===i?0:Math.min(1,(F-C.t[i])/(C.t[j]-C.t[i])),b=Math.min(1,Math.max(0,(t-r.tk)/.15));
 for(let n=0;n<nb;n++){const a=(i*nb+n)*4,c=(j*nb+n)*4,e=(i*nb+n)*3,f=(j*nb+n)*3,o=n*8,q=C.q;let x0=q[a]*(1-v)+q[c]*v,y0=q[a+1]*(1-v)+q[c+1]*v,z0=q[a+2]*(1-v)+q[c+2]*v,w0=q[a+3]*(1-v)+q[c+3]*v,l=1/(Math.hypot(x0,y0,z0,w0)||1),px=(C.p[e]*(1-v)+C.p[f]*v)*C.s,py=(C.p[e+1]*(1-v)+C.p[f+1]*v)*C.s,pz=(C.p[e+2]*(1-v)+C.p[f+2]*v)*C.s,s=C.z?(C.z[i*nb+n]*(1-v)+C.z[j*nb+n]*v)/1e3:1;x0*=l;y0*=l;z0*=l;w0*=l;
  if(b<1){const A=r.Q0,g=x0*A[o]+y0*A[o+1]+z0*A[o+2]+w0*A[o+3]<0?-1:1,m=(p,z)=>A[o+p]*(1-b)+z*b;x0=m(0,x0*g);y0=m(1,y0*g);z0=m(2,z0*g);w0=m(3,w0*g);l=1/(Math.hypot(x0,y0,z0,w0)||1);x0*=l;y0*=l;z0*=l;w0*=l;px=m(4,px);py=m(5,py);pz=m(6,pz);s=m(7,s)}
  Q[o]=x0;Q[o+1]=y0;Q[o+2]=z0;Q[o+3]=w0;Q[o+4]=px;Q[o+5]=py;Q[o+6]=pz;Q[o+7]=s;const B=r.B[n];B.quaternion.set(x0,y0,z0,w0);B.position.set(px,py,pz);B.scale.setScalar(Math.max(s,1e-4))}}
{const a=animal;animal=function(k,s=1,u,rp){return euAda(k)?euRig(k,s,u,rp):a(k,s,u)}}
{const a=aAnimal;aAnimal=function(r,t,mov,atk=0){if(!r.eud)return a(r,t,mov,atk);if(!r.mesh)return;
 if(atk>.02&&!r.at){r.at=1;r.ta=t}else if(atk<=.02)r.at=0;const T=k=>euT(r.eud,k);if(r.ta!==undefined&&t-r.ta<T('a')&&t>=r.ta&&!(mov&&!r.at))return euGerak(r,t,'a',t-r.ta);r.ta=undefined;const k=mov?'r':'i';euGerak(r,t,k,t%Math.max(.1,T(k)))}}
{const a=skalaPet;skalaPet=r=>r.eud?TG*BW/1.8*euF(r.eud)*EU_SAIZ[(r.st||1)-1]:a(r)}
{const a=tinggiPet;tinggiPet=(k,st)=>euAda(k)?TG*BW/1.8*euF(euRupa(k,st))*EU_SAIZ[(st||1)-1]*EOR[euRupa(k,st)][0]:a(k,st)}
