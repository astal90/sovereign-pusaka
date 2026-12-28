// Forging Center: Divine Forging, Divine Bonus Level, Talisman, Smelt & Infuse dan Reforge.
// Jadual datang daripada klien (eo-tempa-data.js); peluang Smelt daripada skrip pelayan asal (cq_action 10006810 hingga 10007914). Angka bertanda OURS dalam Game Balance ialah cadangan kita.
// Medan tambahan pada alat: d = Divine Bonus Level, x = kemajuannya, a = level Anima, el = {unsur: nilai}, rf = {u, q, n} semasa Reforge. e.tal = {jenis: {s: bintang, x: EXP}}.
// Semua peraturan di sini diulang dalam alat/sql/tempa.sql; server yang menentukan hasil sebenar.
const TEAR=1037200,ORIGIN=1042163,ORACLE={1037210:1,1037270:5,1037271:10,1037272:25,1042068:50},GENESIS={1037231:20,1037232:60,1037233:180},TALID={1:1110010,2:1110110,3:1110210},SOULID=n=>1700630+n*1e3,
 EOUN={tanah:'Earth',air:'Water',api:'Fire',angin:'Wind'},
 // level selepas lompatan jarang (0.6% dan 0.4%) bagi Smelt level 1 hingga 12
 SMUP=[[7,9],[8,10],[9,11],[10,12],[11,13],[12,14],[13,15],[14,16],[15,17],[16,17],[16,17],[17,18]];
