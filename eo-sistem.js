// Sistem EO (binaan ujian peribadi): peralatan, tempa, gem, kedai NPC, Mall, gudang, buruan dan BP.
// Nombor item datang dari eo-data.js (klien EO). Semua angka balancing datang dari eo-balance.js (nilai ujian sementara, bukan formula asal EO).
// Seluruh keadaan disimpan dalam P.it.eo supaya game awam, yang menyalin P.it bulat-bulat, tidak memadamnya.
const EO_CFG={
 get skala(){return bal('stat.scale')},beg:40,get gudang(){return bal('store.slots')},get gudangTambah(){return bal('store.add')},get gudangMaks(){return bal('store.max')},get gudangEP(){return bal('store.ep')},
 get jual(){return bal('price.sell')},get epMisi(){return bal('ep.quest')},get epRaja(){return bal('ep.king')},get epHarian(){return bal('ep.daily')},get kristal(){return bal('pet.crystal')},
 buru:{get n(){return bal('hunt.count')},get maks(){return bal('hunt.active')},get sehari(){return bal('hunt.daily')},ep:lv=>Math.floor(bal('hunt.ep')+Math.floor(lv/10)*bal('hunt.epLv')),emas:lv=>Math.round((4+lv*3)*bal('hunt.gold')),exp:lv=>Math.round((10+lv*8)*bal('hunt.exp'))},
 elak:v=>Math.min(bal('stat.dodgeMax'),v/(v+bal('stat.dodgeHalf')))};
const EOSLOT=['weapon','helmet','necklace','armor','bracelet','boots'],EOSN={weapon:'Weapon',helmet:'Helmet',necklace:'Necklace',armor:'Armor',bracelet:'Bracelet',boots:'Boots'},
 EOQN=['Normal','Refined','Unique','Elite','Super','Divine Unique','Divine Elite','Divine Super'],EOQC=['#e8e4da','#7fd99a','#6fb7f2','#d58af2','#ffc65a','#ff9d4d','#ff7a45','#ff5a4a'],EOGN=[EO_CFG.beg];
// Gem: [jenis, nilai, slot yang dibenarkan] ikut keterangan item dalam klien
const EOGEM={1038190:['atk',.1],1038200:['atk',.2],1038220:['dmg',.1],1038230:['dmg',.15],1038280:['exp',.15],1038290:['exp',.25],1038310:['hp',.1],1038320:['hp',.15]},
 EOGS={atk:['weapon','necklace','boots'],dmg:['helmet','armor'],exp:['weapon','bracelet','boots'],hp:['bracelet']};
