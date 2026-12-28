// Class Chronicles (binaan ujian peribadi): data class, senjata dan skill. Dimuat SEBELUM skrip utama index.html, selepas eo-kelas-data.js.
// Nama, level, kos MP, peratus kuasa dan ikon skill datang dari klien EO (EOK). Yang berikut nilai ujian SEMENTARA kita, bukan formula asal:
// HP/MP/serangan/pertahanan asas, jarak dan kelajuan senjata, cooldown, jejari kawasan. Kekuatan skill dikawal oleh kumpulan Skills dalam Game Balance.
const EOKL={
 //            nama            keterangan                                                       hp  mp  atk def  jauh laju warna     warna2    kesan
 pendekar:    ['Warrior','Sword or blade. Tough fighter at close range.',150,50,15,7,1.7,.64,'#ffb06a','#fff0c0',0],
 pawang:      ['Mage','Staff. Strong magic from far away.',100,100,18,3,5.4,.8,'#7af0dc','#e6fff6',1],
 rimbawan:    ['Archer','Bow. Fast attacks from far away.',118,70,14,4,5.8,.5,'#c5f57c','#ffffff',1],
 paladin:     ['Paladin','Holy magic and strong defense at close range.',145,80,14,8,1.7,.68,'#ffe07a','#ffffff',0],
 vampire:     ['Vampire','Claws on both hands. Very fast blows.',130,70,14,5,1.5,.52,'#ff5a6e','#ffc0d0',0],
 necromancer: ['Necromancer','Dark magic and summoned creatures.',108,95,17,4,5,.82,'#b48cff','#8ff0a8',1],
 shadowknight:['Shadow Knight','Dark blade. Heavy attacks around the body.',155,60,15,7,1.8,.7,'#8f7aff','#ff7a5a',0],
 swordmaster: ['Sword Master','Controls flying swords.',128,75,15,5,1.9,.6,'#7fd4ff','#ffffff',0],
 starguardian:['Star Guardian','Star power from a distance.',112,95,16,4,5.2,.78,'#9fb0ff','#fff0a0',1],
 thousandfaces:['Thousand Faces','Umbrella. Uses the strong skills of other classes.',132,85,15,5,1.9,.66,'#ff6a5a','#d9b8ff',0]};
