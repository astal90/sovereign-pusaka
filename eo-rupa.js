// Butiran Eudemon (List/Skill, Basic/Intro/Avatar, kotak gift), skill dan gift Eudemon, dan tetingkap Eudemon Appearance.
// Bingkai, tab dan kad ialah gambar asal klien (newpet/*, alat/asal_gambar3.py). Dimuat selepas eo-ksatria.js dan sebelum eo-server.js.
Object.assign(ASAL,{petbutir:[439,489,'a-pb-bg'],petskil:[439,489,'a-ps-bg'],petrupa:[742,547,'a-rp-bg']});
// Skill Eudemon (magictype klien): n nama, b buku, g kumpulan (w Warrior, m Mage), lv level Eudemon, pc kuasa %, f kuasa tetap, ch peluang % (100 = aktif), max sasaran, r jejari petak, i ikon atlas skill
// Masa tunggu skill aktif (pet.skillCd) dan had sasaran ialah nilai kita; yang lain daripada klien.
const EUSK={8001:{n:'Strike',b:1033000,g:'w',lv:12,pc:300,f:0,ch:10,max:1,r:0,i:7,k:'A 10% chance to deal 300% damage when attacking.'},
 8002:{n:'Whirl Wind',b:1033020,g:'w',lv:19,pc:70,f:0,ch:10,max:5,r:2,i:88,k:'A 10% chance to hit every enemy nearby for 70% damage when attacking.'},
 8004:{n:'Berserker',b:1033010,g:'w',lv:5,pc:200,f:0,ch:100,max:1,r:0,i:6,k:'Deals 200% damage to one enemy.'},
 8005:{n:'Fire Blast',b:1033040,g:'w',lv:33,pc:150,f:0,ch:100,max:5,r:2.5,i:3,k:'Deals 150% damage to every enemy in the area.'},
 8101:{n:'Lightning',b:1033070,g:'m',lv:10,pc:0,f:170,ch:100,max:1,r:0,i:44,k:'Lightning strikes one enemy: attack +170.'},
 8102:{n:'Thunder',b:1033060,g:'m',lv:5,pc:0,f:280,ch:100,max:1,r:0,i:91,k:'Thunder strikes one enemy: attack +280.'}};