const YS=1037150,SYS=1037159,RS=1037160,SRS=1037169,VS=1037170,SVS=1037179,SCRAP=1020126,DEXP=810008,BLESS=810010,KRIS=500002,CLOVER=810007,HPP=729215,MPP=729216,TP=1020010,RTP=1020040,BOLA=723003,BOLAP=500001,PEKO=815011,TELO='1071990';
const eoUb=id=>id>=1010000&&id<1012000;
// ---------- Keadaan ----------
const eoBaru=()=>({v:1,n:0,ep:0,eq:{},bag:[],it:{},wh:{items:[],it:{},gold:0,slots:EO_CFG.gudang},hunt:{},hari:{},buff:{},log:[],rec:[],kn:{}});
const eoSah=new WeakSet(),eoItemSah=i=>i&&EOQ[Math.floor(i.id/10)*10]&&EOQ[Math.floor(i.id/10)*10][5][i.id%10]&&Number.isInteger(i.p??0)&&i.p>=0&&i.p<=12;
// Simpanan diperiksa sekali selepas dimuat: medan yang hilang diisi, barang dengan ID tidak dikenali tidak dipakai supaya permainan tidak terhenti.
function eo(){let d=P.it.eo;if(d&&eoSah.has(d))return d;if(!d||d.v!==1)d=P.it.eo=eoBaru();else{const b=eoBaru();for(const k in b)if(typeof d[k]!==typeof b[k]||d[k]===null)d[k]=b[k];for(const s in d.eq)if(!eoItemSah(d.eq[s])||EOQ[Math.floor(d.eq[s].id/10)*10][1]!==s)delete d.eq[s];d.bag=(Array.isArray(d.bag)?d.bag:[]).filter(eoItemSah);for(const i of[...d.bag,...Object.values(d.eq)])i.g=(Array.isArray(i.g)?i.g:[]).map(g=>EOGEM[g]?g:0)}eoSah.add(d);return d}
let eoHari=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
// Peralatan permulaan (siri 300 klien) hanya ada kualiti Normal: tidak boleh ditempa, dinaikkan atau disoket
const EO_ASASI='Basic starter equipment cannot be upgraded. Get normal equipment first.',eoAsasi=i=>EOQ[Math.floor(i.id/10)*10][5].length<2;
const EO_RF='Finish or cancel the reforging of this item first.';
const eoAsas=i=>EOQ[Math.floor(i.id/10)*10],eoQ=i=>i.id%10,eoNama=i=>eoAsas(i)[0]+(eoQ(i)?' ('+EOQN[eoQ(i)]+')':'')+(i.p?' +'+i.p:'')+(i.d?' (Bonus +'+i.d+')':''),eoIkon=id=>'e:'+((EOQ[Math.floor(id/10)*10]||[])[7]??EOI[id]?.[7]??0);
// stat satu barang, sudah termasuk bonus +N, dalam unit EO: [atk min, maks, def, matk, mdef, elak, tepat, hp, mp]
function eoStat(i){const b=eoAsas(i)[5][eoQ(i)].slice(),a=i.p&&EOA[Math.floor(i.id/10)*10]?.[i.p-1];if(a){const m=1+(i.a?EOSO[i.a-1][1]/100:0);a.forEach((v,k)=>b[k]+=Math.round(v*m))}if(i.d)EODA[Math.floor(i.id/10)*10]?.[i.d-1].forEach((v,k)=>b[k]+=v);return b}
// Peralatan Thousand Faces: klien hanya ada 5 peringkat, jadi barang Lv 1 sekuat senjata Lv 40 class lain. Peraturan kita: kesannya bermula setara class lain pada level barang itu dan penuh sebelum peringkat seterusnya.
const TF_MULA=[.12,.62,.76,1,1];
function tfKuasa(i,lv=P.lv){const b=Math.floor(i.id/10)*10,q=EOQ[b];if(q?.[2]!=='thousandfaces')return 1;const a=TF_MULA[b%1000/10]??1,n=EOF[b/1e3|0].map(j=>EOQ[j][3]).find(l=>l>q[3]),m=n?a+(1-a)*Math.max(0,Math.min(1,(lv-q[3])/Math.max(1,n-1-q[3]))):1;return 1-(1-m)*bal('gear.tf')}
const eoSerang=i=>{const s=eoStat(i);return EOK_MAGIK[P.cls]?s[3]:(s[0]+s[1])/2};
function eoJumlah(){const t={atk:0,def:0,mdef:0,elak:0,hp:0,mp:0,g:{atk:0,dmg:0,exp:0,hp:0},wpn:0},e=P?.it?.eo&&eo();if(!e)return t;for(const s in e.eq){const i=e.eq[s];if(!i)continue;const f=tfKuasa(i),v=eoStat(i).map(x=>x*f);if(s==='weapon')t.wpn=eoSerang(i)*f;else t.atk+=eoSerang(i)*f;t.def+=v[2];t.mdef+=v[4];t.elak+=v[5];t.hp+=v[7];t.mp+=v[8];for(const g of i.g||[])if(EOGEM[g])t.g[EOGEM[g][0]]+=EOGEM[g][1]}const j=eoJumlahDewa(e);if(j){t.hp+=j[3];t.atk+=EOK_MAGIK[P.cls]?j[5]:j[4]}t.atk+=eoTalNilai(e,1);t.def+=eoTalNilai(e,2);t.mdef+=eoTalNilai(e,2);return t}
// Dipanggil dari stats() sebelum gabung, skill dan mount.
function eoTambah(s){const t=eoJumlah(),k=EO_CFG.skala;s.atk+=t.atk*k+t.wpn*k;s.def+=t.def*k;s.hp+=t.hp*k;s.mp+=t.mp*k;s.eoM=(t.mdef-t.def)*k;s.atk*=1+t.g.atk;s.hp*=1+t.g.hp;s.eoD=1-Math.min(bal('stat.dmgMax'),t.g.dmg);s.eoE=EO_CFG.elak(t.elak)}
const eoAktif=k=>(P?.it?.eo?.buff?.[k]||0)>Date.now();
const eoExp=()=>(1+eoJumlah().g.exp+(eoAktif('bless')?bal('buff.bless'):0)+kstNilai('exp'))*(eoAktif('dexp')?bal('buff.dexp'):1)*bal('rate.exp');
// BP: level, kualiti, +N, bintang Eudemon yang dipanggil dan Knight (eo-ksatria.js), setiap satu dengan pekali dalam Game Balance
const eoBP=()=>{const e=P?.it?.eo&&eo();return Math.floor(P.lv*bal('bp.level')+(e?EOSLOT.reduce((a,s)=>a+(e.eq[s]?eoQ(e.eq[s])*bal('bp.quality')+(e.eq[s].p||0)*bal('bp.bonus'):0),0):0)+P.pets.reduce((a,q)=>a+(P.on.includes(q.id)?petBintang(q):0),0)*bal('bp.pet')+P.pets.reduce((a,q)=>a+(P.on.includes(q.id)?gfN(q,'bp'):0),0)+kstBP()+(e?eoTempaBP(e):0)+1e-6)};
// ---------- Transaksi ----------
// Semua perubahan nilai melalui eoTx: semak token (tekan dua kali tidak dikira dua kali), jalankan, semak baki, simpan. Ralat apa pun mengembalikan keadaan asal.
const eoJika=(ok,m)=>{if(!ok){const e=new Error(m);e.eo=1;throw e}};
function eoTx(nama,tok,f){const e=eo();if(tok!=null&&tok!==e.n)return{ok:0,m:'This action was already processed.'};
 const g0=P.gold,simpanan=JSON.stringify([P.it,P.eq,P.bag,P.eq2,P.telur]),pt=P.pets.slice(),pj=JSON.stringify(P.pets),on=P.on.slice();
 try{const m=f(e);const d=eo();eoJika(Number.isFinite(P.gold)&&P.gold>=0,'Not enough gold');eoJika(Number.isInteger(d.ep)&&d.ep>=0,'Not enough EP');eoJika(d.bag.length<=EO_CFG.beg,'Your gear bag is full');eoJika(d.wh.items.length<=d.wh.slots,'Your warehouse is full. Unable to deposit more items.');for(const q of[d.it,d.wh.it])for(const k in q){eoJika(Number.isInteger(q[k])&&q[k]>=0,'Not enough items');if(!q[k])delete q[k]}
  d.n++;if(nama){d.log.unshift([Date.now(),nama]);d.log.length=Math.min(d.log.length,30)}save();return{ok:1,m}}
 catch(x){P.gold=g0;[P.it,P.eq,P.bag,P.eq2,P.telur]=JSON.parse(simpanan);P.pets=pt;P.on=on;JSON.parse(pj).forEach((o,i)=>{for(const k in pt[i])delete pt[i][k];Object.assign(pt[i],o)});if(!x.eo)console.error(x);return{ok:0,m:x.eo?x.message:'Something went wrong. Nothing was changed.'}}}
