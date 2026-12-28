// Tetingkap gaya EO (binaan ujian peribadi): Eudemon, Batch Hatcher, Bag, Skill (Common dan XP) dan PK Mode.
// Menggantikan begUI, skillUI dan petUI yang lama. Semua kedudukan ditulis dalam piksel gambar asal ui/eo-*.webp.
// Teks dalam tetingkap ini Inggeris sahaja. Ia hanya membaca dan mengubah P melalui fungsi game yang sedia ada.
const EN={
 kelas:Object.fromEntries(Object.keys(CLS).map(k=>[k,CLS[k].n])),slot:{senjata:'Weapon',baju:'Armor',azimat:'Amulet'},
 rar:['Common','Fine','Mystic','Heirloom'],unsur:{api:'Fire',air:'Water',angin:'Wind',tanah:'Earth',petir:'Thunder'},
 wpn:{keris:'Kris',tombak:'Spear',kapak:'Axe',besi:'Iron Sword',darah:'Blood Sword',petir:'Thunder Sword',naga:'Dragon Sword',dewa:'Divine Sword',tongkat:'Staff',kipas:'Fan',bola:'Spirit Orb',kayu:'Wooden Staff',ular:'Snake Staff',bulan:'Moon Staff',busur:'Bow',sumpit:'Blowpipe',gading:'Ivory Bow'},
 armor:{baju:['Woven Armor','Scale Armor','Root Armor'],azimat:['Dew Locket','Ember Locket','Moon Locket']},
 skill:{pendekar:['Wind Slash','Earth Stomp','War Cry','Kris Storm'],pawang:['Ember Orb','Dew Drop','Root Grip','Star Rain'],rimbawan:['Twin Arrows','Thorn Trap','Wind Step','Arrow Rain']},
 zon:{treecity:'Elven City',wetland01:'Misty Marsh','gob-decis':'Gobi Desert',fenland01:'Dark Marsh',island:'Island',iceland:'Icy Land',volcano:'Volcano',cronus:'Cronus',market:'Market',kota:'Pusaka City',rimba:'Misty Jungle',gurun:'Ember Desert',paya:'Dark Swamp',ais:'Ice Land',api:'Volcano'},

 pet:Object.fromEntries(Object.keys(EOE).map(k=>[k,EOE[k][0]]))};
const enPet=q=>q.n||EN.pet[q.k]||PET[q.k].n,enTelur=e=>(EN.pet[e.k]||PET[e.k].n)+' Egg',enItem=i=>(i.slot==='senjata'?'Weapon':EN.armor[i.slot][Math.min(2,i.lv/6|0)])+' ('+EN.rar[i.r]+')'+(i.p?' +'+i.p:''),
 enStat=i=>({senjata:'Attack +',baju:'Defense +',azimat:'HP +'})[i.slot]+itemVal(i),enNo=v=>Math.floor(v).toLocaleString('en-US'),tiadaEO=()=>toast('Not available in this game yet');