for(const id in EUSK){const s=EUSK[id];EOI[s.b]=[s.n+' (eudemon skill)',200,0,0,0,0,s.k+' Open the Eudemon window, tab Skill, to teach it. '+(s.g==='w'?'Warrior':'Mage')+' eudemon, level '+s.lv+'.',9001];MALL.Eudemon.push(s.b)}
balHarga(Object.values(EUSK).map(s=>s.b));
{const a=ikonKe,G={'e:9001':'a-buku','e:9002':'a-emas'};for(const k in G){const m=new Image();m.src='ui/'+G[k]+'.webp';G[k]=m}ikonKe=function(c,k){const m=G[k];if(!m)return a(c,k);const f=()=>{const g=c.getContext('2d'),s=Math.min(c.width/m.width,c.height/m.height)*.86;g.clearRect(0,0,c.width,c.height);g.drawImage(m,(c.width-m.width*s)/2,(c.height-m.height*s)/2,m.width*s,m.height*s)};m.complete&&m.naturalWidth?f():m.addEventListener('load',f,{once:true})}}
// Gift Eudemon (TalentType.ini klien). j jenis: dmg kurang rosak (per seribu), hp, def, mdef, atk, bp, rawak/dekat/bandar teleport. p pangkat asal.
// Peluang menetas dan peluang membuka kotak: cq_talentgain server asal (gift.*). Pilihan gift dalam satu pangkat ialah peraturan kita. Gift yang tiada fungsi dalam game ini (Identify, Repair, Legion, Family) tidak diberi.
const EUGF={51:['Random Gift','rawak',0,1],52:['Escape Gift','dekat',0,1],53:['Town Gift','bandar',0,1]};
for(const[a,j,n,L]of[[100,'dmg','Dmg-Reduction Gift',[5,10,15]],[110,'hp','HP Gift',[100,200,300]],[120,'def','P-Defense Gift',[50,100,150]],[130,'mdef','M-Defense Gift',[30,50,100]],[140,'atk','Attack Gift',[50,100,150]],[190,'bp','BP',[1,2,3]]])L.forEach((v,i)=>{EUGF[a+i]=[j==='bp'?'BP+'+v:n,j,v,i+1]});
const gfTeks=id=>{const[n,j,v]=EUGF[id],s=()=>perpuluhan(Math.round(v*bal('stat.scale')*10)/10);return{rawak:'Teleport to a random spot on this map.',dekat:'Teleport to a random spot close by.',bandar:'Teleport to the town of this map.',dmg:'Damage received by the eudemon -'+v/10+'%.',hp:'HP of the eudemon +'+s()+'.',def:'P-Defense of the eudemon +'+s()+'.',mdef:'M-Defense of the eudemon +'+s()+'.',atk:'Attack of the eudemon +'+s()+'.',bp:'BP +'+v+' while the eudemon is summoned.'}[j]};
const gfN=(q,j)=>(q.gf||[]).reduce((a,id)=>a+(EUGF[id]?.[1]===j?EUGF[id][2]:0),0),gfS=(q,j)=>gfN(q,j)*bal('stat.scale');
{const a=petPow;petPow=q=>a(q)+gfS(q,'atk')}
const petDef=q=>petDaya(q,3,1.3,[3,6])+(gfS(q,'def')+gfS(q,'mdef'))/2;
// Tanpa akaun: kotak gift dibuka pada peranti dengan peluang yang sama
function gfCuba(q,peluang){const L=q.gf||[],n=L.length;if(n>=5||eoRawak()*100>=(peluang??bal('gift.open.'+(n+1))))return 0;const r=eoRawak()*240,p=peluang!==undefined||r<100?1:r<180?2:3,jenis=new Set(L.map(id=>EUGF[id]?.[1])),C=Object.keys(EUGF).filter(id=>EUGF[id][3]===p&&!jenis.has(EUGF[id][1])).map(Number);if(!C.length)return 0;const id=C[Math.floor(eoRawak()*C.length)%C.length];q.gf=[...L,id];return id}
{const a=petLahir;petLahir=function(q){a(q);if(!CUS.on)gfCuba(q,bal('gift.hatch'));return q}}
// ---------- Skill dalam pertarungan ----------
const euKump=q=>EOE[q.k]?.[1]||'s',euBolehSkil=(q,s)=>euKump(q)==='s'||euKump(q)===s.g,euSkilAda=()=>!CUS.on||nwServer();
const euSkilList=q=>(q.sk||[]).filter(i=>EUSK[i]);
function petSerang(p,m){const q=p.d,L=euSkilAda()?euSkilList(q):[],cd=p.scd||={};let s=null,id=0;
 for(const i of L){const v=EUSK[i];if(v.ch<100?Math.random()*100<v.ch:!(cd[i]>T)){id=i;s=v;if(v.ch>=100)cd[i]=T+bal('pet.skillCd');break}}
 const asas=petPow(q)*eoUnsur(q.u)*(1+eoJumlah().g.atk);
 if(!s){HITK=['p',q.id];hurt(m,asas,UNSUR[q.u].c);HITK=null;return}
 const d=(petPow(q)*(s.pc?s.pc/100:1)+s.f*bal('stat.scale'))*bal('pet.skill')*eoUnsur(q.u)*(1+eoJumlah().g.atk),kena=[m];if(s.r)for(const o of mobs)if(o!==m&&!o.dead&&kena.length<s.max&&Math.hypot(o.x-m.x,o.y-m.y)<=s.r&&(!(o.slot>=0)||o.agg===2||monLawanSaya(o)))kena.push(o);
 const w=s.g==='m'?'#9fd0ff':'#ffb35a';p.nmSk={n:s.n,t:T};for(const o of kena){if(s.g==='m')fx.push({bolt:1,x:o.x,y:o.y,c:w,t:0,l:.3});burst(o.x,o.y,w,16,60)}if(s.r)fx.push({ring:1,x:s.ch<100?p.x:m.x,y:s.ch<100?p.y:m.y,r:s.r,c:w,t:0,l:.5});beep(s.g==='m'?900:220,.18,'sawtooth',.04,s.g==='m'?200:90);
 HITK=['q',q.id+':'+id];for(const o of kena)hurt(o,d,w);HITK=null}