const eoGuna=(e,id,n=1)=>{eoJika((e.it[id]||0)>=n,'You need '+n+' '+EOI[id][0]);e.it[id]-=n},eoBeri=(e,id,n=1)=>{e.it[id]=(e.it[id]||0)+n};
const eoCari=(e,k)=>{const s=EOSLOT.find(s=>e.eq[s]?.k===k),i=s?e.eq[s]:e.bag.find(i=>i.k===k);eoJika(i,'That item is no longer here');return i};
const eoBuat=(id,p=0)=>({k:Date.now().toString(36)+Math.random().toString(36).slice(2,7),id,p,g:[]});
// ---------- Peralatan ----------
const eoBolehPakai=i=>{const a=eoAsas(i);return a[2]!==P.cls?'This item is for another class':a[3]>P.lv?'Requires level '+a[3]:''};
let eoPakai=(k,tok)=>eoTx('',tok,e=>{const i=e.bag.find(i=>i.k===k);eoJika(i,'That item is no longer here');const b=eoBolehPakai(i);eoJika(!b,b);const s=eoAsas(i)[1],lama=e.eq[s];e.bag.splice(e.bag.indexOf(i),1);if(lama)e.bag.push(lama);e.eq[s]=i;return eoNama(i)+' equipped'});
let eoTanggal=(s,tok)=>eoTx('',tok,e=>{const i=e.eq[s];eoJika(i,'That slot is empty');delete e.eq[s];e.bag.push(i);return eoNama(i)+' removed'});
const eoHargaJual=i=>Math.floor(eoHargaPenuh(Math.floor(i.id/10)*10)*EO_CFG.jual);
let eoJual=(k,tok)=>eoTx('Sold an item',tok,e=>{const i=e.bag.find(i=>i.k===k);eoJika(i,'That item is no longer here');eoJika(!i.a,'This equipment has an Anima and cannot be sold. Extract the Anima first.');e.bag.splice(e.bag.indexOf(i),1);const h=eoHargaJual(i);P.gold+=h;return eoNama(i)+' sold for '+enNo(h)+' gold'});
// ---------- Tempa ----------
const eoPeluangP=(i,sup)=>sup?(i.p<9?1:0):i.p<12?bal('forge.bonus.'+(i.p+1)):0,eoPeluangQ=(i,sup)=>sup?1:eoQ(i)<4?bal('forge.quality.'+(eoQ(i)+1)):0,eoPeluangL=(i,sup)=>sup?1:bal('forge.level.'+(l=>l<50?1:l<80?2:l<110?3:4)(eoAsas(i)[3]));
const eoNaikLv=i=>{const b=Math.floor(i.id/10)*10,L=EOF[Math.floor(b/1000)],j=L?L.indexOf(b):-1,n=j<0?0:L[j+1];return n?n+eoQ(i):0};
let eoRawak=Math.random;
function eoBonus(k,sup,tok){return eoTx('Bonus forging',tok,e=>{const i=eoCari(e,k);eoJika(!eoAsasi(i),EO_ASASI);eoJika(!i.rf,EO_RF);eoJika(i.p<12,'The Bonus Level has reached the highest.');eoJika(!sup||i.p<9,'Super Yellow Stone cannot be used on +9 equipment.');const c=eoPeluangP(i,sup);eoGuna(e,sup?SYS:YS);if(eoRawak()<c){i.p++;return[1,'Success! '+eoNama(i)]}return[0,'Failed. The stone was used, the item is unchanged.']})}
function eoKualiti(k,sup,tok){return eoTx('Quality upgrade',tok,e=>{const i=eoCari(e,k);eoJika(!eoAsasi(i),EO_ASASI);eoJika(!i.rf,EO_RF);eoJika(eoQ(i)<4,'This item already has the highest quality.');const c=eoPeluangQ(i,sup);eoGuna(e,sup?SRS:RS);if(eoRawak()<c){i.id++;return[1,'Success! '+eoNama(i)]}return[0,'Failed. The stone was used, the item is unchanged.']})}
function eoLevel(k,sup,tok){return eoTx('Level upgrade',tok,e=>{const i=eoCari(e,k),n=eoNaikLv(i);eoJika(!eoAsasi(i),EO_ASASI);eoJika(!i.rf,EO_RF);eoJika(n,'This item already has the highest level.');const d=EOQ[n-n%10];eoJika(d[3]<=P.lv,'The upgraded item requires level '+d[3]);const c=eoPeluangL(i,sup);eoGuna(e,sup?SVS:VS);if(eoRawak()<c){i.id=n;return[1,'Success! '+eoNama(i)]}return[0,'Failed. The stone was used, the item is unchanged.']})}
let eoSoket=(k,tok)=>eoTx('Socket opened',tok,e=>{const i=eoCari(e,k);eoJika(!eoAsasi(i),EO_ASASI);eoJika(!i.rf,EO_RF);eoJika(i.g.length<2,'There are 2 sockets already in the equipment.');eoGuna(e,RS);i.g.push(0);return[1,'Socket '+i.g.length+' opened']});
const eoGemBoleh=(i,n,g)=>{const[j]=EOGEM[g],s=eoAsas(i)[1];return EOGS[j].includes(s)&&(j!=='hp'||n>0)};
let eoGem=(k,n,g,tok)=>eoTx('Gem socketed',tok,e=>{const i=eoCari(e,k);eoJika(!i.rf,EO_RF);eoJika(n in i.g,'That socket is not open');eoJika(!i.g[n],'Remove the gem in this socket first');eoJika(EOGEM[g]&&eoGemBoleh(i,n,g),"The gem can't be socketed into this item");eoJika(P.gold>=bal('forge.gem'),'Socketing a gem requires '+enNo(bal('forge.gem'))+' gold.');P.gold-=bal('forge.gem');eoGuna(e,g);i.g[n]=+g;return[1,EOI[g][0]+' socketed']});
let eoGemBuang=(k,n,tok)=>eoTx('Gem removed',tok,e=>{const i=eoCari(e,k);eoJika(i.g[n],"That socket doesn't have a gem");eoJika(P.gold>=bal('forge.gem'),'Removing a gem requires '+enNo(bal('forge.gem'))+' gold.');P.gold-=bal('forge.gem');i.g[n]=0;return[1,'The gem was removed and destroyed']});
let eoGabungSerpih=tok=>eoTx('Red Stone combined',tok,e=>{const n=bal('forge.scrap');eoGuna(e,SCRAP,n);eoBeri(e,RS);return[1,n+' Red Stone Scraps became 1 Red Stone']});
// ---------- Kedai NPC (emas) dan Mall (EP atau emas), harga asal klien ----------
const eoKedai=k=>k==='medicine'?Object.keys(EOI).map(Number).filter(eoAdaKedai):k==='goods'?[TP,RTP]:Object.keys(EOQ).map(Number).filter(i=>{const q=EOQ[i];return q[6]&&q[2]===P.cls&&({weapon:['weapon'],armor:['helmet','armor','boots'],jewelry:['necklace','bracelet']})[k].includes(q[1])}).sort((a,b)=>EOQ[a][3]-EOQ[b][3]||a-b);
const eoHargaPenuh=id=>EOQ[id]?Math.round(EOQ[id][4]*bal('price.equip')):balAsal('price.gold.'+id),eoHargaKedai=id=>percuma()?0:eoHargaPenuh(id);
const MALL={Stones:[YS,SYS,RS,SRS,VS,SVS,SCRAP],Gems:[1038190,1038200,1038220,1038230,1038280,1038290,1038310,1038320],Boosts:[DEXP,BLESS,HPP,MPP],Eudemon:[KRIS,CLOVER],Forge:[1037200,1037210,1037270,1037271,1037272,1042068,757103,757104,757105,1037231,1037232,1037233,1110010,1110110,1110210,1701630,1042163]};
const eoAdaKedai=id=>EOQ[id]?EOQ[id][6]:eoUb(id)&&id!==1010050&&id!==1011050||id===TP||id===RTP;
function eoBeli(id,n,tok){return eoTx('Bought '+(EOQ[id]||EOI[id]||['?'])[0]+(n>1?' x'+n:''),tok,e=>{eoJika(Number.isInteger(n)&&n>0&&n<=99,'Invalid quantity');eoJika(eoAdaKedai(id),'This item is not sold here');const q=EOQ[id],h=eoHargaKedai(id)*n;eoJika(q||eoHargaPenuh(id)>0,'This item is not sold here');eoJika(P.gold>=h,'Not enough gold');P.gold-=h;if(q){eoJika(n===1,'Invalid quantity');e.bag.push(eoBuat(id))}else eoBeri(e,id,n);return(q||EOI[id])[0]+(n>1?' x'+n:'')+' bought'})}
const eoHargaMall=(id,c)=>BAL_MED['price.'+c+'.'+id]?bal('price.'+c+'.'+id):0,eoMallAda=(id,c)=>!!BAL_MED['price.'+c+'.'+id]&&balAsal('price.'+c+'.'+id)>0;
balHarga([...new Set([...Object.values(MALL).flat(),...eoKedai('medicine'),...eoKedai('goods')])]);
// Super Red Stone: harga emas klien hanya 10,000 (kelihatan seperti nilai kosong, harga EP 2,000), jadi emas dimatikan (0) sehingga pemilik menetapkannya.
BAL_MED['price.gold.'+SRS][2]=0;
function eoMallBeli(id,n,cara,tok){return eoTx('Mall: '+(EOI[id]||['?'])[0]+' x'+n,tok,e=>{eoJika(Number.isInteger(n)&&n>0&&n<=99,'Invalid quantity');eoJika(Object.values(MALL).some(l=>l.includes(id)),'This item is not sold here');const h=eoHargaMall(id,cara)*n;eoJika(eoMallAda(id,cara),'This item cannot be bought that way');if(cara==='ep'){eoJika(e.ep>=h,'Not enough EP');e.ep-=h}else{eoJika(P.gold>=h,'Not enough gold');P.gold-=h}eoBeri(e,id,n);e.rec=[id,...(Array.isArray(e.rec)?e.rec:[]).filter(i=>i!==id)].slice(0,5);return EOI[id][0]+' x'+n+' bought'})}
// ---------- Guna barang ----------
let eoCd=0;
const eoUbat=()=>{const s=stats(),e=eo(),hp=P.hp<s.hp*.999;return Object.keys(e.it).filter(i=>eoUb(i)&&EOI[i][5]<=P.lv&&EOI[i][hp?3:4]>0).sort((a,b)=>EOI[b][hp?3:4]-EOI[a][hp?3:4])[0]};
function eoPakaiBarang(id,tok){id=+id;const v=EOI[id];if(!v)return{ok:0,m:'Unknown item'};let lepas=null;
 const r=eoTx('',tok,e=>{eoJika(!P.dead,'You cannot use items now');
  if(eoUb(id)){const s=stats();eoJika(v[5]<=P.lv,'Requires level '+v[5]);eoJika(!(P.pcd>0),'Potions are cooling down');eoJika(v[3]?P.hp<s.hp:P.mp<s.mp,v[3]?'Your HP is full':'Your MP is full');eoGuna(e,id);lepas=()=>{P.pcd=4;P.hp=Math.min(s.hp,P.hp+v[3]);P.mp=Math.min(s.mp,P.mp+v[4]);burst(P.x,P.y,v[3]?'#ff9d9d':'#9dc4ff',14);beep(500,.2,'sine',.06,800)};return v[3]?'+'+v[3]+' HP':'+'+v[4]+' MP'}
  eoGuna(e,id);const t=(k,j)=>{e.buff[k]=Math.max(Date.now(),e.buff[k]||0)+j*36e5};
  if(id===DEXP){t('dexp',bal('buff.dexpH'));return'Double EXP for '+bal('buff.dexpH')+' hour(s)'}
  if(id===BLESS){t('bless',bal('buff.blessH'));t('dexp',bal('buff.dexpH'));return"God's Blessing for "+Math.round(bal('buff.blessH')/24*10)/10+' days'}
  if(id===HPP||id===MPP){eoBeri(e,id===HPP?1010050:1011050,6);return'You received 6 super potions'}
  if(id===BOLA){eoBeri(e,BOLAP);return'You received '+EOI[BOLAP][0]}
  if(id===BOLAP){const x=eoBolaExp(P.lv,P.xp);lepas=()=>gain(x);return'You gained '+enNo(x)+' EXP'}
  if(id===PEKO){eoJika(P.telur.length<TELUR_MAX,'Your egg inventory is full.');P.telur.push({id:idBaru(),k:TELO});return'You received '+PET[TELO].telur}
  if(id===TP){lepas=()=>{shut();pulangTerus()};return'Back to town'}
  if(id===RTP){lepas=()=>{shut();eoRawakTempat()};return'Teleported to a random spot'}
  eoJika(id!==CLOVER,'The Eudemon Clover is used when composing at Granny Kebayan');
  if(id===KRIS){const q=P.pets.find(q=>q.id===eoPetKris)||pets[0]?.d;eoJika(q,'Summon a eudemon first');eoJika(q.lv<P.lv+2,'This eudemon is already 2 levels above you');lepas=()=>{petXp(q,need(q.lv)*.7*EO_CFG.kristal+.01);petbar()};return enPet(q)+' ate the Eudemon Crystal'}
  eoJika(0,'This item is used at the Blacksmith')});if(r.ok&&lepas){lepas();save()}return r}
