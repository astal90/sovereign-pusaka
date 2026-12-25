// Pakaian Wardrobe pada badan watak (0.13, binaan ujian peribadi): Garment, Hair, Soul, Coat dan mantle asal. Data: eo-pakai-data.js (alat/almari_model.py). Dimuat selepas eo-tempur.js.
// Rupa watak membawa gm (Garment), rb (Hair), sl (Soul) dan ct (Coat); equipment sebenar (bd, ew) tidak berubah, jadi menanggalkan pakaian terus menunjukkan equipment.
// Setiap fail dimuat hanya apabila dipakai. Sementara menunggu, watak kekal dengan rupa sebelumnya.
const EOPM={};let eoPerlu=null;
function eoPakTiba(k,H){const q=EOPM[k];if(!q||q.siap)return;q.siap=H;for(const r of rigs.values())if(r.tunggu?.has(k))r.kk='';for(const f of q.f.splice(0))f()}
const eoPakaiTiba=(id,H)=>eoPakTiba(H.k+'/'+id,H),eoSjTiba=(k,H)=>eoPakTiba('senjata/'+k,H),eoAksTiba=(n,H)=>eoPakTiba(n.replace(/^(kot|mantel)/,'$1/'),H);
function eoPakMuat(k,f){let q=EOPM[k];if(!q){q=EOPM[k]={f:[],n:0};const muat=()=>{const s=document.createElement('script');s.src=k+'.js';s.onload=()=>s.remove();s.onerror=()=>{s.remove();if(q.n++<4)setTimeout(muat,3e3*q.n)};document.head.append(s)};muat()}if(q.siap)return q.siap;eoPerlu?.add(k);if(f)q.f.push(f);return null}
const eoTeks=k=>{const t=new T3.TextureLoader().load(k+'.webp');t.flipY=false;t.encoding=T3.sRGBEncoding;t.wrapS=t.wrapT=T3.RepeatWrapping;t.anisotropy=4;return t};
const EO_DIGIT={M:1,F:2,S:7,T:8},EO_SOULT={410:415,420:425,411:416,412:417,430:435,440:445,450:455,460:465,480:485,490:495};
// Rangka watak: baju besi menentukan rangka Star Guardian (S, T); class lain M atau F.
const eoRangka=o=>{const b=o.bd&&EO_BADAN.peta[o.sex==='p'?'F':'M'][o.bd];return b?eoBdX(b):o.sex==='p'?'F':'M'};
const eoGarmenId=(o,X=eoRangka(o))=>{const i=o.gm&&EO_PAKAI.garment[o.gm]?.[X];return i?String(EO_DIGIT[X]*1e6+i):''};
// Mesh senjata: Soul yang sejenis dengan senjata dipakai, kemudian mesh ikut jantina, kemudian mesh biasa.
function eoSjPilih(o){const v=o.sl&&EO_PAKAI.soul[o.sl]?.[EO_SOULT[o.ew/1e3|0]]||EO_PAKAI.sj[o.ew],k=v&&(v[1]&&o.sex==='p'?v[1]:v[0]);return k&&(EO_SJ.m[k]||eoPakMuat('senjata/'+k))?k:eoSjMesh(o.ew)}
const eoSjData=k=>EO_SJ.m[k]||EOPM['senjata/'+k]?.siap;
// ---------- Kepala dan rambut ----------
const EOPG={};
function eoTampalG(k,H,pd){const K=k+(pd?'+':'');let q=EOPG[K];if(!q){const g=eoGeoStatik(H);if(pd)g.translate(pd[0],pd[1],pd[2]);q=EOPG[K]={g,m:new T3.MeshStandardMaterial({map:eoTeks(k),roughness:.8,alphaTest:.4,side:T3.DoubleSide,color:new T3.Color(.78,.69,.61)})}}return q}
function eoGeoStatik(H){const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,g=new T3.BufferGeometry(),f=(a,k)=>Float32Array.from(a,v=>v/k);g.setAttribute('position',new T3.BufferAttribute(f(new Int16Array(raw(H.pos)),32000/(H.ps||1)),3));g.setAttribute('normal',new T3.BufferAttribute(f(new Int8Array(raw(H.nor)),127),3));g.setAttribute('uv',new T3.BufferAttribute(f(new Uint16Array(raw(H.uv)),65535/(H.us||1)),2));g.setIndex(new T3.BufferAttribute(new Uint16Array(raw(H.i)),1));return g}
function eoRambutFail(X,n){const h=EO_PAKAI.hair,ada=h[n]||'';if(n&&ada.includes(X))return['rambut/'+X+n];const Y={S:'M',T:'F'}[X];if(!Y)return['rambut/'+X+'101'];return['rambut/'+Y+(n&&ada.includes(Y)?n:'101'),EO_PAKAI.pindah[X][3]]}
{const a=eoBadanMuat;const uv=(q,H)=>{if(H.us&&!q.uvs){q.uvs=1;const u=q.siap.g.attributes.uv;for(let i=0;i<u.array.length;i++)u.array[i]*=H.us;u.needsUpdate=true;q.t.wrapS=q.t.wrapT=T3.RepeatWrapping;q.t.needsUpdate=!!q.t.image}};const b=eoBadanTiba;eoBadanTiba=function(id,H){b(id,H);const q=EOBD[id];if(q?.siap)uv(q,H)}}
const eoBadanAsas=eoBadan;eoBadan=o=>{const X=eoRangka(o),id=eoGarmenId(o,X);if(id){const q=eoBadanMuat(id),[r]=eoRambutFail(X,o.rb),k=eoPakMuat('kepala/'+X),h=eoPakMuat(r);if(q&&k&&h)return q}return eoBadanAsas(o)};
{const a=heroBody;heroBody=function(o){const X=eoRangka(o),id=eoGarmenId(o,X),[f,pd]=eoRambutFail(X,o.rb),rb=o.rb&&EO_PAKAI.hair[o.rb]&&(o.rb!=101)&&eoPakMuat(f);const r=a(o),H=r.hero,B=EOBD[id]?.siap;if(id&&!B)r.bdTunggu=id;H.X=X;const by=H.by,garm=B&&H.mesh.geometry===B.g;if(!garm&&!rb)return r;
 const HB=EO_BADAN.tulang[X],d=HB.find(q=>q[0]==='Head');if(!H.eo)return r;H.tam=[];const letak=(k,g)=>{const m=new T3.Mesh(g.g,g.m.clone());m.name='eo-'+k;m.position.set(-d[2],-d[3],-d[4]);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;by.Head.add(m);H.tam.push(m)};
 if(garm)letak('kepala',eoTampalG('kepala/'+X,EOPM['kepala/'+X].siap));
 else if(rb){const M=eoTanpaRambut(o,H.mesh);if(!M)return r}
 letak('rambut',eoTampalG(f,EOPM[f].siap,pd));return r}}