// ---------- Transaksi: server jika dalam akaun, peranti jika tidak ----------
const rpTx=(jenis,arg,nama,f)=>CUS.on?euSkilAda()?cuTx(jenis,arg):{ok:0,m:'The game server needs the new version.'}:eoTx(nama,null,f);
const rpPet=id=>{const q=P.pets.find(q=>q.id===id);eoJika(q,'That eudemon is no longer here');return q};
const rpBuka=()=>eo().rupa||[],rpAda=id=>rpBuka().includes(+id);
const rupaBeli=id=>rpTx('rupa_buka',{rupa:+id},'Appearance unlocked',e=>{const v=EO_RUPA[id];eoJika(v,'This appearance is not available yet');eoJika(!rpAda(id),'This appearance is already unlocked');eoJika(P.pets.some(q=>v[2].includes(q.k)&&petBintang(q)>=v[4]),'You need a eudemon of the required race with '+v[4]+' stars or more');if(!percuma()){eoJika(e.ep>=v[3],'Not enough EP');e.ep-=v[3]}e.rupa=[...rpBuka(),+id];return v[0]+' unlocked'});
const rupaPakai=(pet,id)=>rpTx('rupa_pakai',{id:pet,rupa:+id},'',()=>{const q=rpPet(pet),v=EO_RUPA[id];if(!+id){delete q.rp;return'Initial appearance restored'}eoJika(v?.[2].includes(q.k),'This appearance is for another eudemon');eoJika(rpAda(id),'Unlock this appearance first');eoJika(petBintang(q)>=v[4],'This eudemon does not have enough stars');q.rp=+id;return'Appearance changed to '+v[0]});
const petBelajar=(pet,id)=>rpTx('pet_skil',{id:pet,skil:+id},'Eudemon skill learned',e=>{const q=rpPet(pet),s=EUSK[id];eoJika(s,'Unknown skill');eoJika(euBolehSkil(q,s),'This skill is for another kind of eudemon');eoJika(q.lv>=s.lv,'The eudemon must be level '+s.lv);eoJika(!(q.sk||[]).includes(+id),'This eudemon already knows this skill');eoGuna(e,s.b);q.sk=[...(q.sk||[]),+id];return s.n+' learned'});
const petLupa=(pet,id)=>rpTx('pet_skil_lupa',{id:pet,skil:+id},'',()=>{const q=rpPet(pet);eoJika((q.sk||[]).includes(+id),'This eudemon does not know this skill');q.sk=q.sk.filter(v=>v!==+id);if(!q.sk.length)delete q.sk;return'Skill forgotten'});
// Gift teleport: Eudemon mesti dipanggil. Masa tunggu daripada TalentType.ini (60 dan 10 saat).
const gfT={};function gfGuna(q,id){const[n,j]=EUGF[id];if(!['rawak','dekat','bandar'].includes(j))return;if(P.dead)return toast('You cannot use items now');if(!P.on.includes(q.id)||nwMati(q))return toast('Summon this eudemon first');const k=q.id+id,s=Math.ceil((gfT[k]||0)-performance.now()/1e3);if(s>0)return toast(n+': '+s+' s');gfT[k]=performance.now()/1e3+(j==='bandar'?60:10);shut();if(j==='bandar')pulangTerus();else if(j==='rawak')eoRawakTempat();else gfDekat()}
function gfDekat(){for(let i=0;i<200;i++){const a=Math.random()*6.283,r=5+Math.random()*5,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(x>2&&y>2&&x<N-2&&y<N-2&&!blocked(x,y)&&route({x,y},{x:P.x,y:P.y}).length){goal=null;P.path=[];P.target=null;P.x=x;P.y=y;for(const q of pets){q.x=x;q.y=y}return}}}
// ---------- Pratonton 3D yang bergerak dan boleh dipusing ----------
const RPV={};let rpJ=0;
function rpLihat(o,k,st,rp,yaw,skala=1){const c=uiEl('canvas','rpv',o),S=Math.min(2,window.devicePixelRatio||1),no=++rpJ;let m=null,y=yaw,t0=performance.now(),x0=null;const L=euRp(k,st,rp),h=EOR[L][0],l=Math.max(h,EOR[L][2]*1.3||0,1.2);
 const f=()=>{if(no!==rpJ||!c.isConnected||$('panel').hidden)return;setTimeout(f,FON?66:40);if(document.hidden)return;if(!c.width||c.width<2||c.width===300){c.width=Math.max(2,Math.round(c.clientWidth*S));c.height=Math.max(2,Math.round(c.clientHeight*S))}m||=animal(k,st,0,rp);if(!m.mesh)return;if(EUM[L].t.image&&EUM[L].t.image.complete===false)return;aAnimal(m,(performance.now()-t0)/1e3,0);const a=c.width/c.height,z=2/l*skala*Math.min(1,a*1.05);portrait(c,m,{s:z,y:h*z*.5,d:5.4,yaw:y});c.dataset.siap=1};
 c.onpointerdown=e=>{x0=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(x0!==null){y+=(e.clientX-x0)*.012;x0=e.clientX;RPV.y=y}};c.onpointerup=c.onpointercancel=()=>{x0=null};setTimeout(f,0);return{pusing:d=>{y+=d;RPV.y=y}}}