// Mesej fungsi game yang dipanggil dari tetingkap ini
const EO_BUKA=['bag','pet','hatch','skill','pk'],EO_MSG=[
 [/^Telur menetas! (.*) unsur (\S+?),? .*$/,(m,n,u)=>'An egg has hatched! '+n+', '+(EN.unsur[Object.keys(UNSUR).find(k=>UNSUR[k].n===u)]||u)+' element.'],[/^Tempat tetas penuh$/,'All hatching slots are in use'],
 [/^(.*) berevolusi menjadi (.*)!$/,'$1 evolved to $2!'],[/^(\d+) evolusi berjaya!$/,'$1 evolution(s) completed!'],[/^Belum ada pet yang layak.*$/,()=>'No eudemon can evolve yet. Adult needs level '+EVOLVE[0]+', Legendary needs level '+EVOLVE[1]+'.'],
 [/^Berpisah daripada (.*)$/,'Separated from $1'],[/^Gabung sedia dalam (\d+) saat$/,'Merge is ready in $1 s'],[/^Panggil satu pet dahulu$/,'Summon a eudemon first'],[/^Bergabung dengan (.*?)[.!].*$/,'Merged with $1'],
 [/^Pasang senjata kedua dalam Beg$/,'Set a second weapon first'],[/^Ubat habis.*$/,'No potions left. Buy more from Mother Suri.'],[/^Tenaga tak cukup$/,'Not enough MP'],[/dibuka pada level (\d+)$/,m=>'Unlocks at level '+m.match(/\d+$/)[0]],
 [/^Mod PK\..*$/,'PK Mode. Cronus and Market stay safe areas.'],[/^Mod Aman\.$/,'Peace Mode.']];
{const asal=toast;toast=s=>{if(EO_BUKA.includes(open)){if(P?.eq?.senjata&&s===itemName(P.eq.senjata))s=enItem(P.eq.senjata);for(const[r,t]of EO_MSG)if(r.test(s)){s=s.replace(r,t);break}}asal(s)}}
// Tetingkap: gambar latar, butang bergambar dan kad butiran
function eoWin(cls,img,W,H,ph){const p=$('panel'),lama=p.classList.contains(cls)?p.scrollTop:0,t=tetingkap('eo '+cls,'eo-'+img,W,H,ph),{d,di,btn}=t;p.scrollTop=lama;
 const gbr=(e,g)=>{e.classList.add('gb');e.style.backgroundImage='url(ui/eo-'+g+'.webp)';return e};
 return{...t,p,gbr,img:(g,x,y,w,h,c)=>gbr(di(uiEl('div',c,d),x,y,w,h),g),tb:(g,x,y,w,h,label,f,s,c)=>{const b=gbr(btn(x,y,w,h,label,f,c),g);if(w<36&&!/edit|sum|tambah|tetas/.test(g))b.classList.add('kcl');if(s)uiEl('span','',b,s);return b},
  kad:(ikon,nama,warna,baris,aksi)=>{butir(ikon,nama,warna,baris,aksi);const b=$('butir'),v=Math.min(p.clientHeight||1e4,innerHeight);b.querySelector('.act').lastChild.textContent='Close';b.setAttribute('aria-label',nama);b.style.inset='0 0 auto';b.style.top=Math.max(4,p.scrollTop+(v-b.offsetHeight)/2)+'px';return b},
  kanvas:(k,o,n=128)=>{const c=uiEl('canvas','',o);c.width=c.height=n;ikonKe(c,k);return c}}}
const eoInput=(i,f)=>{for(const n of['keydown','keyup'])i.addEventListener(n,e=>{e.stopPropagation();if(n==='keydown'&&e.key==='Enter')f();if(n==='keydown'&&e.key==='Escape'){$('butir')?$('butir').remove():shut()}})};

