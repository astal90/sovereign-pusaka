// Senjata 3D asal EO di tangan watak (binaan ujian). Data: senjata-eo.js (alat/senjata_eo.py), dimuat sebelum fail ini.
// Pedang dan tongkat duduk pada titik v_r_weapon rangka EO, jadi ia mengikut gerakan tangan setiap bingkai. Busur memakai tulang dan klip busur EO (eoAks dalam index.html).
const eoSjMesh=id=>typeof EO_SJ!=='undefined'&&Object.hasOwn(EO_SJ.peta,id)?EO_SJ.peta[id]:0;
const eoWpId=()=>{const i=P?.it?.eo&&eo().eq.weapon,b=i&&Math.floor(i.id/10)*10;return b&&eoSjMesh(b)?b:0};let eoLook=()=>{const i=eoWpId();return i?{ew:i}:{}};
const eoSjG={};
// Genggaman pedang pada titik v_l_weapon. Paksi soket kiri EO berbeza daripada soket kanan: bilah = -z soket kiri, terbitan daripada D.busur (y = -y soket, z = +z soket).
const EO_KIRI=new T3.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2);
function eoSjBahan(k){const t=new T3.TextureLoader().load('senjata/'+k+'.webp');t.flipY=false;t.encoding=T3.sRGBEncoding;t.wrapS=t.wrapT=T3.RepeatWrapping;t.anisotropy=4;return new T3.MeshStandardMaterial({map:t,metalness:.12,roughness:.62,alphaTest:.35,side:T3.DoubleSide})}
// mk: mesh yang sudah dipilih oleh eoSjPilih (eo-pakai.js): Soul atau mesh ikut jantina
function eoWpn(id,mk){const k=mk||eoSjMesh(id),H=k&&eoSjData(k);if(!H||H.busur)return null;let G=eoSjG[k];if(!G){const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,f=(a,q)=>Float32Array.from(a,v=>v/q),g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(f(new Int16Array(raw(H.pos)),32000/H.sc),3));g.setAttribute('normal',new T3.BufferAttribute(f(new Int8Array(raw(H.nor)),127),3));g.setAttribute('uv',new T3.BufferAttribute(f(new Int16Array(raw(H.uv)),32000/H.us),2));g.setIndex(new T3.BufferAttribute(new Uint16Array(raw(H.i)),1));G=eoSjG[k]={g,m:eoSjBahan(k)}}
 const m=new T3.Mesh(G.g,G.m);m.castShadow=true;m.name='eo-senjata';m.userData={eo:1,s:1,t:id/1e4|0};eoKilau(m,k);return m}
// Cahaya asal pada payung Thousand Faces (alat/muka_model.py): lapisan mesh dengan warna titik dan tekstur yang bergerak
const eoKlG={};
// Kesan cahaya asal pada Soul (alat/kesan_soul.py): bahagian mesh dan zarah dalam ruang soket senjata. Geometri dikongsi oleh semua pemakai Soul yang sama dan dikemas kini sekali bagi setiap bingkai kesan.
// Dimuat berasingan supaya watak tidak menunggu. Telefon: 12 bingkai sesaat.
const EOSL={},EOSV='attribute vec3 titik;attribute float al;attribute vec2 sudut;uniform float sk;uniform vec3 of;varying vec2 u;varying float a;void main(){u=uv;a=al;vec4 v=modelViewMatrix*vec4(titik*sk+of,1.);v.xy+=sudut*sk*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*v;}';
function eoSoulTiba(k,J){const q=EOSL[k]||={f:[]};q.siap=J;for(const f of q.f.splice(0))f()}
function eoSoulBina(J){const tx={},tek=f=>tx[f]||=(()=>{const t=new T3.TextureLoader().load(J.tx[f]);t.flipY=false;t.wrapS=t.wrapT=T3.RepeatWrapping;return t})();
 J.B=J.b.map(b=>{const g=new T3.BufferGeometry(),o={b,g};
  if(b.j==='zarah'){const m=b.nt/2,ix=new Uint16Array(m*6);for(let i=0;i<m;i++)ix.set([0,1,2,0,2,3].map(v=>v+i*4),i*6);o.d=b64(b.d,Int16Array);o.v=new Float32Array(m*12);o.a=new Float32Array(m*4);o.s=new Float32Array(m*8);o.uv=new Float32Array(m*8);g.setIndex(new T3.BufferAttribute(ix,1))}
  else{const v=b64(b.v,b.b8?Int8Array:Int16Array);o.src=Float32Array.from(v,x=>x*b.k);o.v=new Float32Array(b.nv*3);o.a=new Float32Array(b.nv).fill(1);o.s=new Float32Array(b.nv*2);o.uv=b64(b.uv,Float32Array);if(b.st||b.x)o.uv0=o.uv.slice();if(b.m)o.m=b64(b.m,Float32Array);g.setIndex(new T3.BufferAttribute(b64(b.i,Uint16Array),1))}
  for(const[n,a,w]of[['titik','v',3],['al','a',1],['sudut','s',2],['uv','uv',2]]){const t=new T3.BufferAttribute(o[a],w);t.setUsage(T3.DynamicDrawUsage);g.setAttribute(n,t)}
  const M={uniforms:{m:{value:tek(b.t)},had:{value:.004},sk:{value:b.sk},of:{value:new T3.Vector3(...J.off)}},vertexShader:EOSV,fragmentShader:KF(b.c),transparent:true,depthWrite:false,side:T3.DoubleSide};
  if(b.c==='biasa')M.blending=T3.NormalBlending;else{M.blending=T3.CustomBlending;M.blendSrc=b.c==='tambah'?T3.SrcAlphaFactor:b.c==='darab'?T3.DstColorFactor:T3.OneFactor;M.blendDst=T3.OneFactor;M.blendSrcAlpha=T3.ZeroFactor;M.blendDstAlpha=T3.OneFactor} // alfa kanvas tidak disentuh: potret Wardrobe lutsinar
  o.m3=new T3.ShaderMaterial(M);return o});
 J.f=-1;J.maju=()=>{const s=performance.now(),f=s/J.fi;if(J.t&&s-J.t<(FON?80:40))return;J.t=s;for(const o of J.B)kesanGerak(o,f/(o.b.lk||1))};J.maju();for(const k in J.b)delete J.b[k].v,delete J.b[k].uv}
