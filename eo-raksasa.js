// Model monster dan tunggangan asal Chronicles (0.13, binaan ujian peribadi). Dimuat selepas eo-eudemon.js, eo-monster-data.js dan eo-tung-data.js, sebelum skrip utama.
// Fail mon/<rupa>.js datang daripada alat/mon_model.py dan alat/tung_model.py. Kelakuan monster ada dalam eo-monster.js.
const eoMonTiba=(id,H)=>eoEudTiba('m'+id,H);
function monRig(L){const o=new T3.Group(),body=new T3.Group(),r={o,body,eud:'m'+L,mon:1,B:[]};o.add(body);if(EUM[r.eud]?.g)euPasang(r);else{euRigTunggu.add(r);if(!EUM[r.eud])eoEudMuat(r.eud)}r.tex=EUM[r.eud]?.t||{};return r}
// ---------- Tunggangan: nama, rupa dan tinggi pelana daripada klien (mounttype.ini, Mount.ini). Laju dan harga ialah nilai ujian kita. ----------
const TUNG_LAMA={harimau:'t1072880'}; // tunggangan buatan sendiri yang dibuang -> tunggangan asal
{const a=animal;animal=function(k,s=1,u){return Object.hasOwn(EO_TUNG,k)?Object.assign(monRig(EO_TUNG[k][1]),{pm:k,tung:1}):a(k,s,u)}}
// Tempat duduk sebenar (titik v_mount model): penunggang dialih ke sisi dan ke depan mengikut arah tunggangan. Kereta dan kapal duduknya bukan di tengah.
function tungAnjak(r,m,k){const q=EO_TUNG[k];if(!q)return;const s=TG*BW/1.8,c=Math.cos(m.yaw),n=Math.sin(m.yaw);r.o.position.x+=(q[4]*c+q[5]*n)*s;r.o.position.z+=(q[5]*c-q[4]*n)*s}
// ---------- Tempat muncul monster Cronus: satu objek bagi setiap tempat (nombor tempat sama dengan server) ----------
const MON_L=6; // jejari merayau dari tempat asal, unit game
function monBaru(i){const[k,x,y]=EO_MONS[i],[n,L,zm,lv,hp,fam,kl,h]=EO_MON[k],m=Math.max(1,Math.round(hp*bal('mon.hp'))),t=h*zm;return{slot:i,jenis:k,k:fam,n,rupa:L,zm,lv,el:kl===2,ketua:kl===3,tg:t,hh:Math.max(45,t*52),hw:Math.max(28,t*17),rd:Math.min(1.2,t*.22),x,y,hx:x,hy:y,hp:m,max:m,agg:lv>=bal('mon.agro')?1:0,agg0:lv>=bal('mon.agro')?1:0,cd:rand(0,1),t:rand(0,9),an:0,mv:0,hit:0,stun:0,face:1,kl:'i',kt:0,gen:0}}
const eoMonMuncul=()=>typeof BAL_MED==='undefined'?[]:EO_MONS.map((_,i)=>monBaru(i));