// ---------- Bag ----------
let bgT=0,bgH=0;
function begUI(){open='bag';const{btn,teks,tb,img,kad,kanvas,gbr}=eoWin('eobeg','beg-bg',410,232),s=stats(),lagi=()=>{save();begUI()},buang=i=>P.bag.splice(P.bag.indexOf(i),1),brg=[],mat=[];
 const tambah=(i,tanda,aksi)=>{const e=P.eq[i.slot],df=itemVal(i)-(e&&!tanda?itemVal(e):0);brg.push({k:kunciItem(i),nama:enItem(i),w:RAR[i.r][1],e:tanda,n:i.p?'+'+i.p:'',b:[EN.slot[i.slot]+(tanda?', '+tanda.toLowerCase():''),enStat(i)+(!tanda&&e&&df>0?' (better by +'+df+')':''),''],a:aksi})};
 for(const t in SLOT)if(P.eq[t]&&!CUS.on)tambah(P.eq[t],'Equipped',[]);
 if(P.eq2)tambah(P.eq2,'Second weapon',[['Switch weapon',()=>{swap();lagi()}]]);

 const murah=P.bag.filter(i=>i.r<2);eoBeg(brg,mat,lagi);
 for(const i of P.bag)tambah(i,'',[['Equip',()=>{const e=P.eq[i.slot];buang(i);if(e)P.bag.push(e);P.eq[i.slot]=i;lagi()}],...(i.slot==='senjata'?[['Set as second',()=>{buang(i);if(P.eq2)P.bag.push(P.eq2);P.eq2=i;lagi()},0,1]]:[]),['Sell for '+enNo(itemVal(i)*3)+' gold',()=>{buang(i);P.gold+=itemVal(i)*3;lagi()},0,1],...(i.r<2&&murah.length>1?[['Sell all Common and Fine ('+murah.length+')',()=>{for(const m of murah)P.gold+=itemVal(m)*3;P.bag=P.bag.filter(m=>m.r>1);lagi()},0,1]]:[])]);
 for(const L of[brg,mat]){const P0=L.filter(v=>v.e),R=tidyIsih('b',L.filter(v=>!v.e));L.splice(0,L.length,...P0,...R)}
 const tab=[['Item '+(P.bag.length+eo().bag.length)+'/'+EO_CFG.beg,brg],['Quest 0',[]],['MAT '+mat.reduce((a,v)=>a+(+v.n||0),0),mat],['D.Fire 0',[]],['Curio 0',[]]],isi=bgT===1?[]:tab[bgT][1],ms=Math.max(1,Math.ceil(isi.length/40));bgH=Math.min(bgH,ms-1);
 tab.forEach(([n],i)=>tb('beg-tab'+(i===bgT?'-on':''),12+i*73,9,73,23,n,()=>{bgT=i;bgH=0;begUI()},n,'tab').setAttribute('aria-pressed',i===bgT));
 for(let j=0;j<40;j++){const v=isi[bgH*40+j],x=22+(j%10)*35.6,y=38+(j/10|0)*36.4;if(!v){img('beg-petak',x,y,34,34);continue}
  const b=gbr(btn(x,y,34,34,v.nama+'\n'+v.b.filter(Boolean).join('\n'),()=>kad(v.k,v.nama,v.w,v.b,v.a),'sl ada'),'beg-petak');b.setAttribute('aria-label',v.nama);if(v.w&&v.w!==EOQC[0])b.style.setProperty('--r',v.w+'aa');if(v.srt)seretIkut(b,()=>({q:v.srt}),1);kanvas(v.k,b);if(v.n)uiEl('span','n',b,v.n);if(v.e)uiEl('span','e',b,v.e==='Equipped'?'E':'2')}
 if(!isi.length)teks(60,100,270,24,[ ,'No quest items in this game yet','No materials','No Divine Fire items in this game yet','No curio items in this game yet'][bgT]||'Empty','ksg');
 tb('atas',384,127,17,13,'Previous page',()=>{bgH=Math.max(0,bgH-1);begUI()});teks(379,143,28,16,bgH+1+'/'+ms,'tg');tb('bawah',384,162,17,13,'Next page',()=>{bgH=Math.min(ms-1,bgH+1);begUI()});
 img('emas',16,195,35,22);img('beg-medan',60,196,109,20);teks(65,196,86,20,enNo(P.gold),'nil').title='Gold';tb('beg-tambah',150,196.5,19,19,'Add gold',()=>questUI('hunt'));
 img('ep',197,197,21,18);img('beg-medan',226,196,108,20);teks(231,196,98,20,enNo(eo().ep),'nil').title='EP: earned from quests, hunts, sign-in and the Root King';
 tb('tanya2',341,196.5,19,19,'Character stats',()=>kad('beg','Character stats','',[EN.kelas[P.cls]+', level '+P.lv,'Attack '+Math.round(s.atk)+', defense '+Math.round(s.def)+', HP '+Math.round(s.hp)+', MP '+Math.round(s.mp),'Gear in bag: '+eo().bag.length+' of '+EO_CFG.beg+'.','Tap an item to equip, use or sell it.'],[]));
 tb('beg-tidy',364,195,37,22,'Tidy',()=>{const u=Object.keys(SLOT);P.bag.sort((a,b)=>u.indexOf(a.slot)-u.indexOf(b.slot)||b.r-a.r||itemVal(b)-itemVal(a));tidyBuat('b',[...brg,...mat].filter(v=>!v.e).map(v=>({s:v.s||'0'})));bgH=0;lagi()},'Tidy');
 tb('tutup',378,-4,34,35,'Close',shut)}

