// Pet kutip barang asal klien (FollowPetInfo.ini, 73 pet): mengikut pemain, berlari ke barang yang jatuh dan mengutipnya. Dimuat selepas eo-raksasa.js dan eo-kutip-data.js, sebelum skrip utama.
// Nama, model, saiz dan jarak kutip (PickRange 15 petak = 7.5 unit) daripada klien. Laju lari dan cara mengejar ialah nilai kita. Semua pet percuma dan tidak menambah stat.
// P.kutip: 1 = pet dipanggil. P.it.kp: nombor pet. Dalam simpanan watak (luar.kutip) kedua-duanya satu nombor: +nombor = dipanggil, -nombor = berehat, supaya server sedia ada tidak perlu diubah.
const KUTIP_JARAK=7.5,KUTIP_LAJU=9,KUTIP_ASAL=1;
const kutipNo=n=>Object.hasOwn(EO_KUTIP,Math.abs(+n))?Math.abs(+n):KUTIP_ASAL,kutipKod=()=>(P.kutip?1:-1)*kutipNo(P.it.kp);
function kutipMuat(s,n){if(n===''||n===0){s.kutip=0;return}s.kutip=+n<0?0:1;s.it.kp=kutipNo(n)}
const KT={x:0,y:0,t:0,mv:0,d:null,lama:0};
const kutipBoleh=d=>!d.off&&d.t>.8&&(d.g||P.bag.length<30)&&dist(d,P)<KUTIP_JARAK&&(typeof dropOk!=='function'||dropOk(d));
// Ikut tuan: berhenti dekat sasaran, lari jika jauh. Pulang 1 apabila sampai.
function kutipIkut(f,x,y,v,dt,had){const dx=x-f.x,dy=y-f.y,l=Math.hypot(dx,dy);if(l<had){f.mv=0;return 1}const s=Math.min(l,v*dt);f.x+=dx/l*s;f.y+=dy/l*s;f.mv=v>4?2:1;return l-s<had}
function kutipPet(dt){if(!P.kutip)return;KT.t+=dt;if(dist(KT,P)>12){KT.x=P.x+.8;KT.y=P.y+.8;KT.d=null}
 if(P.dead){KT.d=null;KT.mv=0;return}
 if(KT.d&&!kutipBoleh(KT.d))KT.d=null;
 if(!KT.d){let n=1e9;for(const d of drops)if(kutipBoleh(d)){const l=dist(d,KT);if(l<n){n=l;KT.d=d}}KT.lama=0}
 if(KT.d){KT.lama+=dt;if(kutipIkut(KT,KT.d.x,KT.d.y,KUTIP_LAJU,dt,.35)||KT.lama>2.5){const d=KT.d;KT.d=null;kutipBarang(d)}return}
 const l=dist(KT,P);if(l>1.5||KT.mv)kutipIkut(KT,P.x+.75,P.y+.75,Math.max(2.6,l*2.4),dt,.3)}
function kutipLukis(f,n,dt){const q=EO_KUTIP[n];if(!q)return;const r=rig('kutip'+n,f,()=>monRig(q[1]));place(r,f.x,f.y,0,0,dt);r.o.scale.setScalar(TG*BW/1.8*q[3]);if(!r.mesh)return;
 const C=EUM[r.eud].c,k=f.mv===2&&C.r?'r':f.mv?C.w?'w':'r':'i';if(C[k])euGerak(r,f.t,k,f.t%Math.max(.1,euT(r.eud,k)))}
function kutipSaya(dt){if(P.kutip)kutipLukis(KT,kutipNo(P.it.kp),dt)}
// Pemain lain: kunci meta "kt"
function kutipLain(q,dt){if(!q.kt||!EO_KUTIP[q.kt]||q.dead||!q.r?.o.visible)return;const f=q.kf||={x:q.x+.8,y:q.y+.8,t:Math.random()*5,mv:0};f.t+=dt;const l=dist(f,q);if(l>12){f.x=q.x+.8;f.y=q.y+.8}else if(l>1.5||f.mv)kutipIkut(f,q.x+.75,q.y+.75,Math.max(2.6,l*2.4),dt,.3);kutipLukis(f,q.kt,dt)}