let eoPetKris=null;
function eoRawakTempat(){goal=null;P.path=[];P.target=null;setAuto(0);for(let i=0;i<400;i++){const x=rand(2,N-2),y=rand(2,N-2);if(!blocked(x,y)&&route({x,y},{x:P.x,y:P.y}).length){P.x=x;P.y=y;P.ride=0;syncPets();for(const q of pets){q.x=x;q.y=y}return}}}
// Butang Q: potion terkuat yang boleh dipakai
potion=function(){const id=eoUbat();if(!id){if(!auto)toast('No potions left. Buy more from Mother Suri.');return}{const s=stats();if(P.pcd>0||P.dead||P.hp>=s.hp&&P.mp>=s.mp)return;const r=eoPakaiBarang(id);if(!r.ok&&!auto)toast(r.m)}};
const HP_ASAS=1010000,eoUbatJatuh=()=>{if(Math.random()<bal('drop.potion')){eoBeri(eo(),HP_ASAS);dapat(1,EOI[HP_ASAS][0])}};
// ---------- Barang lama game ini (Root Wood, Blessing, Red Potion, Three Spirits Amulet, rakun, harimau buatan sendiri) ----------
// Ditukar sekali sahaja: emas dipulangkan mengikut harga lama, potion menjadi potion klien, tunggangan menjadi White Tiger asal. Rekod kekal dalam eo().pindah dan ditunjukkan kepada pemain.
const EMAS_LAMA={akar:500,restu:150};
function eoPindah(){const i=P.it,e=eo(),L=[];let g=0;for(const[k,n]of[['akar','Root Wood'],['restu','Blessing']]){const v=i[k]|0;if(v>0&&!(k==='restu'&&i.restuBaru)){g+=v*EMAS_LAMA[k];L.push([n,v,v*EMAS_LAMA[k]+' gold'])}delete i[k]}delete i.restuBaru;
 const p=i.pot|0;if(p>0&&!i.potBaru){eoBeri(e,HP_ASAS,p);L.push(['Red Potion',p,p+' '+EOI[HP_ASAS][0]])}delete i.pot;delete i.potBaru;P.kutip=P.kutip===''||P.kutip===0?0:1;
 for(const k in TUNG_LAMA)if(P.mounts.includes(k)){P.mounts=[...new Set(P.mounts.map(m=>m===k?TUNG_LAMA[k]:m))];if(P.mount===k)P.mount=TUNG_LAMA[k];L.push(['Divine White Tiger',1,EO_TUNG[TUNG_LAMA[k]][0]])}
 P.gold+=g;if(L.length){e.pindah={t:Date.now(),l:L};setTimeout(()=>eoPindahUI(),3500)}return 0}