// ---------- Skill: Common dan XP ----------
let skTab=0,skMuka=0;
function enSkill(s,i){const o=s[5],q=skm(i),pc=v=>Math.round(v*100)+'%',b=o.stun?', stuns for '+o.stun+' s':'';return{aoe:()=>'Hits every monster around you for '+pc(o.m*q)+' attack'+b,proj:()=>'Shot at the target for '+pc(o.m*q)+' attack'+b,rain:()=>o.n+' hits in a row, '+pc(o.m*q)+' attack each',heal:()=>'Restores '+pc(o.m*q)+' HP',buff:()=>[['atk','Attack'],['def','Defense'],['spd','Speed']].filter(k=>o[k[0]]).map(k=>k[1]+' +'+pc(o[k[0]]-1)).join(', ')+' for '+Math.round(o.t*q)+' s'}[s[4]]()}
function skillUI(t){open='skill';if(typeof t==='number'){skTab=t;skMuka=0}
 const{btn,teks,tb,img,kad,gbr}=eoWin('eoskill','skill-bg',286,429),sk=skTab?[]:CLS[P.cls].sk,nm=EN.skill[P.cls],ms=Math.max(1,Math.ceil(sk.length/6));skMuka=Math.min(skMuka,ms-1);
 teks(25,8,176,17,'Skill','jdl');tb('tanya2',235,7,19,19,'Help',()=>kad('skill','Skill','',['Skills level up when you use them, up to level 10. Each level adds 12% to the effect.','Tap a skill for details, to use it or to select it. On PC, right click casts the selected skill.','XP skills do not exist in this game yet.'],[]));tb('x',258,8,18,17,'Close',shut);
 ['Common','XP Skill','Life','Social'].forEach((n,i)=>tb(i===skTab?'oren':'bata',45+i*51,45,48,19,n,()=>skillUI(i),n,'tab'+(i===skTab?' on':'')).setAttribute('aria-pressed',i===skTab));
 for(let j=0;j<6;j++){const i=skMuka*6+j,s=sk[i],y=77+j*49;img('skill-baris',71,y,192,42);if(!s){img('hatch-petak',28,y+1,39,39);continue}
  const q=P.sk[i],kunci=P.lv<s[1],b=btn(26,y-1,239,44,nm[i],()=>kad('i'+i,nm[i],'',[kunci?'Unlocks at level '+s[1]:'Level '+q.lv+(q.lv>9?' (max)':', EXP '+q.xp+'/'+skn(q.lv)),enSkill(s,i),'MP '+s[2]+', cooldown '+s[3]+' s, key F'+(i+1)],[['Use',()=>{shut();BTN[i].f()},kunci],[sel===i?'Selected':'Select',()=>{choose(i);skillUI()},kunci||sel===i,1]]),'skb'+(kunci?' kc':'')+(sel===i&&!kunci?' on':''));
  const c=uiEl('canvas','',b);c.width=c.height=112;icon(c.getContext('2d'),i);uiEl('b','',b,nm[i]+' Lv:'+(kunci?0:q.lv));uiEl('small','',b,kunci?'Unlocks at level '+s[1]:'EXP: '+(q.lv>9?'Max':q.xp+'/'+skn(q.lv)));uiEl('i','',b,'F'+(i+1));uiEl('u','',b,'MP '+s[2]+'  CD '+s[3]+'s')}
 if(!sk.length)teks(78,190,178,60,[ ,'No XP skills. This game does not have XP skills yet.','No life skills in this game yet.','No social skills in this game yet.'][skTab],'ksg');
 tb('btn-kiri',95,371,19,19,'Previous page',()=>{skMuka=Math.max(0,skMuka-1);skillUI()});img('beg-medan',121,371,41,19);teks(121,371,41,19,skMuka+1+'/'+ms,'tg');tb('btn-kanan',169,371,19,19,'Next page',()=>{skMuka=Math.min(ms-1,skMuka+1);skillUI()})}

