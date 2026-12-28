// Knights of the Round Table dan Growth Rate Stats (0.11, binaan ujian peribadi). Dimuat selepas eo-kompos.js dan sebelum eo-server.js.
// Nama Knight, level, bintang minimum, Eudemon yang boleh dilantik dan jadual kesan datang dari EudConsultantTutorial.ini klien. Pengganda ada dalam Game Balance (kumpulan Knight).
// Pangkat bangsawan (Lord, Viscount, Earl) belum wujud dalam game ini, jadi hanya syarat level dipakai. Pembahagian Knight kepada empat dewan ialah susunan kita.
// e.kn = {nombor Knight: id Eudemon}. jadual: [bintang, nilai]; 'l' lurus antara titik, 't' bertangga seperti jadual BP klien.
const KST={
 1:{n:'Wisdom Knight',j:'exp',s:0,b:1,k:0,t:'l',d:[[1,.105],[60,.4],[70,.5]]},
 2:{n:'Thunder Knight',x:'Needs a mount eudemon, which is not in this game yet.'},
 3:{n:'Fight Knight',j:'bp',s:2,b:1,k:0,t:'t',d:[[2,1],[6,2],[10,3]]},
 4:{n:'Divine Knight',j:'bp',s:10,b:1,k:0,t:'t',d:[[10,1],[20,2],[30,3]]},
 5:{n:'Glory Knight',j:'bp',s:10,b:1,k:0,t:'t',d:[[10,1],[20,2],[30,3],[40,4],[50,5],[60,6],[70,7],[75,8],[80,9],[85,10],[90,11],[95,12],[100,13],[105,14]]},
 6:{n:'Protective Knight',j:'def',s:1,b:1,k:['1071480','1071520'],t:'l',d:[[0,0],[70,.7]]},
 7:{n:'Vanquisher & Valkyrie',j:'atk',s:1,b:1,k:['1071570','1071520'],t:'l',d:[[0,0],[70,.7]]},
 8:{n:'Eternal Knight',x:'Raises SP. This game has no SP yet.'},
 9:{n:'Sacred Knight',j:'hp',s:1,b:1,k:['1071080','1071090'],t:'l',d:[[0,0],[20,.1],[40,.3],[50,.45],[60,.65],[70,.9],[80,1.2]]},
 10:{n:'Blazing Knight',x:'For Paladins. Needs a divine angel eudemon, which is not in this game yet.'},
 11:{n:'Doomsday Knight',x:'For Paladins. Needs Rella, who is not in this game yet.'},
 12:{n:'Dead Knight',x:'For Necromancers. Needs a Necro Spirit, which is not in this game yet.'},
 13:{n:'Inherited Knight',x:'Needs a baby or a Guardian Spirit, which are not in this game yet.'}};