const EOK_MAGIK={pawang:1,necromancer:1};
// Skill: id -> [cooldown saat, jenis, pilihan]. pc = jumlah peratus dalam keterangan asal jika berbeza daripada medan kuasa klien; n = bilangan pukulan.
// Jenis: aoe, satu (satu sasaran), kombo, proj, hujan, zon (berulang), dash, kuat (buff), sorok, taunt, totem, jiwa, rantai, pasif, tiada (belum boleh dibuat dalam game ini)
const EOKS={
 1017:[4,'aoe',{r:2.2,f:1.2}],1000:[0,'pasif',{p:.1}],1001:[1,'satu',{jr:3}],1002:[0,'pasif',{p:.1,r:2.4}],1003:[15,'taunt',{r:6}],1004:[1,'aoe',{r:3,f:1.6}],1005:[0,'pasif',{p:.1,n:4,pc:120}],1006:[5,'aoe',{r:2.4,f:2.2}],1008:[1,'aoe',{r:3.4,f:1.8}],1009:[0,'pasif',{p:.1,n:6,pc:780}],1007:[8,'kombo',{n:6,pc:375,jr:3}],1010:[10,'kombo',{n:8,pc:660,jr:3}],
 3000:[3,'aoe',{r:2.4,f:3}],3001:[9,'kombo',{n:8,pc:1040,jr:7}],3002:[4,'proj',{pc:100,r:1}],3003:[60,'sorok',{t:30}],3004:[1,'aoe',{r:3.4,f:3}],3021:[1,'aoe',{r:4}],3006:[5,'satu',{pc:100,jr:7.5,kilat:1}],3009:[1,'aoe',{r:4.2}],3011:[8,'satu',{pc:100,jr:7.5,kilat:1}],3008:[1,'jiwa',{r:8,mp:20}],3010:[60,'sorok',{t:30,diam:1}],
 4200:[0,'tiada',{s:'mangsa'}],4201:[0,'tiada',{s:'pemain'}],4202:[1,'satu',{jr:7,lv:1}],5309:[6,'proj',{r:2.2}],5300:[3,'suis',{atk:1.1,mp:30}],5301:[30,'kuat',{perisai:.05,t:900}],5305:[14,'aoe',{r:3.6,stun:3,pc:0}],5302:[16,'hujan',{n:6,pc:780,r:2.2}],5304:[40,'zon',{t:30,r:2,pc:3750}],5303:[18,'zon',{t:3,r:3.2,pc:330,stun:2}],5310:[0,'tiada',{s:'tunggangan'}],
 2032:[3,'satu',{pc:100,jr:5}],2022:[1,'satu',{jr:3}],2021:[0,'pasif',{p:.1,r:2.4}],2023:[4,'satu',{pc:100,jr:6}],2005:[1,'aoe',{r:3.6}],2026:[7,'aoe',{r:3.4}],2030:[6,'satu',{pc:100,jr:6,kilat:1}],2029:[9,'satu',{pc:100,jr:6,kilat:1}],
 2013:[0,'tiada',{s:'pemain'}],2018:[0,'tiada',{s:'Resurrector'}],2006:[0,'tiada',{s:'Lancelot'}],2017:[0,'tiada',{s:'pemain'}],2019:[0,'tiada',{s:'pemain'}],2012:[0,'tiada',{s:'pemain'}],2008:[0,'tiada',{s:'pemain'}],2007:[0,'tiada',{s:'Resurrector'}],
 6000:[12,'totem',{t:60,r:5,pc:100,tri:.35}],6040:[0,'tiada',{s:'nekro'}],6010:[1,'aoe',{r:3.8}],6004:[30,'totem',{t:60,hp:.03,hidup:1}],6011:[8,'zon',{t:5,r:3.2,fol:1,pc:525}],6002:[20,'totem',{t:60,r:6,stun:3,ps:.2}],6008:[1,'aoe',{r:4}],6045:[6,'satu',{jr:7}],6009:[9,'kombo',{n:4,pc:900,jr:7}],
 7017:[3,'aoe',{r:2.2,f:1.2}],7001:[0,'tiada',{s:'pemain'}],7006:[6,'satu',{jr:4,sedut:.01}],7007:[14,'kombo',{n:5,pc:370,jr:3,atk:1.25,t:60}],7009:[8,'kombo',{n:6,pc:280,jr:3}],7002:[45,'kuat',{elak:1,t:10}],7000:[1,'kuat',{spd:1.5,t:120}],7012:[1,'aoe',{r:3.6}],7015:[7,'aoe',{r:3}],7003:[0,'pasif',{p:.15}],7013:[1,'aoe',{r:3.6,pc:2000}],7010:[9,'kombo',{n:9,pc:750,jr:3}],7011:[12,'kombo',{n:14,pc:1540,jr:3}],
 5215:[4,'aoe',{r:2.4,f:1.4,pc:100,mpk:1}],5223:[1,'aoe',{r:2.6,f:2.4}],5216:[6,'aoe',{r:2.8,mpk:1}],5241:[7,'aoe',{r:3.2}],5211:[45,'totem',{t:30,dr:.3}],5245:[1,'aoe',{r:3.8}],5212:[8,'kombo',{n:6,pc:365,jr:3}],5213:[10,'kombo',{n:10,pc:1140,jr:3}],5221:[14,'aoe',{r:3.2,f:2.6,pc:100}],
 33910:[6,'aoe',{r:2.6,f:3,cepat:2}],33100:[7,'aoe',{r:2.6,f:4}],33300:[8,'proj',{r:.8,x2:.3,pc2:1500}],33500:[14,'hujan',{n:5,pc:3130,r:2.6}],33700:[25,'dash',{spd:1.4,t:4}],33920:[12,'kuat',{krit:.1,t:20}],33900:[9,'proj',{r:.8,stun:2}],33000:[5,'proj',{r:.6,n:4}],
 10501:[4,'aoe',{r:2.4,di:6}],10400:[12,'zon',{t:4,r:2.8,pc:640}],10300:[60,'dash',{}],10900:[4,'pedang',{jr:7}],10600:[12,'kombo',{n:6,pc:3600,jr:7,terjah:1,akhir:474,pedang:3}],
 17400:[4,'rantai',{n:3,jr:7.5}],17000:[8,'kombo',{n:13,pc:5980,jr:7,x2:.3,pc2:3700,bintang:8}],17100:[3,'suis',{bintang:15,min:50,pc:1045,n:4,r:7}],17500:[20,'zon',{t:360,r:5,pc:0,alam:3}],17300:[25,'dash',{perisai:.1,t:5}],
 // Thousand Faces: bentuk skill ikut skill class asalnya; cooldown, jejari dan tempoh yang tiada dalam teks ialah nilai kita
 21400:[4,'aoe',{r:2.2,f:1.2}],21409:[24,'zon',{t:10,r:2.4,fol:1,kali:10}],21419:[40,'kuat',{spd:1.1,t:10,elakN:3,tg:{spd:[1.1,1.3,1.5,1.5,1.5]}}],21401:[9,'zon',{t:5,r:3.2,fol:1,kali:5}],21411:[8,'proj',{r:.8,x2:.3,pc2:600,sebut:'Magic Hawk!'}],21428:[34,'kuat',{atk:1.08,t:30,tg:{atk:[1.08,1.11,1.14,1.19,1.25]}}],21408:[6,'aoe',{r:2.8}],21433:[12,'aoe',{r:3,stun:3}],21426:[0,'pasif',{p:.25}],21415:[12,'zon',{t:3,r:2.4,kali:3}],21420:[1,'aoe',{r:4}],21410:[14,'totem',{t:60,r:5,pc:100}],21416:[10,'aoe',{r:2.6,f:4}],21424:[45,'kuat',{t:10,hpx:.08,kurang:.15,tg:{hpx:[.08,.1,.13,.16,.19],kurang:[.15,.21,.27,.32,.38]}}],21430:[18,'zon',{t:3,r:3.2,kali:3,stun:2}],21427:[16,'zon',{t:4,r:3}],21435:[45,'totem',{t:30,dr:.3}],21414:[10,'kombo',{n:8,kali:8,jr:3,x2:.2,pc2:500,sebut:'Execution!'}],21431:[10,'proj',{r:1.6,stun:3}],21436:[25,'totem',{t:60,r:6,stun:3,ps:.2}],21421:[24,'zon',{t:10,r:3.6,kali:10}],21422:[45,'totem',{t:20,r:4}],21429:[30,'kuat',{krit:.1,t:20}],21425:[180,'nyawa',{}],21418:[0,'tiada',{s:'nekro'}],21423:[60,'bangkit',{jr:8}]};
