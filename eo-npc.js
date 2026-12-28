// NPC asal klien (npc.ini, MapDestination.dat): nama, tugas, model, saiz dan tempat daripada klien (eo-npc-data.js, dijana oleh alat/npc_model.py). Dimuat selepas eo-raksasa.js, sebelum skrip utama.
// Dialog dan kerja NPC ialah data server yang tiada dalam klien. Ayat dan fungsi di bawah kita yang tulis; tugas yang sistemnya belum ada mengatakan perkhidmatan belum dibuka.
// Baris dalam Z.<zon>.npcs: [kunci, nama, x, y, 1, tugas, data]. NPC pemilik game tiada tugas (n[5]) dan kekal seperti asal.
const npcKlien=zon=>(EO_NPC[zon]||[]).map(q=>[q[0],q[1],q[2]-.5,q[3]-.5,1,q[7],q]);
const NPC_KATA={
 pintu:{t:'I can send you to every city we know. Where would you like to go?',o:[['Teleport',()=>{duniaTp=1;panel('dunia')}],['Goodbye']]},
 gudang:{t:'Your belongings are safe with me.',o:[['Open my warehouse',()=>gudangUI()],['Goodbye']]},
 eud:{t:'Eudemons rest well under my care. Would you like to see yours?',o:[['Show my eudemons',()=>panel('pet')],['Goodbye']]},
 latih:{t:'A well trained eudemon can evolve and grow much stronger. Shall we look at yours?',o:[['Show my eudemons',()=>panel('pet')],['Goodbye']]},
 skill:{t:'Every fighter needs good skills. Let me see what you have learned.',o:[['Open the skill window',()=>panel('skill')],['Goodbye']]},
 ajar:{t:'New here? Start with the quests from the Village Chief. They will lead you out to your first monsters.',o:[['Ask about quests',()=>questUI()],['Goodbye']]},
 tutup:{t:'This service is not open yet. Please come back later.',o:[['Goodbye']]}};
function npcDlg(k){const n=W?.d.npcs.find(q=>q[0]===k);if(!n?.[6])return null;const K=NPC_KATA[n[6][8]]||NPC_KATA.tutup;return{n:n[1],t:K.t,o:K.o}}
function npcBina(n){const q=n[6],r=monRig(q[4]);r.npcK=q;r.tg=1.8/q[6];r.hias=0;r.kl0='i';r.tk0=-9;r.sisi=null;r.o.traverse(o=>{o.frustumCulled=false});return r}
// Berdiri; sesekali dan apabila ditekan, gerakan kedua klien (190) dimainkan sekali. NPC menoleh kepada pemain yang bercakap dengannya.
function npcGerakK(h,n){if(h.sisi===null){h.sisi=h.o.rotation.y;h.pusing=h.sisi}const dekat=playing&&npcHi[n[0]]!==undefined&&T-npcHi[n[0]]<7,mahu=dekat?Math.atan2(P.x-h.o.position.x,P.y-h.o.position.z):h.sisi;h.pusing+=Math.atan2(Math.sin(mahu-h.pusing),Math.cos(mahu-h.pusing))*.12;h.o.rotation.y=h.pusing;
 if(!h.mesh)return;const C=EUM[h.eud].c,t=T+n[2]*1.7,TB=C.b?euT(h.eud,'b'):0;if(TB&&t>(h.lagi??=t+6+n[3]%9)||TB&&npcHi[n[0]]>(h.sapa??-9)){h.sapa=npcHi[n[0]]??-9;h.tb=t;h.lagi=t+TB+14+n[2]%11}
 if(TB&&t-(h.tb??-99)<TB)euGerak(h,t,'b',t-h.tb);else euGerak(h,t,'i',t%Math.max(.1,euT(h.eud,'i')))}
// Potret dialog. Pulang '' jika model belum siap dimuat.
function npcPotret(n){const q=n[6],r=monRig(q[4]);if(!r.mesh||!EUM[r.eud].t.image?.complete)return'';euGerak(r,1,'i',0);const c=document.createElement('canvas');c.width=300;c.height=380;const s=1.9/q[5];portrait(c,r,{s,y:1.38,d:2.6,yaw:.15});return c.toDataURL()}