// Badan baju besi membawa rambut asas dalam mesh yang sama: segi tiga selepas H.hi ialah rambut
function eoTanpaRambut(o,m){const q=EOBD[EO_BADAN.peta[o.sex==='p'?'F':'M'][o.bd]]?.siap;if(!q||q.g!==m.geometry||!q.H.hi)return 0;if(!q.gb){const g=q.gb=new T3.BufferGeometry(),raw=Uint8Array.from(atob(q.H.i),c=>c.charCodeAt(0)).buffer;for(const k in q.g.attributes)g.setAttribute(k,q.g.attributes[k]);g.setIndex(new T3.BufferAttribute(new Uint16Array(raw).slice(0,q.H.hi),1))}m.geometry=q.gb;return 1}
{const a=human;human=function(o){const l=eoPerlu;eoPerlu=new Set();const k=o.hero&&o.ew?eoSjPilih(o):0,r=a(k?{...o,sjm:k}:o);r.tunggu=eoPerlu;eoPerlu=l;r.sjm=k;r.gm=r.hero&&r.hero.tam?.[0]?.name==='eo-kepala';r.ct=o.ct;return r}}
// ---------- Coat, mantle dan busur berkulit ----------
const eoMantelK=r=>{const c=r.ct&&EO_PAKAI.coat[r.ct];if(c)return'kot/'+c;if(r.gm)return'';const m=EO_PAKAI.mantel[r.bd];return m?'mantel/'+((r.hero.sx==='p'?2e6:1e6)+m):''};
const EOPA={};
function eoPakAks(r,k){const bs=k==='busur',X=k[0]==='k'?r.hero.X||'M':r.hero.sx==='p'?'F':'M',f=bs?'senjata/'+r.sjm:k;if(bs&&(EO_SJ.m[r.sjm]||!r.sjm))return null;const K=X+f;if(EOPA[K])return EOPA[K];const q=eoPakMuat(f);if(!q)return null;const G=q.gk&&eoPakMuat('mantel/g'+X+q.gk);if(q.gk&&!G)return null;
 const H=bs?q[X]:q.g,asas=EO_AKS[r.hero.sx==='p'?'F':'M'][bs?'busur':'mantel'],raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,fl=(a,v)=>Float32Array.from(a,x=>x/v),g=new T3.BufferGeometry(),at=(n,a,c)=>g.setAttribute(n,new T3.BufferAttribute(a,c));
 at('position',fl(new Int16Array(raw(H.pos)),32000/H.sc),3);at('normal',fl(new Int8Array(raw(H.nor)),127),3);at('uv',fl(new Uint16Array(raw(H.uv)),65535/(H.us||1)),2);at('skinIndex',new Uint16Array(new Uint8Array(raw(H.j))),4);at('skinWeight',fl(new Uint8Array(raw(H.w)),255),4);g.setIndex(new T3.BufferAttribute(new Uint16Array(raw(H.i)),1));
 const c={},C=q.c||G?.c||asas.c,sk=EO_PAKAI.soket;for(const n in C){let m=new Int16Array(raw(C[n].m));if(q.kr)m=Float32Array.from(m,(v,i)=>v*(i%4===3?q.kr[1]*1e4:q.kr[0]*16000));c[n]={n:C[n].n,b:C[n].b,m}}
 if(G)c['351']||=c['350'];
 return EOPA[K]={g,c,B:c['100'].b,sd:!!q.c,s:q.c?sk[X].S/sk.M.S:0,q:new T3.Quaternion(...q.c?sk[X].v_mantle:asas.r),m:new T3.MeshStandardMaterial({map:eoTeks(f),roughness:.8,alphaTest:.35,side:q.c||G||bs?T3.DoubleSide:T3.FrontSide,color:new T3.Color(.85,.8,.76)})}}
const eoHantu=(a,b)=>{a.transparent=b.transparent;a.opacity=b.opacity;a.depthWrite=b.depthWrite;a.emissive.copy(b.emissive);a.color.copy(b.color)};
// Rig yang dibuat semasa fail masih dimuat (pemain lain dan pratonton): benar apabila semuanya sudah tiba dan rig patut dibuat semula
const eoRupaTiba=m=>(m.bdTunggu||m.tunggu?.size)&&(!m.bdTunggu||EOBD[m.bdTunggu]?.siap)&&[...m.tunggu||[]].every(k=>EOPM[k]?.siap);
// ---------- Apa yang dipakai (P.it.pk: gm, sl, rb, ct ialah nombor kumpulan Wardrobe) ----------
const EO_PKJ={garment:'gm',soul:'sl',hair:'rb',coat:'ct'},eoAlmAda=(e,j,i)=>Array.isArray(e.alm)&&e.alm.includes(EO_PKJ[j]+i);
{const a=eoLook;eoLook=()=>{const r=a(),p=P?.it?.pk;if(p)for(const j in EO_PKJ){const k=EO_PKJ[j];if(p[k]&&eoAlmAda(eo(),j,p[k]))r[k]=p[k]}return r}}