const EOKX={mangsa:'It adds EXP from kills, and the server does not count that yet.',pemain:'It only works on other players.',tunggangan:'It summons a mount that is not in the game yet.',Resurrector:'It needs the eudemon Resurrector, which is not in the game yet.',Lancelot:'It needs the eudemon Lancelot, which is not in the game yet.',nekro:'It needs Necro Status, which is not in the game yet.'};
// CLS untuk index.html. sk: [nama, level, MP, cooldown, jenis, pilihan]; pilihan.id = id skill EO, xp = skill XP, pc = jumlah peratus, fl = kuasa tetap
function eoBinaCLS(){const o={};for(const k in EOKL){const[n,d,hp,mp,atk,def,rng,spd,c,c2,jauh]=EOKL[k];
 const sk=Object.keys(EOK).filter(i=>EOK[i][1]===k&&EOKS[i]).sort((a,b)=>EOK[a][2]-EOK[b][2]||a-b).map(i=>{const q=EOK[i],[cd,j,p]=EOKS[i];return[q[0],q[2],q[4]?0:q[3],cd,j,{id:+i,xp:q[4],pc:q[5],fl:q[6]>5?q[6]:0,ik:q[8],tk:q[9],tf:k==='thousandfaces'?1:0,col:c,e:'eo_'+k+(q[4]?'_x':['kuat','suis','sorok','totem','taunt','jiwa','dash','bangkit'].includes(j)?'_b':'_a'),...p,...(p.kali?{pc:q[5]*p.kali}:{})}]});
 o[k]={n,d,hp,mp,atk,def,rng,spd,mel:!jauh,col:c,c2,look:{c,c2,d:'#33283a',zirah:1,jubah:'#2a2030',hat:0,w:0},sk}}
 return o}