const KST_DEWAN=[['War Soul Temple',[3,4,5,13]],['Temple of Truth',[1,2]],['Temple of Revelation',[6,7,8,9]],['Special Class Temple',[10,11,12]]];
const kstLv=n=>bal('knt.lv.'+n),kstPet=n=>{const i=P?.it?.eo?.kn?.[n];return i?P.pets.find(q=>q.id===i)||null:null},kstAda=id=>{const k=P?.it?.eo?.kn;for(const n in k||{})if(k[n]===id)return+n;return 0};
// Nilai jadual klien bagi satu Eudemon. Bintang dikira penuh sahaja. Wisdom Knight bawah 1 bintang dikira ikut level (nota P.S. klien).
function kstJadual(n,s,lv=0){const K=KST[n],d=K?.d;if(!d)return 0;s=Math.floor(s+1e-6);if(n==1&&s<1)return lv>=40?.1:lv>=30?.075:lv>=20?.05:0;if(s<d[0][0])return 0;let i=d.length-1;while(d[i][0]>s)i--;const a=d[i],b=d[i+1];return K.t==='t'||!b?a[1]:a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])}
const kstDaya=(n,s,lv)=>{const j=KST[n].j,v=kstJadual(n,s,lv)*bal(j==='bp'?'knt.bpMul':'knt.'+j);return j==='def'?Math.min(bal('knt.defMax'),v):v};
function kstNilai(j){if(!P?.it?.eo?.kn)return 0;let v=0;for(const n in KST)if(KST[n].j===j){const q=kstPet(n);if(q)v+=kstDaya(n,petBintang(q),q.lv)}return v}
const kstBP=()=>Object.keys(KST).reduce((a,n)=>a+(KST[n].b&&kstPet(n)?bal('knt.bp'):0),0)+kstNilai('bp');
{const a=eoTambah;eoTambah=function(s){a(s);const k=kstNilai('atk'),h=kstNilai('hp'),d=kstNilai('def');if(k)s.atk*=1+k;if(h)s.hp*=1+h;if(d)s.eoD=(s.eoD??1)*(1-d)}}
const kstP=(v,d)=>(v*100).toFixed(d);
const kstTeks=(n,v)=>({exp:'+'+kstP(v,1)+'% EXP',bp:'+'+perpuluhan(v)+' BP',def:'Damage Reduction: '+kstP(v,2)+'%',atk:'Damage Dealt +'+kstP(v,2)+'%',hp:'+'+kstP(v,1)+'% HP'})[KST[n].j];
// ---------- Syarat dan transaksi ----------
const kstSebab=(n,q)=>{const K=KST[n];return!K||K.x?'This Knight is not open yet':P.lv<kstLv(n)?'Unlock at level '+kstLv(n):!q?'That eudemon is no longer here':kstAda(q.id)?'This Eudemon has been appointed as knight of the round table.':K.k&&!K.k.includes(q.k)?'This eudemon cannot take this seat':petBintang(q)<K.s?'Needs '+K.s+(K.s>1?' stars':' star')+' or more':q.lv>P.lv?"The eudemon is upleveled. It can't be a Knight of the Round Table now.":''};
let kstLantik=(n,id,tok)=>eoTx('Knight appointed',tok,e=>{const q=P.pets.find(q=>q.id===id),m=kstSebab(n,q);eoJika(!m,m);e.kn[n]=id;return[1,enPet(q)+' is now the '+KST[n].n]});
let kstLepas=(n,tok)=>eoTx('Knight dismissed',tok,e=>{const q=kstPet(n);eoJika(e.kn[n],'This seat is empty');delete e.kn[n];return[1,q?enPet(q)+' was dismissed':'Dismissed']});
// ---------- Paparan ----------
// Eudemon 3D pada pentas; model dimuat apabila perlu, jadi cuba semula sehingga siap
function kstLukis(c,q){const L=euRupa(q.k,stage(q)),h=EOR[L][0],S=2/Math.max(h,1.2),m=animal(q.k,stage(q));let n=0;const f=()=>{if(!c.isConnected&&n)return;if(EUM[L]?.g&&m.mesh&&(EUM[L].t.image?.complete??1)){aAnimal(m,.4,0);portrait(c,m,{s:S,y:h*S*.5,d:5.2,yaw:.5});if(n++>40)return;return void(c.dataset.siap?0:(c.dataset.siap=1,setTimeout(f,400)))}if(n++<60)setTimeout(f,200)};f()}
let ksD=-1,ksN=0;
function kstUI(d,n){if(typeof d==='number'){ksD=d;ksN=n||KST_DEWAN[d]?.[1].find(n=>!KST[n].x)||0}else if(open!=='knight')ksD=-1;
 const p=$('panel'),e=eo(),t0=open==='knight'&&p.dataset.t==='k'+ksD?p.querySelector('.ktl')?.scrollTop||0:0;open='knight';for(const i in e.kn)if(!kstPet(i)&&!CUS.on)delete e.kn[i];
 p.hidden=false;p.className='ew krt'+(ksD<0?' rumah':'');p.dataset.t='k'+ksD;p.textContent='';uiEl('div','ktt',p,'Round Table Knights');
 const ik=(c,l,f)=>{const b=uiEl('button',c,p);b.title=b.ariaLabel=l;b.onclick=f;return b};ik('ktx','Close',shut);if(ksD>=0)ik('ktr','Back',()=>kstUI(-1));
 const w=uiEl('div','kvb',p),kaki=uiEl('div','ktk',p);uiEl('span','',kaki,'Knight Bonus: +'+perpuluhan(kstBP())+' BP');uiEl('span','',kaki,'BP '+enNo(eoBP()));
 if(ksD<0){KST_DEWAN.forEach(([nm,L],i)=>{const b=uiEl('button','ktd',w);b.setAttribute('aria-label',nm);b.onclick=()=>kstUI(i);uiEl('b','',b,nm);for(const n of L){const K=KST[n],q=kstPet(n),kunci=!K.x&&P.lv<kstLv(n),r=uiEl('span','kts'+(K.x||kunci?' kc':''),b),c=uiEl('span','ktm'+(q?'':K.x||kunci?' ku':' tb'),r);if(q)eoCv('p:'+q.k+':'+stage(q),c);const t=uiEl('span','',r);uiEl('b','',t,K.n);uiEl('small','',t,q?kstTeks(n,kstDaya(n,petBintang(q),q.lv)):K.x?'Not open':kunci?'Unlock at level '+kstLv(n):'Empty')}});return}
 const[nama,L]=KST_DEWAN[ksD],tk=eoTk(),sm=()=>{kstUI(ksD,ksN);petbar()},pt=uiEl('div','ktp',w);pt.setAttribute('role','group');pt.setAttribute('aria-label',nama);
 for(const n of L){const K=KST[n],q=kstPet(n),kunci=!K.x&&P.lv<kstLv(n),s=uiEl('div','ktq'+(n===ksN?' on':'')+(K.x||kunci?' kc':''),pt);s.onclick=()=>{if(!K.x&&ksN!==n)kstUI(ksD,n)};
  uiEl('b','',s,K.n);uiEl('small','',s,q?enPet(q)+' ★'+perpuluhan(petBintang(q)):'');uiEl('small','ks',s,q?kstTeks(n,kstDaya(n,petBintang(q),q.lv)):K.x?'':kunci?'Unlock at level '+kstLv(n):'Empty');
  const g=uiEl('div','ktg',s);if(q){const c=uiEl('canvas','',g);c.width=260;c.height=280;kstLukis(c,q)}else if(K.x||kunci)uiEl('i','ku',g);
  const gd=eoBt(s,'Guide',v=>{v.stopPropagation();kstPanduan(n)},0,'gd');gd.setAttribute('aria-label','Guide: '+K.n);const a=uiEl('div','kta',s);if(K.x)uiEl('span','',a,'Not open');else if(q)eoBt(a,'Dismiss',v=>{v.stopPropagation();eoKad('p:'+q.k+':'+stage(q),'Dismiss this Knight?','',[enPet(q)+' will leave the Round Table. You lose '+kstTeks(n,kstDaya(n,petBintang(q),q.lv))+'.'],[['Dismiss',()=>eoBuatKini(kstLepas(n,tk),sm)]])},0,'mr')}
 const kn=uiEl('div','ktl',w),K=KST[ksN];if(!K)uiEl('p','',kn,'No Knight of this temple is open yet. Open a guide to see what is missing.');else{uiEl('h4','',kn,K.n);const kini=kstPet(ksN),C=P.pets.filter(q=>q!==kini).map(q=>[q,kstSebab(ksN,q)]).sort((a,b)=>!!a[1]-!!b[1]||petBintang(b[0])-petBintang(a[0]));
  for(const[q,m]of C){const r=uiEl('div','kte'+(m?' tl':''),kn);eoCv('p:'+q.k+':'+stage(q),r);const t=uiEl('div','',r);uiEl('b','',t,enPet(q)).style.color=UNSUR[q.u].c;uiEl('small','',t,'★'+perpuluhan(petBintang(q))+' Lv'+q.lv);uiEl('small',m?'mrh':'ok',t,m||kstTeks(ksN,kstDaya(ksN,petBintang(q),q.lv)));if(!m)eoBt(r,kini?'Replace':'Appoint',()=>eoBuatKini(kstLantik(ksN,q.id,tk),sm)).setAttribute('aria-label',(kini?'Replace':'Appoint')+' '+enPet(q))}
  if(!C.length)uiEl('p','',kn,kini?'You have no other eudemon.':'You have no eudemon yet. Hatch an egg first.')}kn.scrollTop=t0}