const rpPutar=(A,v,x1,x2,y)=>{for(const[n,x,d,l]of[['putar-kiri',x1,-.5,'Turn left'],['putar-kanan',x2,.5,'Turn right']]){const b=A.b('gbt',x,y,28,22,'',()=>v.pusing(d));b.style.backgroundImage=`url(ui/a-${n}.webp)`;b.title=b.ariaLabel=l}};
const rpButang=(A,x,y,w,h,n,l,f,s)=>{const b=A.b('gbt',x,y,w,h,s||'',f);b.style.backgroundImage=`url(ui/${n}.webp)`;b.title=b.ariaLabel=l;return b};
// ---------- Tetingkap butiran Eudemon ----------
let pbT='basic',pbH=0,pbSk=0;
function pbRangka(q,skil){const F=asalUI('petbutir',[skil?'petskil':'petbutir'],q.id+(skil?'s':pbT)),[A]=F;
 for(const[n,x,on,f]of[['List',106,0,()=>petUI()],['Skill',174,skil,()=>skil||petSkilUI(q.id)]]){const b=A.b('pbt'+(on?' on':''),x,30,64,25,n,f);b.setAttribute('aria-pressed',!!on)}
 rpButang(A,380,14,29,30,'eo-tanya','Help',()=>eoKad('p:'+q.k+':'+stage(q),'About eudemons','',['Skill: teach skills with the books sold in the Mall, group Eudemon. The eudemon uses them by itself in battle.','Gift: a hatched eudemon may already have a gift. Composing can open the next block.','Avatar: changes the look only. The strength stays the same.'],[]));rpButang(A,408,10,35,36,'eo-tutup','Close',shut);
 if(skil)rpButang(A,352,31,22,22,'eo-btn-kiri','Back',()=>petButirUI(q.id));
 for(const[n,y,l,f]of[['Knight',192,'Round Table Knights',()=>kstUI(-1)],['Look',279,'Eudemon Appearance',()=>rupaUI(q.id)]])rpButang(A,54,y,38,43,'eo-okt',l,f,n).classList.add('pbo');
 // lima kotak gift
 const g=q.gf||[];for(let i=0;i<5;i++){const id=g[i],v=EUGF[id],b=A.b('pbg'+(v?' ada':''),166+i*39.5,434,33,33,'',()=>{if(!v)return pbTip(A,i,'The gift block isn\'t activated.');const guna=['rawak','dekat','bandar'].includes(v[1]);eoKad('e:9001',v[0],'',[gfTeks(id)],guna?[['Use',()=>{$('eok')?.remove();gfGuna(q,id)}]]:[])});b.title=b.ariaLabel=v?v[0]+': '+gfTeks(id):'The gift block isn\'t activated.';if(v)uiEl('span','',b,v[1]==='bp'?v[0]:{rawak:'Rnd',dekat:'Esc',bandar:'Town',dmg:'-Dmg',hp:'HP',def:'P-Def',mdef:'M-Def',atk:'Atk'}[v[1]]);else{const k=uiEl('i','',b);k.style.backgroundImage='url(ui/a-pb-kunci.webp)'}}
 return F}