const EO_KSENJATA={pendekar:410000,pawang:440000,rimbawan:460000,paladin:490000,vampire:450000,necromancer:430000,shadowknight:480000,swordmaster:411000,starguardian:412000,thousandfaces:401000};
// ---------- Gerakan ikut senjata, dimuat bila diperlukan. Di sini kerana bingkai pertama game dilukis sebelum eo-tempur.js dimuat. ----------
const EO_SET={401:'410',410:'410',411:'411',412:'440',420:'410',430:'430',440:'440',450:'450',460:'460',480:'480',490:'490'},EOAN={};
function eoAnimTiba(set,D){for(const[k,s]of[['M','l'],['F','p'],['S','S'],['T','T']]){const E=D[k]&&eoData(s);if(!E)continue;const raw=s=>new Int16Array(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);for(const n in D[k]){const c=D[k][n];E.c[n]={n:c.n,T:c.T,d:c.d,k:c.k,q:raw(c.q),p:raw(c.p)}}}EOAN[set]=2}
function eoAnimMuat(set,n=0){if(EOAN[set]&&!n||set==='000')return;EOAN[set]=1;const s=document.createElement('script');s.src='anim/'+set+'.js';s.onload=()=>s.remove();s.onerror=()=>{s.remove();if(n<4)setTimeout(()=>eoAnimMuat(set,n+1),3e3*(n+1))};document.head.append(s)}
// klip set senjata; semasa ia masih dimuat, atau jika klien tiada klip itu, klip tangan kosong dipakai
function eoKlip(D,S,k){const c=D.c[S+'.'+k];if(c)return c;eoAnimMuat(S);return D.c['000.'+k]}
// ---------- Gerakan skill asal (gerak/<class>.js, alat/gerak_skil.py): satu klip 's<id>' bagi setiap skill, dimuat apabila class itu mula dipakai atau dilihat ----------
const EOGK={};let eoGn=0;
function eoGerakTiba(c,D){eoAnimTiba('gerak-'+c,D);EOGK[c]=2}
function eoGerakMuat(c,n=0){if(!c||EOGK[c]&&!n)return;EOGK[c]=1;const s=document.createElement('script');s.src='gerak/'+c+'.js';s.onload=()=>s.remove();s.onerror=()=>{s.remove();if(n<4)setTimeout(()=>eoGerakMuat(c,n+1),3e3*(n+1))};document.head.append(s)}
// A: P atau pemain lain. Rantai panjang dimainkan paling lama dua saat; skill biasa 1.3 saat.
function gerakSkil(A,id){const q=EOK[id];if(!q||!A)return;eoGerakMuat(q[1]);A.gs={k:'s'+id,n:++eoGn,p:EOKS[id]?.[2]?.n>3?2:1.3}}