// Panduan: syarat dan jadual klien
function kstPanduan(n){const K=KST[n];eoKad('p:'+(K.k?.[0]||EU_ASAL)+':3',K.n,'',K.x?['!'+K.x]:['Requirement: level '+kstLv(n),'Eudemons: '+(K.k?K.k.map(k=>EN.pet[k]).join(', '):'all')+(K.s?', '+K.s+(K.s>1?' stars':' star')+' or more':''),(K.b?'Every appointment also gives +'+perpuluhan(bal('knt.bp'))+' BP. ':'')+'A Knight cannot be the minor eudemon or be discarded.'],[],d=>{if(K.x)return;const t=uiEl('div','ktj',d),L=K.t==='t'?K.d.map(v=>v[0]):K.j==='exp'?[1,2,3,10,20,30,40,50,60,65,70]:K.j==='hp'?[1,2,3,10,20,30,40,50,60,70,80]:[1,2,3,5,10,20,30,40,50,60,70];if(n===1)for(const l of[20,30,40])uiEl('span','',t,'Below 1 star, level '+l+': '+kstTeks(1,kstDaya(1,0,l)));for(const s of L)uiEl('span','',t,s+'-Star: '+kstTeks(n,kstDaya(n,s,1)))})}
// ---------- Growth Rate Stats ----------
const GR_N=['Life Growth','Min Physical Atk Growth','Max Physical Atk Growth','Physical Def Growth','Min Magic Atk Growth','Max Magic Atk Growth','Magic Def Growth'];
let grId=null;
function growthUI(id){if(typeof id==='string')grId=id;const S=[...P.pets].sort((a,b)=>petTitik(b)-petTitik(a)),q=S.find(q=>q.id===grId)||S[0],F=asalUI('growth',['senarai','butir']),[A,D]=F,tatal=F.pulih;A.tajuk(90,6,194,24,'Eudemons');D.tajuk(90,6,194,24,'Growth Rate Stats');D.tutup(334,4);const l=A.sk(24,66,310,408,'agr');if(!q){uiEl('p','',l,'You have no eudemon yet. Hatch an egg first.');return}grId=q.id;
 const k=D.sk(26,68,308,352,'etp'),e=petEo(q),tk=eoTk();for(const v of S){const c=uiEl('button','apt pt bsr'+(v===q?' on':''),l);c.title=c.ariaLabel=enPet(v)+' ★'+perpuluhan(petBintang(v));c.style.setProperty('--r',UNSUR[v.u].c+'99');eoCv('p:'+v.k+':'+stage(v),c);uiEl('span','n',c,'★'+perpuluhan(petBintang(v)));c.onclick=()=>growthUI(v.id)}
 const r=uiEl('div','ett',k);eoCv('p:'+q.k+':'+stage(q),r);const h=uiEl('div','',r),st=petBintang(q),t=petTitik(q);uiEl('b','',h,enPet(q)).style.color=UNSUR[q.u].c;const sb=uiEl('small','',h,'★'+perpuluhan(st)+' Lv'+q.lv+', Luck '+e.l);sb.style.color=warnaBintang(st);uiEl('small','',h,'Reborn: '+e.r+'/'+bal('cmp.maxReborn')+'(+'+perpuluhan(e.r*bal('cmp.reborn'))+')');if(kstAda(q.id))uiEl('small','ok',h,'Knight: '+KST[kstAda(q.id)].n);
 const x=uiEl('div','ebx',k),s=t%100;uiEl('i','',x).style.width=s+'%';uiEl('span','',x,Math.round(t)+' Star Points');uiEl('small','not',k,'Next star in '+Math.ceil(100-s-1e-6)+' Star Points.');
 const u=utamaA(q);uiEl('h4','',k,'Growth Rate');GR_N.forEach((n,i)=>{const d=uiEl('div','elg'+(u.includes(i)?' ut':''),k);uiEl('span','',d,n+(u.includes(i)?' ◆':''));uiEl('b','',d,gr1(petGR(q,i)))});uiEl('p','not',k,u.length?'◆ Main attribute of this eudemon. It grows the most in Main Attribute composing.':'This eudemon has no main attribute, so Main Attribute composing is not possible.');
 uiEl('h4','',k,'Initial');ATR.forEach((n,i)=>{const d=uiEl('div','elg',k);uiEl('span','',d,n);uiEl('b','',d,gr1(petMula(q,i)))});
 const d=petHari(q),n=bal('cmp.rbTimes'),bin=bal('cmp.rbStar'),pt=n*(bal('cmp.rbPoint')+bal('cmp.reborn'));uiEl('h4','',k,'Super Rebirth');uiEl('p','not',k,'Eudemons above '+bin+' stars can have '+bal('cmp.rbDay')+' Super Rebirth every day. It costs '+bal('cmp.rbEP')+' EP and adds '+n+' reborn times.');
 D.b('merah',70,444,112,26,'Super Rebirth',()=>eoKad('p:'+q.k+':'+stage(q),'Super Rebirth?',UNSUR[q.u].c,[enPet(q)+' gains '+n+' rebirths and '+pt+' Star Points, and goes back to level 1.','Cost: '+bal('cmp.rbEP')+' EP. You have '+enNo(eo().ep)+'. Once a day.'],[['Yes, rebirth',()=>eoBuatKini(eoSuperRebirth(q.id,tk),growthUI)]]),st<bin||d.b>=bal('cmp.rbDay')||P.merge?.d===q);D.b('merah',192,444,112,26,'Round Table',()=>kstUI(-1));tatal()}
{const a=petButir;petButir=q=>{const u=utamaA(q),r=a(q),n=kstAda(q.id);r.unshift('Main attributes: '+(u.length?[...new Set(u.map(i=>ATR[i].replace(/M(in|ax) /,'')))].join(', '):'none')+'.');if(n)r.unshift('Knight of the Round Table: '+KST[n].n+'.');return r}}
{const b=uiEl('button','',$('lain'),'Round Table');b.id='bKnight';b.title='Knights of the Round Table (J)';b.onclick=()=>{$('lain').hidden=true;kstUI(-1)}}
