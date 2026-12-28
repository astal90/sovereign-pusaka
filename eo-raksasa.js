// Model monster dan tunggangan asal Chronicles (0.13, binaan ujian peribadi). Dimuat selepas eo-eudemon.js, eo-monster-data.js dan eo-tung-data.js, sebelum skrip utama.
// Fail mon/<rupa>.js datang daripada alat/mon_model.py dan alat/tung_model.py. Kelakuan monster ada dalam eo-monster.js.
const eoMonTiba=(id,H)=>eoEudTiba('m'+id,H);
function monRig(L){const o=new T3.Group(),body=new T3.Group(),r={o,body,eud:'m'+L,mon:1,B:[]};o.add(body);if(EUM[r.eud]?.g)euPasang(r);else{euRigTunggu.add(r);if(!EUM[r.eud])eoEudMuat(r.eud)}r.tex=EUM[r.eud]?.t||{};return r}
// ---------- Tunggangan: nama, rupa dan tinggi pelana daripada klien (mounttype.ini, Mount.ini). Laju dan harga ialah nilai ujian kita. ----------
const TUNG_LAMA={harimau:'t1072880'}; // tunggangan buatan sendiri yang dibuang -> tunggangan asal
{const a=animal;animal=function(k,s=1,u,rp){return Object.hasOwn(EO_TUNG,k)?Object.assign(monRig(EO_TUNG[k][1]),{pm:k,tung:1}):a(k,s,u,rp)}}
// Tempat duduk sebenar: titik v_mount dalam model ialah sendi pinggul penunggang. Permukaan pelana diukur sekali daripada model supaya pinggul tidak tenggelam dan kaki tidak menembusi badan.
// Badan penunggang guna gerakan menunggang asal klien (anim-tung.js, alat/tung_gerak.py). Pose kaki di bawah hanya untuk Star Guardian, yang tiada klip menunggang dalam klien.
const TUNG_UKUR=new Map();let TUNG_V,TUNG_W;
function tungUkur(m,k){const q=EO_TUNG[k];if(!q||!m.mesh)return null;let U=TUNG_UKUR.get(k);if(U)return U;
 const g=m.mesh.geometry,A=g.attributes.position,I=g.index,n=A.count,V=new Float32Array(n*3),v=new T3.Vector3();m.o.updateMatrixWorld(true);const inv=m.o.matrixWorld.clone().invert();
 for(let j=0;j<n;j++){v.fromBufferAttribute(A,j);m.mesh.boneTransform(j,v);v.applyMatrix4(m.mesh.matrixWorld).applyMatrix4(inv);V[j*3]=v.x;V[j*3+1]=v.y;V[j*3+2]=v.z}
 const vm=q[3]+.87,x0=q[4],z0=q[5],T=[];for(let i=0;i<I.count;i+=3){const a=I.getX(i)*3,b=I.getX(i+1)*3,c=I.getX(i+2)*3,X=[V[a],V[b],V[c]],Z=[V[a+2],V[b+2],V[c+2]];if(Math.min(...X)<x0+.9&&Math.max(...X)>x0-.9&&Math.min(...Z)<z0+.8&&Math.max(...Z)>z0-.4)T.push([a,b,c])}
 let kena=-1;const S=(x,z,had=vm+.12)=>{let h=-9;for(const[a,b,c]of T){const ax=V[a]-x,az=V[a+2]-z,bx=V[b]-x,bz=V[b+2]-z,cx=V[c]-x,cz=V[c+2]-z,w0=bx*cz-bz*cx,w1=cx*az-cz*ax,w2=ax*bz-az*bx,D=w0+w1+w2;if(!D||w0*D<0||w1*D<0||w2*D<0)continue;const y=(w0*V[a+1]+w1*V[b+1]+w2*V[c+1])/D;if(y>h&&y<had){h=y;kena=w0/D>.34?a/3:w1/D>.34?b/3:c/3}}return h};
 const h0=S(x0,z0),j=kena,duduk=vm-h0<.4;U={x:x0,z:z0,y:duduk?Math.max(vm,h0+.13):vm,j:h0>0?j:-1,y0:h0>0?V[j*3+1]:0,z1:h0>0?V[j*3+2]:0};
 const sisi=Math.min(S(x0+.3,z0+.1),S(x0-.3,z0+.1)),depan=S(x0,z0+.45);
 if(vm-h0>.7&&vm-h0<1.05||q[2]<vm-.3)U.kaki=[.05,0,0,0]; // berdiri
 else if(!duduk||sisi>h0-.1)U.kaki=depan>h0-.2?[.16,-1.42,-1.2,0]:[.16,-1.42,-.1,0]; // kerusi, dek atau tikar
 else{const L=.45,f=.7,F=(s,a)=>{const o=[];for(const t of[.45,.7,1])o.push([.1+L*t*Math.cos(f)*Math.sin(s),U.y-L*t*Math.cos(f)*Math.cos(s),L*t*Math.sin(f)]);if(a!==undefined){const k=o.pop();o.length=0;for(const t of[.35,.7,1])o.push([k[0]-L*t*Math.sin(a),k[1]-L*t*Math.cos(a),k[2]-L*t*.25])}return o.every(([x,y,z])=>y>S(x0+x,z0+z)+.05&&y>S(x0-x,z0+z)+.05)};
  let s=.3,a=.1;while(s<1.3&&!F(s))s+=.05;while(a>-.45&&!F(s,a))a-=.05;U.kaki=[s,-f,.25,a]}
 TUNG_UKUR.set(k,U);return U}