// ---------- Eudemon ----------
let ptPilih=null,ptH=0,ptT=0;
const enNilai=q=>'Quality '+perpuluhan(petBintang(q))+' star',enKuat=u=>u==='petir'?'every map':Object.keys(MAP_UNSUR).filter(k=>MAP_UNSUR[k]===u).map(k=>EN.zon[k]).join(', ');
// Telefon: dua baris kad (dua lajur jika skrin cukup lebar); lajur kedua memakai bahagian gambar yang sama
function petUI(){open='pet';const nB=4,{d,di,btn,teks,tb,img,kad,kanvas,gbr}=eoWin('eopet','pet-bg',439,489),pk=q=>'p:'+q.k+':'+stage(q),lagi=()=>{save();petbar();petUI()};
 const susun=[...P.pets].sort((a,b)=>P.on.includes(b.id)-P.on.includes(a.id)||(b.ev||0)-(a.ev||0)||b.lv-a.lv),ms=Math.max(1,Math.ceil(susun.length/nB));ptH=Math.min(ptH,ms-1);if(!P.pets.some(q=>q.id===ptPilih))ptPilih=susun[0]?.id??null;
 const pilih=f=>()=>{const q=P.pets.find(q=>q.id===ptPilih);q?f(q):toast('You have no eudemon yet. Hatch an egg first.')};
 const tukarNama=q=>{const b=kad(pk(q),'Rename eudemon',UNSUR[q.u].c,['Up to '+NAMA_PET+' characters. Leave empty for the default name, '+EN.pet[q.k]+'.'],[['Save',simpan]]),i=document.createElement('input');i.className='nmpet';i.maxLength=NAMA_PET;i.value=enPet(q);i.setAttribute('aria-label','Eudemon name');
  function simpan(){const v=bersihNama(i.value);if(CUS.on)return void eoBuatKini(cuTx('pet_nama',{id:q.id,nama:v===PET[q.k].n?'':v}),petUI);if(!v||v===PET[q.k].n)delete q.n;else q.n=v;lagi()}eoInput(i,simpan);b.querySelector('.act').before(i);i.focus();i.select()};
 const kompos=q=>kad(pk(q),'Compose '+enPet(q),UNSUR[q.u].c,['Composing is done with Granny Kebayan in Cronus.','Star composing: two '+EN.pet[q.k]+' at level '+KOMPOS_LV+' or higher. Main Attribute composing: main level '+bal('cmp.main')+', minor level '+bal('cmp.minor')+'.'],[['Go to Granny Kebayan',()=>{shut();pergiNenek()}]]);
 const lihat=pilih(q=>{const h=Math.round(bal('pet.feed')+q.lv*bal('pet.feedLv'));kad(pk(q),enPet(q),UNSUR[q.u].c,[STAGE[stage(q)-1]+', level '+q.lv+', '+enNilai(q)+'. Power '+Math.round(petPow(q))+'.',EN.unsur[q.u]+' element: power +'+Math.round(UNSUR_KUAT*100-100)+'% in '+enKuat(q.u)+'.',(q.ev||0)<EVOLVE.length?'Evolves to '+STAGE[(q.ev||0)+1]+' at level '+EVOLVE[q.ev||0]+'.':'Highest stage.',...petButir(q),'A eudemon can be up to 2 levels above you.','ID: '+q.id],
  [['Feed: '+enNo(h)+' gold',()=>{if(P.gold<h||q.lv>=P.lv+2)return;if(CUS.on)return eoBuatKini(cuTx('pet_makan',{id:q.id}),petUI);P.gold-=h;petXp(q,need(q.lv)*bal('pet.feedExp'));lagi()},P.gold<h||q.lv>=P.lv+2],['Growth Rate',()=>growthUI(q.id),0,1],['Rename',()=>tukarNama(q),0,1],['Compose',()=>kompos(q),0,1],['Evolve All',evolveSemua,0,1]])});tb('tab',106,30,64,25,'Detail',lihat,'Detail','tab');
 tb('tab',174,30,64,25,'Skill',pilih(q=>kad(pk(q),enPet(q),UNSUR[q.u].c,['This eudemon has no skills. Eudemon skills do not exist in this game yet.'],[])),'Skill','tab');
 teks(317,33,62,20,'Out '+P.on.length+'/'+hadPet(),'pan');
 tb('tanya',380,14,29,30,'Help',()=>kad('t:'+EU_ASAL,'About eudemons','',['Tap an egg in the inventory to start hatching ('+TETAS/60e3+' min). Hatching eggs are on the left.','Evolve: Adult at level '+EVOLVE[0]+', Legendary at level '+EVOLVE[1]+'.','Compose at Granny Kebayan in Cronus: Star from level '+KOMPOS_LV+', Main Attribute from level '+bal('cmp.main')+' with a level '+bal('cmp.minor')+' minor.','Element bonus: '+Object.keys(UNSUR).map(u=>EN.unsur[u]+' in '+enKuat(u)).join('; ')+'.','You can summon '+hadPet()+' at once, but never two of the same kind.'],[]));
 tb('tutup',408,10,35,36,'Close',shut);
 for(let j=0;j<nB;j++){const q=susun[ptH*nB+j],y=55+j*84;if(!q){img('pet-kad',121,y,304,82,'kosong');teks(197,y+37,55,16,'Level:','lb');teks(255,y+37,60,16,'Quality:','lb');continue}
  const on=P.on.includes(q.id),gb=P.merge?.d===q,n=enPet(q),w=on?' em':'';
  const s=tb(on?'pet-emas':'pet-kad',121,y,304,82,'Select '+n,()=>{ptPilih=q.id;petUI()},'','kd');s.setAttribute('aria-pressed',q.id===ptPilih);if(q.id===ptPilih)img('pet-pilih',121,y,304,82,'pl');
  const c=di(uiEl('div','pic',d),130,y+11,57,57);kanvas(pk(q),c,150);
  const u=teks(98,y+8,22,68,EN.unsur[q.u],'uns');u.style.color=UNSUR[q.u].c;u.title=EN.unsur[q.u]+' element';
  teks(200,y+9,90,20,n,'nmp');tb('btn-edit',291,y+8.5,21,21,'Rename '+n,()=>tukarNama(q),'Edit','kc2');
  tb('btn-sum',322,y+9,34,21,(on?'Recall ':'Summon ')+n,()=>{summon(q);petUI()},on?'rest':'sum','kc2');if(on)tb('btn-sum',360,y+9,40,21,(gb?'Separate from ':'Merge with ')+n,()=>{merge(q);petUI()},gb?'split':'merge','kc2');
  const l=(x,w0,a,b)=>{const e=teks(x,y+37,w0,16,a,'lb'+w);uiEl('i','',e,b)};l(197,60,'Level: ',q.lv);l(255,90,'Quality: ',perpuluhan(petBintang(q))+' Star');img('hati',204,y+54,22,19).title='Loyalty';
  if(bolehEvolve(q))tb('oren',330,y+54,62,19,'Evolve '+n,()=>evolveSatu(q),'Evolve','kc2 htm')}
 tb('okt',55,192,38,43,'Round Table Knights',()=>kstUI(-1),'Knight','okt');tb('okt',54,279,38,43,'Look at the chosen eudemon',lihat,'Look','okt');
 // bawah: sedang ditetas (kiri) dan telur dalam simpanan (kanan)
 const petak=(x0,j)=>[x0+(j%3)*37.4,398+(j/3|0)*37.5,34,34],mt=Math.max(1,Math.ceil(P.telur.length/6));ptT=Math.min(ptT,mt-1);
 teks(91,397,17,74,'Hatch','tgk');img('pet-petak',108,396,110,74);img('pet-petak',269,396,110,74);
 P.tetas.forEach((e,j)=>{const b=btn(...petak(109,j),enTelur(e)+' is hatching',()=>kadTetas(kad,e),'sl tts');kanvas('t:'+e.k,b);uiEl('span','n',b,bakiTetas(e)).dataset.siap=e.siap});
 tb('btn-tetas',221,395,29,76,'Batch Hatcher',()=>panel('hatch'),'Batch Hatch','bht');
 const ti=btn(252,396,16,75,'Egg inventory, page '+(ptT+1)+' of '+mt,()=>{ptT=(ptT+1)%mt;petUI()},'tgk');ti.textContent='Eud Inventory';
 P.telur.slice(ptT*6,ptT*6+6).forEach((e,j)=>{const b=btn(...petak(270,j),enTelur(e),()=>kadTelur(kad,e,petUI),'sl');kanvas('t:'+e.k,b)});
 tb('buang',392,398,27,33,'Discard',pilih(q=>kad(pk(q),'Discard '+enPet(q)+'?',UNSUR[q.u].c,[STAGE[stage(q)-1]+', level '+q.lv+', '+enNilai(q)+'. '+(kstAda(q.id)?'This Eudemon has been appointed as knight of the round table.':'This eudemon will be gone for good.')],[['Yes, discard',()=>{if(CUS.on)return eoBuatKini(cuBuangPet(q),petUI);P.on=P.on.filter(i=>i!==q.id);P.pets.splice(P.pets.indexOf(q),1);syncPets();lagi()},!!kstAda(q.id)]])));teks(382,430,46,13,'Discard','bgn');
 tb('kiri',381,447,13,22,'Previous page',()=>{ptH=Math.max(0,ptH-1);petUI()});teks(393,449,25,18,ptH+1+'/'+ms,'tg');tb('kanan',417,447,13,22,'Next page',()=>{ptH=Math.min(ms-1,ptH+1);petUI()})}