function pbTip(A,i,s){A.d.querySelector('.pbtip')?.remove();const t=A.t(Math.min(290,150+i*39.5),396,132,32,s,'pbtip');setTimeout(()=>t.remove(),2600)}
const pbSusun=()=>[...P.pets].sort((a,b)=>P.on.includes(b.id)-P.on.includes(a.id)||(b.ev||0)-(a.ev||0)||b.lv-a.lv);
function petButirUI(id){const q=P.pets.find(q=>q.id===id);if(!q)return petUI();ptPilih=q.id;const F=pbRangka(q),[A]=F,L=pbSusun(),n=L.indexOf(q),st=stage(q),e=petEo(q),lagi=()=>petButirUI(q.id);
 for(const[x,d,g,l]of[[133,-1,'a-pb-kiri','Previous eudemon'],[372,1,'a-pb-kanan','Next eudemon']])rpButang(A,x,438,14,24,g,l,()=>petButirUI(L[(n+d+L.length)%L.length].id));
 A.g('pb-gambar',105,60,146,154);const o=A.k(110,66,136,142,'pbv'),v=rpLihat(o,q.k,st,q.rp,RPV.y??.5);rpPutar(A,v,116,212,186);A.t(112,68,60,16,EN.unsur[q.u],'').style.color=UNSUR[q.u].c;
 A.g('pb-nama',262,58,152,24);const ada=P.on.includes(q.id);A.t(269,63,84,17,enPet(q),'pbn');rpButang(A,363,60,21,20,'eo-btn-edit','Rename',()=>petNamaUI(q,lagi),'Edit').classList.add('kc');rpButang(A,387,60,24,20,'eo-buang','Discard',()=>petBuangUI(q),'').classList.add('kc');
 const B=(y,a,b,w)=>{A.t(264,y,58,16,a,'pbk');const t=A.t(322,y,96,16,b,'pbv2');if(w)t.style.color=w};B(88,'Level:',q.lv);B(110,'Quality:',perpuluhan(petBintang(q))+' Star');B(132,'Type:',EN.pet[q.k]);B(154,'ID:',q.id.replace('P-',''));
 A.b('merah',262,180,74,24,ada?'Recall':'Summon',()=>{summon(q);lagi()});const gb=P.merge?.d===q;A.b('merah',340,180,74,24,gb?'Separate':'Merge',()=>{merge(q);lagi()},!ada);
 const R=Object.keys(EO_RUPA).filter(i=>EO_RUPA[i][2].includes(q.k)),buka=R.filter(rpAda).length;
 for(const[k,s,x]of[['basic','Basic',117],['intro','Intro',185],['avatar','Avatar '+buka+'/'+R.length,253]]){const b=A.b('pbtab'+(pbT===k?' on':''),x,229,k==='avatar'?74:62,22,s,()=>{pbT=k;pbH=0;lagi()});b.setAttribute('aria-pressed',pbT===k)}
 A.g('pb-jingga',97,248,318,171);
 if(pbT==='basic'){const T2=(x,y,s,w=140)=>A.t(x,y,w,16,s,'pbb'),x=nwPenuh(q),b=nwBaki(q),w=euBentuk(q.k),pw=Math.round(petPow(q)),phy=w[2]>=w[5],f=v=>gr1(v);
  T2(112,257,'HP: '+(nwMati(q)?0:Math.round(x*b))+'/'+x);T2(112,272,'EXP: '+(Math.min(1,q.xp/(need(q.lv)*.7))*100).toFixed(2)+'%');T2(262,257,nwMati(q)?'Dead':'Star Points: '+Math.round(petTitik(q)));T2(262,272,'Rebirth: '+e.r+'/'+bal('cmp.maxReborn'));
  T2(112,294,(phy?'Attack: ':'Magic Attack: ')+pw);T2(262,294,'Defense: '+Math.round(petDef(q)));T2(112,309,'Luck: '+e.l);T2(262,309,'BP: +'+perpuluhan(petBintang(q)*bal('bp.pet')+gfN(q,'bp')));
  T2(112,331,'Init HP: '+f(petMula(q,0)));T2(112,346,'Init Attack: '+f(petMula(q,1))+'/'+f(petMula(q,2)),150);T2(262,346,'Init Magic Attack: '+f(petMula(q,4))+'/'+f(petMula(q,5)),150);T2(112,361,'Init Defense: '+f(petMula(q,3)));T2(262,361,'Init Magic Defense: '+f(petMula(q,6)),150);
  const h=Math.round(bal('pet.feed')+q.lv*bal('pet.feedLv'));A.b('merah',106,384,92,24,'Feed',()=>{if(P.gold<h||q.lv>=P.lv+2)return;if(CUS.on)return eoBuatKini(cuTx('pet_makan',{id:q.id}),lagi);P.gold-=h;petXp(q,need(q.lv)*bal('pet.feedExp'));save();petbar();lagi()},P.gold<h||q.lv>=P.lv+2||nwMati(q))
   .title='Feed: '+enNo(h)+' gold';A.b('merah',201,384,112,24,'Growth Rate',()=>growthUI(q.id));A.b('merah',316,384,90,24,bolehEvolve(q)?'Evolve':'Compose',()=>{if(bolehEvolve(q)){evolveSatu(q);return}shut();pergiNenek()})}
 else if(pbT==='intro'){const s=A.sk(110,258,292,152,'pbi');for(const t of[STAGE[st-1]+', level '+q.lv+'. '+EU_KUMP[euKump(q)]+' eudemon, '+euJenis(q.k)+' attack.',EN.unsur[q.u]+' element: stronger in '+(q.u==='petir'?'every map':Object.keys(MAP_UNSUR).filter(k=>MAP_UNSUR[k]===q.u).map(k=>EN.zon[k]).join(', '))+'.',(q.ev||0)<EVOLVE.length?'Evolves to '+STAGE[(q.ev||0)+1]+' at level '+EVOLVE[q.ev||0]+'.':'Highest stage.',...petButir(q),'A eudemon can be up to 2 levels above you.'])uiEl('p','',s,t)}
 else{const K=[0,...R],m=Math.max(1,Math.ceil(K.length/3));pbH=Math.min(pbH,m-1);K.slice(pbH*3,pbH*3+3).forEach((r,i)=>{const x=112+i*98,b=A.b('pba'+((q.rp||0)==r?' on':''),x+4,262,82,82,'',()=>r&&!rpAda(r)?rupaUI(q.id,r):eoBuatKini(rupaPakai(q.id,r),lagi));b.title=b.ariaLabel=r?EO_RUPA[r][0]:'Initial';const c=uiEl('canvas','',b);c.width=c.height=164;ikonKe(c,'p:'+q.k+':'+st+(r?':'+r:''));if(!r)uiEl('u','',b,'Initial');A.t(x-2,346,94,15,r?EO_RUPA[r][0]:'Initial','kc');
   if(r&&!rpAda(r))A.b('merah',x+2,364,86,24,'Go Unlock',()=>rupaUI(q.id,r));else A.b('merah',x+2,364,86,24,(q.rp||0)==r?'In use':'Use',()=>eoBuatKini(rupaPakai(q.id,r),lagi),(q.rp||0)==r)});if(!R.length)A.t(214,300,180,40,'This eudemon has no other appearance.','kc');if(m>1){rpButang(A,100,292,14,24,'a-pb-kiri','Previous page',()=>{pbH=(pbH+m-1)%m;lagi()});rpButang(A,399,292,14,24,'a-pb-kanan','Next page',()=>{pbH=(pbH+1)%m;lagi()})}}
 F.pulih()}