function eoPindahUI(){const q=P?.it?.eo?.pindah;if(!q||!playing)return;if(open||jeda)return setTimeout(eoPindahUI,3e3);const{b,tatal}=eosWin('lama','Old items replaced',[['l','Old items']],'l',()=>{});uiEl('p','not',b,'The old items of this game were removed. Nothing was lost: this is what you received for them.');for(const[n,v,d]of q.l){const r=uiEl('div','eqt',b),t=uiEl('div','',r);uiEl('b','',t,n+' x'+v);uiEl('small','ok',t,'You received: '+d)}eoBt(uiEl('div','eak',b),'OK',shut);tatal()}
for(const[i,h,m]of[[1010050,2500,0],[1011050,0,5000]])EOI[i]??=[h?'Super HP Potion':'Super MP Potion',0,0,h,m,0,h?'It can recover your HP quickly.':'It can recover your MP greatly.',EOI[h?1010020:1011020][7]];
// Jatuhan boss asal (database server EO1655): EXP Ball memberi bola penuh, Universal O Pack memberi telur Universal O. Ikon EXP Ball dipotong daripada screenshot sehingga fail asalnya diterima.
for(const[i,n,d,k]of[[BOLA,'EXP Ball','Right click it to get a fully charged EXP Ball.',735],[BOLAP,'Full EXP Ball','Right click it to gain its EXP. The amount depends on your level.',735],[PEKO,'Universal O Pack','Open to receive a Eudemon Egg that contains Universal O.',736]])EOI[i]=[n,0,0,0,0,0,d,k];
// EXP Ball: isi penuh asal pada level ini dibelanjakan pada jadual EXP asal, kemudian kemajuan level yang sama diberi dengan jadual EXP kita (fungsi yang sama: cu.bola_exp)
function eoBolaExp(lv,xp){const B=EO_BOLA,q=l=>B[Math.min(l,B.length)-1];let isi=q(lv)[1],x=0;while(lv<200){const n=need(lv),baki=1-xp/n,kos=baki*q(lv)[0];if(isi<kos)return Math.floor(x+isi/q(lv)[0]*n);isi-=kos;x+=baki*n;xp=0;lv++}return Math.floor(x)}
// ---------- Gudang ----------
let eoSimpanBarang=(t,k,tok)=>eoTx('Warehouse deposit',tok,e=>{if(t==='e'){const i=e.bag.find(i=>i.k===k);eoJika(i,'That item is no longer here');e.bag.splice(e.bag.indexOf(i),1);e.wh.items.push(['e',i])}else if(t==='w'){const i=P.bag[k];eoJika(i,'That item is no longer here');P.bag.splice(k,1);e.wh.items.push(['w',i])}else{const n=e.it[k]||0;eoJika(n>0,'Not enough items');delete e.it[k];e.wh.it[k]=(e.wh.it[k]||0)+n}return'Stored'});
let eoAmbilBarang=(t,k,tok)=>eoTx('Warehouse withdrawal',tok,e=>{if(t==='s'){const n=e.wh.it[k]||0;eoJika(n>0,'Not enough items');delete e.wh.it[k];eoBeri(e,k,n)}else{const q=e.wh.items[k];eoJika(q,'That item is no longer here');e.wh.items.splice(k,1);if(q[0]==='e')e.bag.push(q[1]);else{eoJika(P.bag.length<30,'Your bag is full');P.bag.push(q[1])}}return'Taken out'});
let eoEmasGudang=(n,tok)=>eoTx(n>0?'Gold stored':'Gold withdrawn',tok,e=>{eoJika(Number.isInteger(n)&&n,'Enter an amount');eoJika(n<=P.gold,'Not enough gold');eoJika(-n<=e.wh.gold,'Not enough gold in your warehouse.');P.gold-=n;e.wh.gold+=n;return enNo(Math.abs(n))+' gold '+(n>0?'stored':'withdrawn')});
let eoBesarGudang=tok=>eoTx('Warehouse expanded',tok,e=>{eoJika(e.wh.slots<EO_CFG.gudangMaks,'The warehouse is at its largest size');eoJika(e.ep>=EO_CFG.gudangEP,'Not enough EP');e.ep-=EO_CFG.gudangEP;e.wh.slots+=EO_CFG.gudangTambah;return'Warehouse expanded by '+EO_CFG.gudangTambah+' slots'});
// ---------- Tunggangan dan avatar Wardrobe ----------
let tungBeli=(k,tok)=>eoTx('Bought a mount',tok,e=>{eoJika(MT[k],'Unknown item');eoJika(!P.mounts.includes(k),'You already own this mount');const h=bal('price.mount');eoJika(e.ep>=h,'Not enough EP');e.ep-=h;P.mounts.push(k);P.mount=k;return MT[k][0]+' bought'});
const TUNG_HADIAH='t1072880';let tungHadiah=tok=>eoTx('',tok,e=>{eoJika(!P.mounts.includes(TUNG_HADIAH),'You already own this mount');P.mounts.push(TUNG_HADIAH);P.mount=TUNG_HADIAH;return MT[TUNG_HADIAH][0]+' received'});
// Avatar yang gambarnya ada dalam pakej ialah wajah asas klien: percuma, tukar bila-bila masa
// Gambar avatar ikut jantina watak: [2] lelaki, [4] perempuan jika berbeza
const avGbr=v=>P.sex==='p'&&v[4]>=0?v[4]:v[2];
const avAda=id=>EO_ALM.avatar.some(v=>v[0]===id&&v[2]>=0);
let avatarBeli=(id,tok)=>eoTx('Bought an avatar',tok,e=>{eoJika(EO_ALM.avatar.some(v=>v[0]===id&&v[2]>=0),'Unknown item');e.av=Array.isArray(e.av)?e.av:[];eoJika(!e.av.includes(id),'You already own this avatar');const h=bal('price.avatar');eoJika(e.ep>=h,'Not enough EP');e.ep-=h;e.av.push(id);return'Avatar '+id+' bought'});
// Garment, Soul, Hair dan Coat: hak milik disimpan dalam e.alm sebagai kod kategori dan nombor kumpulan (contoh gm395400)
const almSah=(j,i)=>EO_PKJ[j]&&Object.hasOwn(EO_PAKAI[j],i);
let almariBeli=(j,i,tok)=>eoTx('Bought a Wardrobe item',tok,e=>{eoJika(almSah(j,i),'Unknown item');const k=EO_PKJ[j]+i;e.alm=Array.isArray(e.alm)?e.alm:[];eoJika(!e.alm.includes(k),'You already own this Wardrobe item');const h=bal('price.'+j);eoJika(e.ep>=h,'Not enough EP');e.ep-=h;e.alm.push(k);return'Added to your Wardrobe'});
// ---------- Ganjaran cerita ----------
let ceritaTuntut=tok=>{let x=0;const q=QUEST[P.q],r=eoTx('Story reward',tok,e=>{eoJika(q&&P.qn>=q[4],'This quest is not finished yet');P.gold+=q[6];eoBeri(e,HP_ASAS,3);e.ep+=EO_CFG.epMisi;P.q++;P.qn=0;x=q[5];return'Reward: '+enNo(q[5])+' EXP, '+enNo(q[6])+' gold, '+EO_CFG.epMisi+' EP'});if(r.ok){gain(x);const t=QUEST[P.q]?.[2];if(t==='petlv'&&P.pets.some(p=>p.lv>=PET_TUGAS)||t==='hatch'&&P.pets.length)P.qn=1;drawQuest();save()}return r};
let cabaranUbah=async n=>{P.tier=Math.max(0,(P.tier||0)+n);save();return{ok:1,m:''}};
// ---------- Buruan dan ganjaran harian ----------
const BURU=[];for(const id in Z)Z[id].mobs.forEach((m,j)=>{if(m[0]!=='raja'&&m[1]>1)BURU.push({id:id+':'+j,z:id,k:m[0],x:m[2],y:m[3],lv:m[4],n:m[5]||MOB[m[0]][0]})});
const eoHariIni=e=>{const h=eoHari();if(e.hari.d!==h)e.hari={d:h,c:{},s:0};return e.hari};
let eoTerima=(id,tok)=>eoTx('',tok,e=>{const b=BURU.find(b=>b.id===id),h=eoHariIni(e);eoJika(b,'Unknown hunt');eoJika(P.lv>=Z[b.z].lv,'Requires level '+Z[b.z].lv);eoJika(!e.hunt[id],'You already accepted this hunt');eoJika(Object.keys(e.hunt).length<EO_CFG.buru.maks,'You can track '+EO_CFG.buru.maks+' hunts at once');eoJika((h.c[id]||0)<EO_CFG.buru.sehari,'You finished this hunt '+EO_CFG.buru.sehari+' times today');e.hunt[id]={n:0};return'Hunt accepted: '+b.n});
let eoTinggal=(id,tok)=>eoTx('',tok,e=>{eoJika(e.hunt[id],'This hunt is not active');delete e.hunt[id];return'Hunt abandoned'});
function eoTuntut(id,tok){let x=0;const r=eoTx('Hunt reward',tok,e=>{const b=BURU.find(b=>b.id===id),q=e.hunt[id],c=EO_CFG.buru;eoJika(b&&q&&q.n>=c.n,'This hunt is not finished yet');const h=eoHariIni(e);eoJika((h.c[id]||0)<c.sehari,'You finished this hunt '+c.sehari+' times today');h.c[id]=(h.c[id]||0)+1;delete e.hunt[id];P.gold+=c.emas(b.lv);e.ep+=c.ep(b.lv);x=c.exp(b.lv);return'Reward: '+enNo(c.emas(b.lv))+' gold, '+c.ep(b.lv)+' EP, '+enNo(x)+' EXP'});if(r.ok){gain(x);drawQuest();save()}return r}
let eoMasukHarian=tok=>eoTx('Daily sign-in',tok,e=>{const h=eoHariIni(e);eoJika(!h.s,'You already signed in today');h.s=1;e.ep+=EO_CFG.epHarian;return'+'+EO_CFG.epHarian+' EP'});
function eoPergiBuru(id){const b=BURU.find(b=>b.id===id);if(!b||P.dead)return;shut();goal={z:b.z,x:b.x+.5,y:b.y+.5,auto:1};setAuto(0);P.target=null;if(P.mount)P.ride=1;travel()}
// Jatuhan boss ikut database server EO1655: enam cabutan berasingan, EXP Ball dan Universal O Pack
function eoBosJatuh(m,e){const beri=id=>{eoBeri(e,id);dapat(1,EOI[id][0])};
 for(const L of EO_BOSJ[EO_BOS[m.k][3]])if(eoRawak()<bal('boss.item')){const id=L[Math.floor(eoRawak()*L.length)];if(EOI[id])beri(id);else if(e.bag.length<EO_CFG.beg){const i=eoBuat(id);e.bag.push(i);dapat(1,eoNama(i));beep(700,.2,'sine',.05,1100)}}
 if(eoRawak()<bal('boss.exp'))beri(BOLA);if(eoRawak()<bal('boss.pack'))beri(PEKO);return 1}