function eoSoulKesan(m,k){const n=typeof EO_SOULK!=='undefined'&&EO_SOULK[k];if(!n||typeof kesanGerak!=='function')return;let q=EOSL[n]||={f:[]};
 const pasang=()=>{const J=q.siap;if(!J.B)eoSoulBina(J);const G=new T3.Group();G.name='eo-soul';G.matrixAutoUpdate=false;G.matrix.set(1,0,0,0,0,0,-1,0,0,-1,0,0,0,0,0,1);J.B.forEach((o,i)=>{const x=new T3.Mesh(o.g,o.m3);x.frustumCulled=false;x.renderOrder=3+i*.01;x.name='eo-kilau';if(!i)x.onBeforeRender=J.maju;G.add(x)});m.add(G)};
 if(q.siap)return pasang();q.f.push(pasang);if(q.m)return;q.m=1;let c=0;if(typeof DecompressionStream==='undefined')return; // WebView lama: Soul kekal tanpa cahaya
 const muat=()=>fetch('senjata/'+n+'s.bin').then(r=>{if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()}).then(J=>eoSoulTiba(n,J)).catch(()=>{if(c++<4)setTimeout(muat,3e3*c)});muat()}
function eoKilau(m,k){eoSoulKesan(m,k);if(!/^[12]401/.test(k)||typeof eoPakMuat!=='function')return;const H=eoPakMuat('senjata/'+k+'k');if(!H)return;
 const L=eoKlG[k]||=H.kilau.map(q=>{const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,f=(a,v)=>Float32Array.from(a,x=>x/v),g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(f(new Int16Array(raw(q.pos)),32000/q.sc),3));g.setAttribute('uv',new T3.BufferAttribute(f(new Int16Array(raw(q.uv)),32000/q.us),2));g.setAttribute('color',new T3.BufferAttribute(new Uint8Array(raw(q.c)),4,true));g.setIndex(new T3.BufferAttribute(new Uint16Array(raw(q.i)),1));
  return{g,q,m:new T3.MeshBasicMaterial({map:eoTeks('senjata/'+k+'k'+q.t),vertexColors:true,transparent:true,depthWrite:false,side:T3.DoubleSide,blending:q.a?T3.AdditiveBlending:T3.NormalBlending})}});
 for(const{g,q,m:b}of L){const x=new T3.Mesh(g,b);x.name='eo-kilau';x.renderOrder=2;if(q.s[0]||q.s[1])x.onBeforeRender=()=>{const t=performance.now()/1e3*30;b.map.offset.set(t*q.s[0]%1,t*q.s[1]%1);b.map.updateMatrix()};m.add(x)}}
// D: data gerakan (EOG), o.pole: tongkat. Titik (0,0,0) mesh ialah genggaman asal EO.
function eoPegang(r,M,D,m,o,gq){const by=r.hero.by,s=EO_SJ.S[r.hero.sx==='p'?'F':'M'];r.hand.visible=false;m.visible=gq<.5;
 if(r.wpn2)r.wpn2.visible=false;if(M.ride>.5&&M.tk!=='410'&&M.tk!=='440'&&!M.tser){const tk=m.userData.t===44,p=tk?by.Spine2:by.Hips;if(m.parent!==p)p.add(m);m.scale.setScalar(s);if(tk){m.position.set(.03,-.12,-.17);m.rotation.set(0,0,.55)}else{m.position.set(-.2,.06,-.02);m.rotation.set(-2.45,0,.18)}return}
 if(m.parent!==by.v_r_weapon)by.v_r_weapon.add(m);m.position.set(0,0,0);m.scale.setScalar(s);m.quaternion.copy(D.pedang)
 // cakar Vampire dipakai pada kedua-dua tangan: salinan mesh yang sama pada titik v_l_weapon
 if(m.userData.t===45){let k=r.wpn2;if(!k){k=r.wpn2=new T3.Mesh(m.geometry,m.material);k.castShadow=true;by.v_l_weapon.add(k);k.scale.set(s,s,s);k.quaternion.copy(D.busur).multiply(EO_KIRI);eoSoulKesan(k,r.sjm)}k.visible=m.visible}}