function petNamaUI(q,lepas){eoKad('p:'+q.k+':'+stage(q),'Rename eudemon',UNSUR[q.u].c,['Up to '+NAMA_PET+' characters. Leave empty for the default name, '+EN.pet[q.k]+'.'],[['Save',()=>simpan()]],d=>{const i=uiEl('input','nmpet',d);i.maxLength=NAMA_PET;i.value=enPet(q);i.setAttribute('aria-label','Eudemon name');eoInput(i,()=>simpan());petNamaUI.i=i;setTimeout(()=>{i.focus();i.select()},0)});
 function simpan(){const v=bersihNama(petNamaUI.i.value);$('eok')?.remove();if(CUS.on)return void eoBuatKini(cuTx('pet_nama',{id:q.id,nama:v===PET[q.k].n?'':v}),lepas);if(!v||v===PET[q.k].n)delete q.n;else q.n=v;save();petbar();lepas()}}
function petBuangUI(q){const k=!!kstAda(q.id);eoKad('p:'+q.k+':'+stage(q),'Discard '+enPet(q)+'?',UNSUR[q.u].c,[STAGE[stage(q)-1]+', level '+q.lv+'. '+(k?'This Eudemon has been appointed as knight of the round table.':'This eudemon will be gone for good.')],[['Yes, discard',()=>{$('eok')?.remove();if(CUS.on)return eoBuatKini(cuBuangPet(q),petUI);P.on=P.on.filter(i=>i!==q.id);P.pets.splice(P.pets.indexOf(q),1);syncPets();save();petbar();petUI()},k]])}
// ---------- Tab Skill: lapan baris berikon dengan bar tatal ----------
function petSkilUI(id){const q=P.pets.find(q=>q.id===id);if(!q)return petUI();ptPilih=q.id;const F=pbRangka(q,1),[A]=F,s=A.sk(110,55,312,364,'pss'),lagi=()=>petSkilUI(q.id),L=pbSusun(),n=L.indexOf(q);
 for(const[x,d,g,l]of[[133,-1,'a-pb-kiri','Previous eudemon'],[372,1,'a-pb-kanan','Next eudemon']])rpButang(A,x,438,14,24,g,l,()=>petSkilUI(L[(n+d+L.length)%L.length].id));
 const tahu=euSkilList(q),lain=Object.keys(EUSK).map(Number).filter(i=>!tahu.includes(i)&&euBolehSkil(q,EUSK[i])),S=[...tahu,...lain];while(S.length<8)S.push(0);
 A.t(244,34,106,18,enPet(q),'pbn');
 S.forEach((i,j)=>{const r=uiEl('div','psr'+(j%2?' gn':'')+(i&&!tahu.includes(i)?' blm':''),s),k=uiEl('div','psk',r);if(!i)return;const v=EUSK[i],c=uiEl('canvas','',k);c.width=c.height=64;skIkon(c,v.i);const t=uiEl('div','pst',r);uiEl('b','',t,v.n).dataset.asli=1;r.title=v.k;uiEl('small','',t,(v.ch<100?v.ch+'% chance':'Every '+bal('pet.skillCd')+' s')+': '+(v.pc?v.pc+'% damage':'attack +'+v.f)+(v.max>1?', area':''));
  const ada=tahu.includes(i),b=uiEl('button','ab merah',r,ada?'Forget':eo().it[v.b]?'Learn':'Get book');b.onclick=()=>ada?eoKad('e:9001','Forget '+v.n+'?','',['The skill book is not returned.'],[['Forget',()=>{$('eok')?.remove();eoBuatKini(petLupa(q.id,i),lagi)}]]):eo().it[v.b]?eoBuatKini(petBelajar(q.id,i),lagi):mallUI('Eudemon');if(!ada){b.disabled=q.lv<v.lv||!euSkilAda();if(q.lv<v.lv)uiEl('small','psl',t,'Eudemon level '+v.lv)}});F.pulih()}