// Kematian monster: kemajuan buruan dan jatuhan. Dipanggil oleh die() selepas ganjaran biasa.
function eoMati(m){if(!playing)return;const e=eo(),raja=m.k==='raja',boss=raja||m.ketua,j=boss?2:m.el?1:0;for(const id in e.hunt){const b=BURU.find(b=>b.id===id),q=e.hunt[id];if(b&&b.z===z&&b.k===m.k&&(m.slot>=0||b.n===m.n)&&q.n<EO_CFG.buru.n&&++q.n===EO_CFG.buru.n)toast('Hunt complete: '+b.n+'. Claim the reward in the Quest log.')}
 if(raja){e.ep+=EO_CFG.epRaja;sysBaris(EO_CFG.epRaja+' EP received.')}
 if(m.k in EO_BOS&&eoBosJatuh(m,e)){if(Object.keys(e.hunt).length)drawQuest();return}
 if(eoRawak()<bal('drop.scrap.'+(j+1))){const n=boss?bal('drop.scrap.n'):1;eoBeri(e,SCRAP,n);dapat(n,EOI[SCRAP][0])}
 if(eoRawak()<bal('drop.gear.'+(j+1))&&e.bag.length<EO_CFG.beg){const L=Object.keys(EOQ).map(Number).filter(i=>EOQ[i][2]===P.cls&&EOQ[i][5].length>1&&EOQ[i][3]<=Math.max(8,m.lv)&&(EOQ[i][3]>m.lv-15||EOQ[i][2]==='thousandfaces'&&!EOF[i/1e3|0].some(j=>EOQ[j][3]>EOQ[i][3]&&EOQ[j][3]<=m.lv)));if(L.length){const r=eoRawak(),d=k=>bal('drop.q.'+k),q=boss?(r<d('3e')?3:2):m.el?(r<d('2e')?3:r<d('2e')+d('2u')?2:1):r<d('1u')?2:r<d('1u')+d('1r')?1:0,i=eoBuat(L[Math.floor(eoRawak()*L.length)]+q);e.bag.push(i);dapat(1,eoNama(i));beep(700,.2,'sine',.05,1100)}}
 if(Object.keys(e.hunt).length)drawQuest()}
{const asal=drawQuest;drawQuest=function(){asal();const e=P?.it?.eo;if(!e)return;for(const id in e.hunt){const b=BURU.find(b=>b.id===id);if(b)uiEl('small','buru',$('quest'),'Hunt: '+b.n+' '+Math.min(e.hunt[id].n,EO_CFG.buru.n)+'/'+EO_CFG.buru.n)}}}
// Kotak kesan
{const asal=kesan;kesan=function(){const r=asal(),e=P.it.eo,t=k=>{const m=Math.ceil((e.buff[k]-Date.now())/6e4);return m>1440?Math.ceil(m/1440)+'d':m>60?Math.ceil(m/60)+'h':m+'m'};if(e){if(eoAktif('dexp'))r.push(['dexp',eoIkon(DEXP),t('dexp'),'Combat EXP x'+bal('buff.dexp')]);if(eoAktif('bless'))r.push(['bless',eoIkon(BLESS),t('bless'),"God's Blessing: +"+Math.round(bal('buff.bless')*100)+'% EXP and free revival on the spot'])}return r}}
