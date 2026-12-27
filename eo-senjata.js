// Senjata 3D asal EO di tangan watak (binaan ujian). Data: senjata-eo.js (alat/senjata_eo.py), dimuat sebelum fail ini.
// Pedang dan tongkat duduk pada titik v_r_weapon rangka EO, jadi ia mengikut gerakan tangan setiap bingkai. Busur memakai tulang dan klip busur EO (eoAks dalam index.html).
const eoSjMesh=id=>typeof EO_SJ!=='undefined'&&Object.hasOwn(EO_SJ.peta,id)?EO_SJ.peta[id]:0;
const eoWpId=()=>{const i=P?.it?.eo&&eo().eq.weapon,b=i&&Math.floor(i.id/10)*10;return b&&eoSjMesh(b)?b:0};let eoLook=()=>{const i=eoWpId();return i?{ew:i}:{}};
const eoSjG={};
// Genggaman pedang pada titik v_l_weapon. Paksi soket kiri EO berbeza daripada soket kanan: bilah = -z soket kiri, terbitan daripada D.busur (y = -y soket, z = +z soket).
const EO_KIRI=new T3.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2);
function eoSjBahan(k){const t=new T3.TextureLoader().load('senjata/'+k+'.webp');t.flipY=false;t.encoding=T3.sRGBEncoding;t.wrapS=t.wrapT=T3.RepeatWrapping;t.anisotropy=4;return new T3.MeshStandardMaterial({map:t,metalness:.12,roughness:.62,alphaTest:.35,side:T3.DoubleSide,color:new T3.Color(1,.97,.93),emissive:new T3.Color(.1,.1,.1),emissiveMap:t})}
// mk: mesh yang sudah dipilih oleh eoSjPilih (eo-pakai.js): Soul atau mesh ikut jantina
function eoWpn(id,mk){const k=mk||eoSjMesh(id),H=k&&eoSjData(k);if(!H||H.busur)return null;let G=eoSjG[k];if(!G){const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,f=(a,q)=>Float32Array.from(a,v=>v/q),g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(f(new Int16Array(raw(H.pos)),32000/H.sc),3));g.setAttribute('normal',new T3.BufferAttribute(f(new Int8Array(raw(H.nor)),127),3));g.setAttribute('uv',new T3.BufferAttribute(f(new Int16Array(raw(H.uv)),32000/H.us),2));g.setIndex(new T3.BufferAttribute(new Uint16Array(raw(H.i)),1));G=eoSjG[k]={g,m:eoSjBahan(k)}}
 const m=new T3.Mesh(G.g,G.m);m.castShadow=true;m.name='eo-senjata';m.userData={eo:1,s:1,t:id/1e4|0};eoKilau(m,k);return m}
// Cahaya asal pada payung Thousand Faces (alat/muka_model.py): lapisan mesh dengan warna titik dan tekstur yang bergerak
const eoKlG={};
function eoKilau(m,k){if(!/^[12]401/.test(k)||typeof eoPakMuat!=='function')return;const H=eoPakMuat('senjata/'+k+'k');if(!H)return;
 const L=eoKlG[k]||=H.kilau.map(q=>{const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,f=(a,v)=>Float32Array.from(a,x=>x/v),g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(f(new Int16Array(raw(q.pos)),32000/q.sc),3));g.setAttribute('uv',new T3.BufferAttribute(f(new Int16Array(raw(q.uv)),32000/q.us),2));g.setAttribute('color',new T3.BufferAttribute(new Uint8Array(raw(q.c)),4,true));g.setIndex(new T3.BufferAttribute(new Uint16Array(raw(q.i)),1));
  return{g,q,m:new T3.MeshBasicMaterial({map:eoTeks('senjata/'+k+'k'+q.t),vertexColors:true,transparent:true,depthWrite:false,side:T3.DoubleSide,blending:q.a?T3.AdditiveBlending:T3.NormalBlending})}});
 for(const{g,q,m:b}of L){const x=new T3.Mesh(g,b);x.name='eo-kilau';x.renderOrder=2;if(q.s[0]||q.s[1])x.onBeforeRender=()=>{const t=performance.now()/1e3*30;b.map.offset.set(t*q.s[0]%1,t*q.s[1]%1);b.map.updateMatrix()};m.add(x)}}
// D: data gerakan (EOG), o.pole: tongkat. Titik (0,0,0) mesh ialah genggaman asal EO.
function eoPegang(r,M,D,m,o,gq){const by=r.hero.by,s=EO_SJ.S[r.hero.sx==='p'?'F':'M'];r.hand.visible=false;m.visible=gq<.5;
 if(r.wpn2)r.wpn2.visible=false;if(M.ride>.5&&M.tk!=='410'&&M.tk!=='440'){const tk=m.userData.t===44,p=tk?by.Spine2:by.Hips;if(m.parent!==p)p.add(m);m.scale.setScalar(s);if(tk){m.position.set(.03,-.12,-.17);m.rotation.set(0,0,.55)}else{m.position.set(-.2,.06,-.02);m.rotation.set(-2.45,0,.18)}return}
 if(m.parent!==by.v_r_weapon)by.v_r_weapon.add(m);m.position.set(0,0,0);m.scale.setScalar(s);m.quaternion.copy(D.pedang)
 // cakar Vampire dipakai pada kedua-dua tangan: salinan mesh yang sama pada titik v_l_weapon
 if(m.userData.t===45){let k=r.wpn2;if(!k){k=r.wpn2=new T3.Mesh(m.geometry,m.material);k.castShadow=true;by.v_l_weapon.add(k);k.scale.set(s,s,s);k.quaternion.copy(D.busur).multiply(EO_KIRI)}k.visible=m.visible}}