function kadTetas(kad,e){kad('t:'+e.k,enTelur(e),'',[Date.now()<e.siap?'Hatches in '+bakiTetas(e)+'. The time keeps running while the game is closed.':'Ready, but you already have '+PET_MAX+' eudemons. Compose or discard one first.'],[])}
function kadTelur(kad,e,lepas){const penuh=P.tetas.length>=TETAS_MAX;kad('t:'+e.k,enTelur(e),'',['Hatches in '+TETAS/60e3+' minutes. The element is random: Fire, Water, Wind, Earth, or rarely Thunder.',penuh?'All '+TETAS_MAX+' hatching slots are in use.':''],[['Hatch',()=>{mulaTetas(e);lepas()},penuh]])}

// ---------- Batch Hatcher: 40 petak, telur yang sedang ditetas dahulu, kemudian telur dalam simpanan ----------
let htJ=null,htP=null;
let htH=0;
function tetasUI(){open='hatch';htJ=PET[htJ]?htJ:P.telur[0]?.k||EU_ASAL;const{d,di,btn,teks,tb,img,kad,kanvas}=eoWin('eohatch','hatch-bg',467,531),ada=P.telur.filter(e=>e.k===htJ),ruang=TETAS_MAX-P.tetas.length,pet=P.pets.find(q=>q.id===htP),harga=euHarga(htJ);
 teks(27,8,367,17,'Eudemon Batch Hatcher','jdl');tb('tanya2',416,6.5,19,19,'Help',()=>kad('t:'+htJ,'Batch Hatcher','',['Hatch All puts eggs of the chosen type into the free hatching slots. '+TETAS_MAX+' eggs can hatch at once and each takes '+TETAS/60e3+' minutes.','Buy costs the same as in Mother Suri\'s shop.','Enter the ID of one of your eudemons, or pick it from the list, to look it up.','Identify and Convert do not exist in this game yet.'],[]));tb('x',439,8,18,17,'Close',shut);
 teks(13,40,176,62,'Hatching '+P.tetas.length+'/'+TETAS_MAX+'.  Eggs '+P.telur.length+'/'+TELUR_MAX+'.  Only eggs of the same type hatch together. Type: '+EN.pet[htJ],'mrh');
 img('hatch-medan',13,108,107,20);img('pilih',124,107,22,22);const s=di(uiEl('select','plh',d),13,107,134,22);s.setAttribute('aria-label','Select eudemon');for(const k in PET){const n=P.telur.filter(e=>e.k===k).length;uiEl('option','',s,EN.pet[k]+' Egg'+(n?' x'+n:'')).value=k}s.value=htJ;s.onchange=()=>{htJ=s.value;tetasUI()};
 const penuh=P.telur.length>=TELUR_MAX;tb('oren',150,108,43,20,'Buy an egg',()=>kad('t:'+htJ,'Buy '+EN.pet[htJ]+' Egg','',[EU_KUMP[EOE[htJ][1]]+' eudemon. '+euJenis(htJ)+' attack.','Price: '+enNo(harga.c)+' '+euMata(harga)+'. You have '+enNo(euBaki(harga))+'.',penuh?'Your egg inventory is full.':euBaki(harga)<harga.c?'Not enough '+euMata(harga)+'.':''],[['Buy',()=>{const j=htJ;return eoBuatKini(euBeli(j),tetasUI)},penuh||euBaki(harga)<harga.c]]),'Buy','htm');
 const k=di(uiEl('div','slb',d),216,45,56,56);img('hatch-petak',216,45,56,56);if(pet){d.append(k);kanvas('p:'+pet.k+':'+stage(pet),k)}
 teks(280,40,178,62,pet?enPet(pet)+'\n'+STAGE[stage(pet)-1]+', level '+pet.lv+', '+EN.unsur[pet.u]+'\n'+enNilai(pet)+', power '+Math.round(petPow(pet)):'Pick one of your eudemons or enter its ID to see it here.','kng');
 teks(220,108,30,20,'ID','kng idl');img('hatch-medan',246,108,110,20);const i=di(uiEl('input','idp',d),249,108,104,20);i.setAttribute('aria-label','Eudemon ID');i.maxLength=16;i.placeholder='P-...';i.value=pet?pet.id:'';
 const cari=()=>{const v=i.value.trim().toUpperCase(),q=P.pets.find(q=>q.id.toUpperCase()===v);if(!v){htP=null;tetasUI();return}if(!q){toast('You do not own a eudemon with that ID');return}htP=q.id;tetasUI()};eoInput(i,cari);
 img('pilih',359,107,22,22);const l=di(uiEl('select','plh tms',d),359,107,22,22);l.setAttribute('aria-label','Pick one of your eudemons');uiEl('option','',l,P.pets.length?'Choose...':'No eudemons').value='';for(const q of P.pets)uiEl('option','',l,enPet(q)+' Lv'+q.lv+' '+EN.unsur[q.u]).value=q.id;l.value=pet?pet.id:'';l.onchange=()=>{htP=l.value||null;tetasUI()};
 tb('oren',385,108,43,20,'Yes',cari,'Yes','htm');
 const SL=[...P.tetas.map(e=>[e,1]),...ada.map(e=>[e,0])],nP=40,mP=Math.max(1,Math.ceil(SL.length/nP));htH=Math.min(htH,mP-1);if(mP>1)tb('oren',431,507,33,20,'Next page',()=>{htH=(htH+1)%mP;tetasUI()},htH+1+'/'+mP,'htm');
 SL.slice(htH*nP,htH*nP+nP).forEach(([e,t],j)=>{const b=btn(14+(j%5)*89,142+(j/5|0)*42.2,86,39,enTelur(e)+(t?' is hatching':''),()=>t?kadTetas(kad,e):kadTelur(kad,e,tetasUI),'ptk'+(t?' tts':''));kanvas('t:'+e.k,b);const n=uiEl('span','',b,t?bakiTetas(e):'Waiting');if(t)n.dataset.siap=e.siap});
 if(!P.tetas.length&&!ada.length)teks(120,290,227,40,'No eggs. Buy one here or from Mother Suri.','ksg');
 const boleh=Math.min(ruang,ada.length);tb(boleh?'oren':'kelabu',40,507,84,20,'Hatch all',()=>{if(!boleh){toast(ada.length?'All hatching slots are in use':'No eggs to hatch');return}for(const e of ada.slice(0,boleh))mulaTetas(e);toast(boleh+(boleh>1?' eggs are':' egg is')+' now hatching');tetasUI()},'Hatch All'+(boleh?' ('+boleh+')':''),'htm');
 tb('kelabu',136,507,84,20,'Identify all, not available',tiadaEO,'Identify All','mt');tb('kelabu',228,507,136,20,'Convert eudemon eggs, not available',tiadaEO,'Convert Eudemon Eggs','mt');tb('oren',372,507,56,20,'Close',shut,'Close','htm')}