const eoDewa=i=>eoQ(i)>4,eoTal=(e,j)=>e.tal?.[j],eoTalNilai=(e,j)=>{const t=eoTal(e,j);return t?EOTAL[TALID[j]][1][t.s][2]:0};
// Jumlah Divine Bonus Level enam alat: baris tertinggi yang dicapai
const eoJumlahDewaN=e=>EOSLOT.reduce((a,s)=>a+(e.eq[s]?.d||0),0),eoJumlahDewa=e=>{const n=eoJumlahDewaN(e);return EODJ.findLast(v=>v[0]<=n)};
const eoLangkahBP=i=>(i.d||0)<9?0:EODB.findLast(v=>v[0]<i.d||v[0]===i.d&&v[1]<=(i.x||0))?.[2]||0;
const eoTempaBP=e=>EOSLOT.reduce((a,s)=>{const i=e.eq[s];return i?a+(i.a?EOSO[i.a-1][0]:0)+eoLangkahBP(i):a},0)+(eoJumlahDewa(e)?.[1]||0)+eoTalNilai(e,3);
// Serangan unsur: Thunder memakai nilai tertinggi (teks klien)
const eoUnsurN=(e,u)=>{const n={tanah:0,air:0,api:0,angin:0};for(const s of EOSLOT){const v=e.eq[s]?.el;for(const k in v)n[k]+=v[k]}return u==='petir'?Math.max(...Object.values(n)):n[u]||0};
const eoUnsur=u=>{const e=P?.it?.eo&&eo();return e?1+eoUnsurN(e,u)*bal('forge.rf.pet'):1};
const eoTempaAda=()=>!(typeof CUS!=='undefined'&&CUS.on)||!!CUS.w?.tempa; // server lama (sebelum V7.5) belum mengenali bahagian ini
// Nilai unsur baru: julatnya cadangan kita (Game Balance)
const eoUnsurBaru=()=>{const a=bal('forge.rf.min'),b=Math.max(a,bal('forge.rf.max'));return a+Math.floor(eoRawak()*(b-a+1))};
const eoAda=(e,id,n)=>eoJika((e.it[id]||0)>=n,'You need '+n+' '+EOI[id][0]);
// Oracle Stone satu demi satu: baki kemajuan dibawa ke level berikutnya
function eoOracle(d,x,unit){let guna=0;while(unit>guna&&d<9){x+=bal('forge.oracle.'+d);guna++;if(x>=1e4){d++;x=d<9?x-1e4:0}}return[d,x,guna]}
function eoTalNaik(j,s,x,exp){const T=EOTAL[TALID[j]][1];x+=exp;while(s<12&&x>=T[s][0]){x-=T[s][0];s++}return[s,s<12?x:0]}
// Jumlah EXP lagi sehingga bintang tertinggi
const eoTalBaki=(j,t)=>{const T=EOTAL[TALID[j]][1];let n=-t.x;for(let s=t.s;s<12;s++)n+=T[s][0];return n},eoTalBahan=(j,id)=>GENESIS[id]||(+id===TALID[j]?EOTAL[id][1][0][1]:0); // jenis yang sama sahaja (teks klien)
// Compose: cq_fusionstone (hasil: [bahan, bilangan])
const CANTUM={[SVS]:[VS,15],[SYS]:[YS,30],[SRS]:[RS,20],1038200:[1038190,30],1038230:[1038220,30],1038290:[1038280,30],1038320:[1038310,30]};
const TEMPA_BUAT={
 dewa(e,{k}){const i=eoCari(e,k),q=eoQ(i);eoJika(bal('forge.on.divine'),EO_TUTUP);eoJika(!i.rf,EO_RF);eoJika(q>=4,'Raise this item to Super quality first.');eoJika(q<7,'This item already has the highest Divine quality.');eoJika(P.lv>=bal('forge.divine.lv'),'Requires level '+bal('forge.divine.lv'));eoGuna(e,TEAR);if(eoRawak()<bal('forge.divine.'+(q+1))){i.id++;let m='';if(eoRawak()<bal('forge.rf.el')){const u=Object.keys(EOUN)[Math.floor(eoRawak()*4)],n=eoUnsurBaru();i.el={...i.el,[u]:Math.max(i.el?.[u]||0,n)};m=', '+EOUN[u]+' Attack +'+i.el[u]}return[1,'Success! '+eoNama(i)+m]}return[0,'Failed. The God Tear was used, the item is unchanged.']},
 dbonus(e,{k,id,n}){const i=eoCari(e,k);id=+id;eoJika(bal('forge.on.dbonus'),EO_TUTUP);eoJika(!i.rf,EO_RF);eoJika(eoDewa(i)&&i.p===12,'Only the +12 Divine Equipment can be upgraded the Divine Bonus Level.');eoJika(Number.isInteger(n)&&n>0&&n<=99,'Invalid quantity');const d=i.d||0,x=i.x||0;eoJika(d<12,'The Divine Bonus Level has reached the highest.');
  if(d<9){const m=ORACLE[id];eoJika(m,'Put in an Oracle Stone.');let[a,b,g]=eoOracle(d,x,n*m);const h=Math.ceil(g/m);eoGuna(e,id,h);i.d=a;i.x=b;return[1,a>d?'Divine Bonus Level +'+a+'!':'Divine Bonus Progress: '+enNo(b/100)+'%']}
  const[B,b,l]=EODL[d-9];eoJika(B.includes(id),'Put in a Competitive Oracle Sacred Stone for this level.');eoGuna(e,id,b);i.d=d;i.x=x+1;if(i.x>=l){i.d++;i.x=0}return[1,i.d>d?'Divine Bonus Level +'+i.d+'!':'Step '+i.x+' of '+l+' completed']},
 tal_pakai(e,{id}){const j=EOTAL[id]?.[0];eoJika(bal('forge.on.talisman'),EO_TUTUP);eoJika(j,'Input your Talisman.');e.tal??={};eoJika(!e.tal[j],'You already wear this Talisman. Use it as a material instead.');eoGuna(e,id);e.tal[j]={s:0,x:0};return[1,EOI[id][0]+' equipped']},
 tal_naik(e,{j,id,n}){eoJika(bal('forge.on.talisman'),EO_TUTUP);const t=eoTal(e,j),b=eoTalBahan(j,id);eoJika(t,'Input your Talisman.');eoJika(b,'Please put in a Talisman of the same type or a Genesis Stone.');eoJika(t.s<12,'This Talisman already has 12 stars.');eoJika(Number.isInteger(n)&&n>0&&n<=99,'Invalid quantity');n=Math.min(n,Math.ceil(eoTalBaki(j,t)/b));eoGuna(e,id,n);const s=t.s;[t.s,t.x]=eoTalNaik(j,t.s,t.x,b*n);return[1,t.s>s?'Bonus Star! '+EOI[TALID[j]][0]+' now has '+t.s+' stars':'Star EXP +'+enNo(b*n)]},
 lebur(e,{l}){eoJika(bal('forge.on.smelt'),EO_TUTUP);eoJika(Number.isInteger(l)&&l>0&&l<18,'This Anima cannot be smelted.');eoGuna(e,SOULID(l),2);let h=0;if(l>12)h=l+1;else{let r=eoRawak();for(const[k,v]of[['fail',0],['same',l],['up1',l+1],['up2',l+2],['up6',SMUP[l-1][0]],['',SMUP[l-1][1]]]){h=v;const c=k?bal('forge.smelt.'+k):1;if(r<c)break;r-=c}}if(!h)return[0,'Smelting failed. Both Animae were consumed.'];eoBeri(e,SOULID(h));return h>l?[1,'Success! '+EOI[SOULID(h)][0]]:[0,'Smelting failed. One Anima was consumed.']},
 pecah(e,{l}){eoJika(bal('forge.on.smelt'),EO_TUTUP);eoJika(Number.isInteger(l)&&l>1&&l<19,'This Anima cannot be broken.');eoGuna(e,SOULID(l));eoBeri(e,SOULID(l-1),2);return[1,'You received 2 '+EOI[SOULID(l-1)][0]]},
 tanam(e,{k,l}){const i=eoCari(e,k);eoJika(bal('forge.on.smelt'),EO_TUTUP);eoJika(!eoAsasi(i),EO_ASASI);eoJika(!i.a,'This equipment has been infused with an Anima. You can extract to retrieve the Anima.');eoJika(Number.isInteger(l)&&l>0&&l<19,'Only allow Anima.');eoGuna(e,SOULID(l));i.a=l;return[1,'Successfully infused the Anima!']},
 cabut(e,{k}){const i=eoCari(e,k);eoJika(i.a,'This equipment has no Anima.');eoBeri(e,SOULID(i.a));delete i.a;return[1,'Successfully extracted the Anima!']},
 cantum(e,{id,n,beli}){const c=CANTUM[id];eoJika(c,'Unknown item');eoJika(Number.isInteger(n)&&n>0&&n<=99,'Invalid quantity');const u=c[1]*n,k=Math.max(0,u-(e.it[c[0]]||0));if(k){eoJika(beli,'You need '+u+' '+EOI[c[0]][0]);const h=eoHargaMall(c[0],'ep')*k;eoJika(e.ep>=h,'Not enough EP');e.ep-=h;eoBeri(e,c[0],k)}eoGuna(e,c[0],u);eoBeri(e,id,n);return[1,n+' '+EOI[id][0]+' composed']},
 rf_mula(e,{k,u}){const i=eoCari(e,k);eoJika(bal('forge.on.reforge'),EO_TUTUP);eoJika(!i.rf,EO_RF);eoJika(eoQ(i)>5,'Only Divine Elite equipment and above can be reforged.');eoJika(EOUN[u],'Please select the special attribute you want to forge first');eoGuna(e,ORIGIN);i.rf={u,q:0,n:0};return[1,'The reforging has started. The original attributes stay.']},
 rf_naik(e,{k}){const i=eoCari(e,k),r=i.rf;eoJika(bal('forge.on.reforge'),EO_TUTUP);eoJika(r,'Please reset the quality of the equipment before doing this');eoJika(r.q<eoQ(i),'The quality of equipment reforging has reached the limit.');if(r.q<4){eoGuna(e,RS);r.q++;return[1,'Reforging quality: '+EOQN[r.q]]}eoGuna(e,TEAR);if(eoRawak()>=bal('forge.rf.'+(r.q+1)))return[0,'Failed. The God Tear was used, the item is unchanged.'];r.q++;if(eoRawak()<bal('forge.rf.el'))r.n=Math.max(r.n,eoUnsurBaru());return[1,'Reforging quality: '+EOQN[r.q]+(r.n?', '+EOUN[r.u]+' Attack +'+r.n:'')]},
 rf_pilih(e,{k,baru}){const i=eoCari(e,k),r=i.rf;eoJika(r,'Please reset the quality of the equipment before doing this');if(baru){eoJika(r.q>=eoQ(i)&&r.n>0,'The reforging has no special attribute to keep yet.');i.el={[r.u]:r.n}}delete i.rf;return[1,baru?'The reforged attribute was saved.':'The original attributes were restored.']}
};
const EO_TUTUP='This part of the Forging Center is not open yet.';
let eoTempaTx=(t,a,tok)=>eoTx('Forging Center',tok,e=>TEMPA_BUAT[t](e,a));
eoTempaTx=cuPilih(eoTempaTx,(t,a)=>eoTempaAda()?cuTx(t,a):CU_LAMA7);