// ---------- Eudemon Appearance ----------
let rpK=0,rpH=0,rpM=null,rpB=0,rpS=0;
function rupaUI(pet,id){if(pet!==undefined){rpM=pet;RPV.y=.5;rpH=-1}if(id)rpK=+id;const q0=P.pets.find(q=>q.id===rpM);let L=Object.keys(EO_RUPA).map(Number).filter(i=>(!rpB||rpAda(i))&&(!rpS||P.pets.some(q=>EO_RUPA[i][2].includes(q.k))));
 const punya=i=>P.pets.some(q=>EO_RUPA[i][2].includes(q.k)),semua=Object.keys(EO_RUPA);L.sort((a,b)=>(q0?EO_RUPA[b][2].includes(q0.k)-EO_RUPA[a][2].includes(q0.k):0)||punya(b)-punya(a)||a-b);
 if(!L.includes(rpK)||pet!==undefined&&!id)rpK=L[0]||0;const m=Math.max(1,Math.ceil(L.length/4));if(rpH<0)rpH=Math.max(0,L.indexOf(rpK)/4|0);rpH=Math.min(rpH,m-1);
 const F=asalUI('petrupa',['petrupa'],'r'),[A]=F,lagi=()=>rupaUI();A.tajuk(221,24,300,26,'Eudemon Appearance');A.tutup(700,22);
 for(const[s,x,w,on,f]of[['Unlocked',436,78,rpB,()=>{rpB=rpB?0:1;rpH=0;lagi()}],['Your Eudemons',516,112,rpS,()=>{rpS=rpS?0:1;rpH=0;lagi()}]]){const b=A.b('rpc'+(on?' on':''),x,66,w,22,s,f);b.setAttribute('role','checkbox');b.setAttribute('aria-checked',!!on)}
 A.t(628,70,78,16,'Classic: '+rpBuka().filter(i=>EO_RUPA[i]).length+'/'+semua.length,'rpn');
 L.slice(rpH*4,rpH*4+4).forEach((i,j)=>{const v=EO_RUPA[i],x=446+(j%2)*131,y=104+(j>>1)*182,b=A.b('rpd'+(i===rpK?' on':'')+(rpAda(i)?' ada':''),x,y,117,168,'',()=>{rpK=i;lagi()});b.title=b.ariaLabel=v[0];if(RP_KAD.has(v[6]))b.style.backgroundImage=`url(ui/a-r-${v[6]}.webp)`;else{const c=uiEl('canvas','',b);c.width=c.height=192;ikonKe(c,'p:'+v[2][0]+':1:'+i)}uiEl('span','',b,v[0]);if(rpAda(i))uiEl('u','',b,'Unlocked')});
 if(!L.length)A.t(446,220,248,40,'No appearance to show.','kc');
 rpButang(A,506,476,14,24,'a-pb-kiri','Previous page',()=>{rpH=(rpH+m-1)%m;lagi()});A.t(526,480,64,18,rpH+1+'/'+m,'kc');rpButang(A,596,476,14,24,'a-pb-kanan','Next page',()=>{rpH=(rpH+1)%m;lagi()});
 const v=EO_RUPA[rpK];if(v){const o=A.k(38,62,386,322,'rpb'),V=rpLihat(o,v[2][0],3,rpK,RPV.y??.5,.92);rpPutar(A,V,122,310,350);const calon=P.pets.filter(q=>v[2].includes(q.k)),layak=calon.filter(q=>petBintang(q)>=v[4]),q=layak.find(q=>q.id===rpM)||layak[0],B=A.k(84,384,300,88,'rpi');uiEl('b','',B,v[0]);
  const r=(a,b,buruk)=>{const d=uiEl('div','',B);uiEl('span','',d,a+' ');uiEl('em',buruk?'x':'',d,b)};r('Cost to Unlock:',enNo(v[3])+' EPs'+(percuma()?' (free now)':''),!rpAda(rpK)&&!percuma()&&eo().ep<v[3]);r('Required Star:',v[4]+' ★',!layak.length&&calon.length>0);r('Required Race:',v[2].map(k=>EN.pet[k]).join(', '),!calon.length);
  if(!rpAda(rpK))A.b('rpu',164,474,140,26,'Unlock',()=>eoBuatKini(rupaBeli(rpK),lagi),!layak.length);else if(q){const on=q.rp===rpK;A.b('merah',156,474,156,26,on?'Initial appearance':'Use on '+enPet(q),()=>eoBuatKini(rupaPakai(q.id,on?0:rpK),lagi))}}
 F.pulih()}