// ---------- PK Mode ----------
// Hanya Peace dan PK wujud dalam game (online.js, ONL.setPvp). [gambar, nama, ada]
const MODPK=[[2,'Peace Mode',1],[1,'PK Mode',1],[4,'Capture Mode',0],[3,'Team Mode',0],[5,'Legion Mode',0],[6,'Ally Mode',0]];
function modIkon(){const e=$('mod'),on=!!window.ONL?.pvp,n=on?'PK Mode':'Peace Mode';e.textContent='';e.classList.toggle('pk',on);e.style.backgroundImage='url(ui/eo-pk'+(on?1:2)+'.webp)';e.title='Attack mode: '+n;e.setAttribute('aria-label',e.title)}
function pkUI(){open='pk';const{btn,tb,teks,gbr}=eoWin('eopk','pk-bg',162,268),log=!!window.ONL?.w,kini=log&&ONL.pvp?1:2;
 MODPK.forEach(([g,n,ada],i)=>{const boleh=ada&&(g===2||log),b=btn(8,22+i*37.5,146,34,n+(ada?log||g===2?'':' (sign in required)':' (not available)'),()=>{if(!ada){tiadaEO();return}if(!boleh){toast('Sign in to an online account to use PK Mode');return}if(log&&ONL.pvp!==(g===1))ONL.setPvp(g===1);modIkon();shut()},'mdp'+(g===kini?' on':'')+(boleh?'':' mt'));b.setAttribute('aria-pressed',g===kini);gbr(uiEl('i','',b),'pk'+g+(boleh?'':'-mati'));uiEl('span','',b,n);if(!boleh)uiEl('small','',b,ada?'Sign in required':'Not available')})}
$('mod').onclick=()=>open==='pk'?shut():panel('pk');modIkon();
addEventListener('pointerdown',e=>{if(open==='pk'&&!e.target.closest?.('#panel,#mod'))shut()},true);