const tungKaki=(m,k)=>tungUkur(m,k)?.kaki||[.46,-.78,.3,.1];
// Dipanggil selepas pose dan saiz penunggang siap: sendi pinggul diletak tepat pada tempat duduk dan mengikut gerakan pelana
function tungDuduk(r,m,k){const U=tungUkur(m,k),H=r.hero?.by?.Hips;if(!U||!H)return;TUNG_V||=new T3.Vector3();TUNG_W||=new T3.Vector3();const s=m.o.scale.x;let dy=0,dz=0;if(U.j>=0){const v=TUNG_V.fromBufferAttribute(m.mesh.geometry.attributes.position,U.j);m.o.updateMatrixWorld(true);m.mesh.boneTransform(U.j,v);v.applyMatrix4(m.mesh.matrixWorld);m.o.worldToLocal(v);dy=v.y-U.y0;dz=v.z-U.z1}
 const t=TUNG_V.set(U.x,U.y+dy,U.z+dz);m.o.localToWorld(t);H.getWorldPosition(TUNG_W);r.o.position.add(t).sub(TUNG_W);r.duduk=t.y-m.o.position.y+1.02*s}
// ---------- Tempat muncul monster Cronus: satu objek bagi setiap tempat (nombor tempat sama dengan server) ----------
const MON_L=6; // jejari merayau dari tempat asal, unit game
function monBaru(i){const[k,x,y]=EO_MONS[i],[n,L,zm,lv,hp,fam,kl,h]=EO_MON[k],m=Math.max(1,Math.round(hp*bal('mon.hp'))),t=h*zm;return{slot:i,jenis:k,k:fam,n,rupa:L,zm,lv,el:kl===2,ketua:kl===3,tg:t,hh:Math.max(45,t*52),hw:Math.max(28,t*17),rd:Math.min(1.2,t*.22),x,y,hx:x,hy:y,hp:m,max:m,agg:lv>=bal('mon.agro')?1:0,agg0:lv>=bal('mon.agro')?1:0,cd:rand(0,1),t:rand(0,9),an:0,mv:0,hit:0,stun:0,face:1,kl:'i',kt:0,gen:0}}
const eoMonMuncul=()=>typeof BAL_MED==='undefined'?[]:monNo().map(monBaru);
// Nombor tempat bagi zon semasa. EO_MONS menyimpan semua map; tempat tanpa nama zon ialah Cronus.
const MONI={};EO_MONS.forEach((m,i)=>(MONI[m[3]||'cronus']||=[]).push(i));
const monNo=()=>MONI[z]||[];
