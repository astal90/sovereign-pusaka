// ---------- Bunyi latar ----------
// PETA.<zon>.bunyi: [x, z, fail, jarak dengar (piksel sumber), kuat]. Satu pemain bagi setiap fail, ikut punca yang paling kuat.
const LB={};let lbZ='';
function bunyiLatar(){const id=W?.id,p=PETA[id],K={};if(p?.bunyi&&playing&&!muted&&!document.hidden)for(const[x,y,f,r,v]of p.bunyi){const a=P.x-x,b=P.y-y,k=v/100*(1-Math.hypot((a-b)*64,(a+b)*32)/r);if(k>.02&&!(K[f]>k))K[f]=k}
 for(const f in K)if(!LB[f]){const a=new Audio('map/bunyi/'+f);a.preload='auto';LB[f]={a,t:0};a.onended=()=>{LB[f].t=performance.now()+1000+Math.random()*3000}}
 for(const f in LB){const q=LB[f],k=K[f];if(!k||lbZ!==id){if(!q.a.paused)q.a.pause();if(!k)continue}q.a.volume=Math.min(1,k*.45);if(q.a.paused&&performance.now()>q.t)q.a.play().catch(()=>{q.t=performance.now()+3000})}lbZ=id}
setInterval(bunyiLatar,400);
// ---------- Kesan 3D asal (.c3) ----------
// PETA.<zon>.kesan dibina oleh bina_kesan.py. Paksi model: x kanan, y menjauhi pemain, z ke bawah, dalam piksel sumber.
// OffsetZ dalam INI tidak menggerakkan gambar (api Market hanya kena pada bakulnya tanpa nilai itu); ia untuk susunan kedalaman.
// letak: [nama, x, z, anjakan ke arah kamera (susunan kedalaman), putaran z, skala x y z, putaran x y].
// Setiap jenis dikira sekali bagi setiap bingkai dan dilukis dengan instancing, hanya apabila ada satu dalam pandangan.
const KV=`attribute vec3 titik;attribute float al;attribute vec2 sudut;attribute vec3 kd;attribute vec4 pt;attribute vec3 sz;uniform vec3 kanan,jauh,atasL,mata;uniform float s,sk,dl;uniform vec2 of;varying vec2 u;varying float a;
void main(){u=uv;a=al;vec3 v=titik*sk*vec3(pt.zw,sz.x);if(sz.y!=0.||sz.z!=0.){float c=cos(sz.y),n=sin(sz.y);v.yz=vec2(v.y*c-v.z*n,v.y*n+v.z*c);c=cos(sz.z);n=sin(sz.z);v.xz=vec2(v.x*c+v.z*n,v.z*c-v.x*n);}
v.xy=vec2(v.x*pt.x-v.y*pt.y,v.x*pt.y+v.y*pt.x);vec2 q=sudut*sk*pt.w;vec3 l=(kanan*v.x+jauh*v.y-vec3(0.,v.z,0.))/s;l-=mata*dot(l,mata)*(1.-dl);vec3 w=kd+l+(kanan*(q.x+of.x)+atasL*(of.y+q.y))/s;w+=mata*max(0.,.03-w.y)/mata.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const KF=c=>`uniform sampler2D m;uniform float had;varying vec2 u;varying float a;void main(){vec4 c=texture2D(m,u);c.a*=a;if(c.a<had)discard;gl_FragColor=${c==='satu'?'vec4(c.rgb,1.)':c==='warna'?'vec4(c.rgb*c.rgb,1.)':'c'};}`;
const b64=(s,T)=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i);return new T(a.buffer)};
function kesanAsal(z,p){const K=p.kesan;if(!K)return null;const G=new T3.Group(),tx={},L={};z.G3.add(G);
 const jauh=new T3.Vector3(-SQ,0,-SQ),tek=f=>tx[f]||=(()=>{const t=new T3.TextureLoader().load('map/'+f);t.flipY=false;t.wrapS=t.wrapT=T3.RepeatWrapping;t.minFilter=T3.LinearMipmapLinearFilter;t.anisotropy=2;return t})();
 for(const q of K.letak)(L[q[0]]||=[]).push(q);
 // geometri sesuatu jenis dibina hanya apabila ia pertama kali kelihatan
 const bina=q=>{const{k,d}=q,B=typeof d.b==='string'?K.jenis[d.b].b:d.b,pokok=k.includes('tree');q.bh=B.map((b,no)=>{const g=new T3.InstancedBufferGeometry(),o={b};
   if(b.j==='zarah'){const m=b.nt/2,ix=new Uint16Array(m*6);for(let i=0;i<m;i++)ix.set([0,1,2,0,2,3].map(v=>v+i*4),i*6);o.d=b64(b.d,Int16Array);o.v=new Float32Array(m*12);o.a=new Float32Array(m*4);o.s=new Float32Array(m*8);o.uv=new Float32Array(m*8);g.setIndex(new T3.BufferAttribute(ix,1))}
   else{const v=b64(b.v,Int16Array);o.src=new Float32Array(v.length);for(let i=0;i<v.length;i++)o.src[i]=v[i]*b.k;o.v=new Float32Array(b.nv*3);o.a=new Float32Array(b.nv).fill(1);o.s=new Float32Array(b.nv*2);o.uv=b64(b.uv,Float32Array);if(b.st||b.x)o.uv0=o.uv.slice();if(b.m)o.m=b64(b.m,Float32Array);g.setIndex(new T3.BufferAttribute(b64(b.i,Uint16Array),1))}
   for(const[nm,a,w]of[['titik','v',3],['al','a',1],['sudut','s',2],['uv','uv',2]]){const t=new T3.BufferAttribute(o[a],w);t.setUsage(T3.DynamicDrawUsage);g.setAttribute(nm,t)}
   g.setAttribute('kd',q.kd);g.setAttribute('pt',q.pt);g.setAttribute('sz',q.sz);
   const pejal=b.c==='biasa'&&b.j!=='zarah'&&!b.a&&b.nt>100,M={uniforms:{m:{value:tek(b.t)},had:{value:pejal?.35:.004},s:{value:p.s},sk:{value:b.sk},dl:{value:pokok?1:.04},kanan:{value:CR},jauh:{value:jauh},atasL:{value:CU},mata:{value:CDIR},of:{value:new T3.Vector2(d.off[0]+(b.of?.[0]||0),-d.off[1]*.5+(b.of?.[1]||0))}},vertexShader:KV,fragmentShader:KF(b.c),transparent:true,depthWrite:pejal,side:b.j==='zarah'?T3.DoubleSide:T3.FrontSide};
   if(b.c==='biasa')M.blending=T3.NormalBlending;else{M.blending=T3.CustomBlending;M.blendSrc=b.c==='tambah'?T3.SrcAlphaFactor:b.c==='darab'?T3.DstColorFactor:T3.OneFactor;M.blendDst=T3.OneFactor}
   const m=new T3.Mesh(g,new T3.ShaderMaterial(M));m.frustumCulled=false;m.visible=false;m.renderOrder=(k.includes('cloud')?6:k.includes('surf')?0:pokok?1:2)+no*.01;G.add(m);o.mesh=m;o.g=g;return o})};
 const J=[];for(const k in K.jenis){const d=K.jenis[k],I=L[k].sort((a,b)=>a[1]+a[2]-b[1]-b[2]),n=I.length,B=typeof d.b==='string'?K.jenis[d.b].b:d.b,at=w=>{const t=new T3.InstancedBufferAttribute(new Float32Array(n*w),w);t.setUsage(T3.DynamicDrawUsage);return t};
  // jejari pandangan (unit dunia): titik paling jauh dari sauh, dengan skala terbesar jenis ini
  let r=0;for(const b of B)if(b.j==='zarah'){const v=b64(b.d,Int16Array);for(let i=0;i<v.length;i+=6)r=Math.max(r,(Math.hypot(v[i],v[i+1],v[i+2])/8+v[i+3]/16)*b.sk)}else{const v=b64(b.v,Int16Array);let q=0;for(let i=0;i<v.length;i+=3)q=Math.max(q,Math.hypot(v[i],v[i+1],v[i+2])*b.k);if(b.m){const M=b64(b.m,Float32Array);let t=0;for(let i=0;i<M.length;i+=12)t=Math.max(t,Math.hypot(M[i+9],M[i+10],M[i+11])+q*Math.max(Math.hypot(M[i],M[i+1],M[i+2]),Math.hypot(M[i+3],M[i+4],M[i+5]),Math.hypot(M[i+6],M[i+7],M[i+8])));q=t}r=Math.max(r,q*b.sk)}
  J.push({k,d,I,F:B[0].F,kd:at(3),pt:at(4),sz:at(3),r:(r*Math.max(...I.map(e=>Math.max(e[5],e[6],e[7])))+Math.hypot(...d.off))/p.s,f:-1})}
 const gerak=(o,t)=>{const b=o.b,A=o.g.attributes,tt=t;t%=b.F;if(b.j==='zarah'){const f=Math.floor(t),i0=b.o[f],n=b.o[f+1]-i0,R=b.baris,D=o.d,e=1/R;for(let i=0;i<n;i++){const q=(i0+i)*6,c=D[q+4],u=c%R/R,w=(c/R|0)/R,k=D[q+3]/32;for(let j=0;j<4;j++){const h=i*4+j;o.v[h*3]=D[q]/8;o.v[h*3+1]=D[q+1]/8;o.v[h*3+2]=D[q+2]/8;o.a[h]=D[q+5]/1000;o.s[h*2]=j===1||j===2?k:-k;o.s[h*2+1]=j<2?k:-k;o.uv[h*2]=j===1||j===2?u+e:u;o.uv[h*2+1]=j<2?w:w+e}}o.g.setDrawRange(0,n*6);A.titik.needsUpdate=A.sudut.needsUpdate=A.uv.needsUpdate=A.al.needsUpdate=true;return}
  const K=b.n;let i=0;while(i<K.length-2&&K[i+1]<=t)i++;const w=K.length<2?0:Math.min(1,Math.max(0,(t-K[i])/(K[i+1]-K[i]))),V=o.v,S=o.src,Q=b.bil.length,M=o.m,m=[];
  if(!M){const n=V.length,A=i*n,B=K.length<2?A:A+n;for(let j=0;j<n;j++)V[j]=S[A+j]*(1-w)+S[B+j]*w}
  let s=0;for(let q=0;q<Q;q++){const n=b.bil[q];
   if(M){const A=(i*Q+q)*12,B=K.length<2?A:A+Q*12;for(let j=0;j<12;j++)m[j]=M[A+j]*(1-w)+M[B+j]*w;for(let c=s*3,e=c+n*3;c<e;c+=3){const x=S[c],y=S[c+1],h=S[c+2];V[c]=x*m[0]+y*m[3]+h*m[6]+m[9];V[c+1]=x*m[1]+y*m[4]+h*m[7]+m[10];V[c+2]=x*m[2]+y*m[5]+h*m[8]+m[11]}}
   const a=b.a?.[q];if(a?.length){let j=0;while(j<a.length-2&&a[j+1][0]<=t)j++;const x=a[j],y=a[j+1]||x;o.a.fill(y[0]>x[0]?x[1]+(y[1]-x[1])*Math.min(1,Math.max(0,(t-x[0])/(y[0]-x[0]))):x[1],s,s+n)}
   if(o.uv0){const st=b.st?.[q],x=b.x?.[q];let du=st?st[0]*tt%1:0,dv=st?st[1]*tt%1:0;if(x){const R=x[0],k=x[1];let j=0;while(j<k.length-1&&k[j+1][0]<=t)j++;const c=k[j][1]%(R*R);du+=c%R/R;dv+=(c/R|0)/R}if(st||x)for(let c=s*2,e=c+n*2;c<e;c+=2){o.uv[c]=o.uv0[c]+du;o.uv[c+1]=o.uv0[c+1]+dv}}s+=n}
  A.titik.needsUpdate=true;if(b.a)A.al.needsUpdate=true;if(o.uv0)A.uv.needsUpdate=true};
 const st={ada:0,jenis:0,tri:0};
 return Object.assign(()=>{const ms=T*1000,cu=cam3.dot(CR),cv=cam3.dot(CU);st.ada=st.jenis=st.tri=0;for(const q of J){let n=0;const W=CAM.right+q.r,H=CAM.top+q.r;
   for(const e of q.I){const u=(e[1]-e[2])*SQ-cu,v=e[1]*CU.x+e[2]*CU.z-cv;if(Math.abs(u)>W||Math.abs(v)>H)continue;q.kd.setXYZ(n,e[1]+CDIR.x*e[3],CDIR.y*e[3],e[2]+CDIR.z*e[3]);q.pt.setXYZW(n,Math.cos(e[4]),Math.sin(e[4]),e[5],e[6]);q.sz.setXYZ(n,e[7],e[8]||0,e[9]||0);n++}
   let f=ms-q.d.lewat;const lama=q.F*q.d.fi;if(f<0)n=0;else if(q.d.rehat){f%=lama+q.d.rehat;if(f>=lama)n=0}
   if(n&&!q.bh)bina(q);if(!q.bh)continue;for(const o of q.bh){o.mesh.visible=n>0;o.g.instanceCount=n;if(n)st.tri+=n*o.b.nt}if(!n)continue;st.ada+=n;st.jenis++;q.kd.needsUpdate=q.pt.needsUpdate=q.sz.needsUpdate=true;
   f/=q.d.fi;if(Math.abs(f-q.f)<.4)continue;q.f=f;for(const o of q.bh)gerak(o,f)}},{st,G,J})}
// ---------- Portal biru ----------
// Semua pintu zon dan gerbang teleport memakai kesan prisonshop (portal di pintu pagar Cronus), dalam setiap zon.
// pintu dengan q[5] (jejari) ialah cahaya yang sudah ada pada lukisan: naga emas di Cronus, tiang cahaya di Market
function pintuBiru(z,d){const K=PETA.cronus.kesan.jenis.prisonshop,k=kesanAsal(z,{s:PETA.cronus.s,kesan:{jenis:{prisonshop:{...K,off:[45,-254,0]}},letak:d.ports.filter(q=>!q[5]).map(q=>['prisonshop',q[0]+.5,q[1]+.5,.3,0,1,1,1])}}),lama=z.kemas;z.kemas=()=>{lama?.();k()};return z}
// ---------- Tugu di bulatan Cronus ----------
// Gambarnya dilukis dalam map (alat/tugu.py). Di sini hanya gerakannya: air jatuh (merah pada topeng), kolam (hijau), kristal dan bilah (biru).
const TGF=`varying vec2 u;uniform sampler2D m;uniform float t;uniform vec2 px;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
void main(){vec3 k=texture2D(m,u).rgb;if(k.r+k.g+k.b<.02)discard;vec2 p=u*px;vec3 c=vec3(0.);
if(k.r>.02){float a=n(vec2(p.x*.16,p.y*.035-t*3.4)),b=n(vec2(p.x*.34+9.,p.y*.07-t*5.2));c+=k.r*vec3(.62,.86,.95)*(smoothstep(.45,.95,a)*.62+smoothstep(.6,1.,b)*.4);}
if(k.g>.02){vec2 q=vec2(p.x*.035,p.y*.08);float a=n(q+vec2(t*.35,-t*.22)),b=n(q*1.7+vec2(-t*.42,t*.3)),w=1.-abs(a-b)*3.6;c+=k.g*(vec3(.2,.55,.6)*max(0.,w)*max(0.,w)*.40+vec3(.8,1.,1.)*smoothstep(.93,1.,w)*smoothstep(.55,.8,a)*.7);}
if(k.b>.02){float a=.5+.5*sin(t*1.7+p.x*.006),s=fract((p.y+p.x*.3)*.0016+t*.16),g=smoothstep(.0,.05,s)*smoothstep(.12,.05,s);c+=k.b*vec3(.10,.72,.82)*(.16+.42*a+g*.9);}
gl_FragColor=vec4(c,1.);}`;
function tuguHidup(z,p){const[x,y,l,a,w,h]=p.tugu,C=new T3.Vector3(x,0,y).addScaledVector(CDIR,.06),naik=1/(p.s*CU.y),P=[],q=(e,b)=>{const v=C.clone().addScaledVector(CR,e/p.s);v.y-=b*naik;v.addScaledVector(CDIR,Math.max(0,.04-v.y)/CDIR.y);P.push(v.x,v.y,v.z)},s=-a/h;
 // bahagian di bawah pusat kolam terletak atas lantai
 q(l,a);q(l+w,a);q(l+w,0);q(l,0);q(l+w,a+h);q(l,a+h);const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setAttribute('uv',new T3.Float32BufferAttribute([0,0,1,0,1,s,0,s,1,1,0,1],2));g.setIndex([0,2,1,0,3,2,3,4,2,3,5,4]);
 const t=texLk('tugu_topeng.png');t.flipY=false;const uk={m:{value:t},t:{value:0},px:{value:new T3.Vector2(w,h)}},tambah={transparent:true,depthWrite:false,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneFactor};
 const m=new T3.Mesh(g,new T3.ShaderMaterial({uniforms:uk,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:TGF,side:T3.DoubleSide,...tambah}));m.renderOrder=2;z.G3.add(m);
 // zarah cahaya naik perlahan di sekeliling tugu
 const N=26,A=new Float32Array(N*3),B=new Float32Array(N);for(let i=0;i<N;i++){const s=i*2.399,r=1.2+3.4*((i*.618)%1);A.set([x+Math.cos(s)*r,.3,y+Math.sin(s)*r],i*3);B[i]=(i*.381)%1}
 const b=new T3.BufferGeometry();b.setAttribute('position',new T3.BufferAttribute(A,3));b.setAttribute('f',new T3.BufferAttribute(B,1));b.boundingSphere=new T3.Sphere(new T3.Vector3(x,3,y),7);
 const o=new T3.Points(b,new T3.ShaderMaterial({uniforms:{t:uk.t,s:{value:1}},vertexShader:'attribute float f;uniform float t,s;varying float a;void main(){float k=fract(t*.09+f);a=smoothstep(0.,.2,k)*smoothstep(1.,.5,k);vec3 p=position;p.y+=k*7.;p.x+=sin(t*.8+f*30.)*.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=s*(.7+.6*fract(f*7.));}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.,g=max(0.,1.-d);gl_FragColor=vec4(vec3(.35,.9,1.)*g*g*a,1.);}',...tambah}));o.renderOrder=3;z.G3.add(o);
 // kristal terapung: empat di atas mangkuk, sepuluh serpihan mengelilingi kolam. Bentuk dan cahayanya buatan sendiri.
 const kg=new T3.OctahedronGeometry(1,0),kr=[],kn=p.mangkuk.length,KJ=10,KM=kn+KJ;for(let i=0;i<KM;i++)kr.push((i*.618)%1);
 const kk=new T3.InstancedMesh(kg,new T3.ShaderMaterial({uniforms:{t:uk.t,e:{value:CDIR}},vertexShader:'varying vec3 n;varying vec3 l;varying float s;uniform float t;void main(){mat4 m=modelMatrix*instanceMatrix;n=normalize(mat3(m)*(normal*vec3(1.,.09,1.)));l=position;s=fract(m[3].x*3.7+m[3].z*1.3);gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.);}',
  fragmentShader:'varying vec3 n;varying vec3 l;varying float s;uniform float t;uniform vec3 e;void main(){vec3 N=normalize(n);float d=max(0.,dot(N,normalize(vec3(-.3,.45,1.)))),f=pow(1.-abs(dot(N,e)),2.),g=.5+.5*sin(t*2.+s*6.28),k=smoothstep(.10,.0,abs(l.y-(fract(t*.22+s)*2.6-1.3)));vec3 c=mix(vec3(.05,.22,.62),vec3(.20,.78,1.),d)+vec3(.35,.8,1.)*f*.55+vec3(.1,.45,.6)*(1.-abs(l.y))*(.35+.4*g)+vec3(.7,.95,1.)*k*.55;gl_FragColor=vec4(c,.93);}',transparent:true}),KM);kk.frustumCulled=false;kk.renderOrder=2.5;z.G3.add(kk);
 // riak bercahaya pada air empat mangkuk
 const rg=new T3.CircleGeometry(.68,28).rotateX(-Math.PI/2),rm=new T3.ShaderMaterial({uniforms:{t:uk.t},vertexShader:'varying vec2 q;void main(){q=position.xz/.68;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float t;void main(){float r=length(q),w=pow(.5+.5*sin(r*15.-t*3.2),6.)*(1.-r);gl_FragColor=vec4(vec3(.25,.8,.95)*(w*.75+(1.-r)*(1.-r)*(.35+.2*sin(t*2.))),1.);}',...tambah});
 for(const[a,b]of p.mangkuk){const q=new T3.Mesh(rg,rm);q.position.set(x+a,1.02,y+b).addScaledVector(CDIR,.95);q.renderOrder=2.2;z.G3.add(q)}
 const kd=new T3.Object3D(),dekat=new T3.Vector3(x,0,y);
 return()=>{const t=uk.t.value=T%600;o.material.uniforms.s.value=RD.domElement.height/(CAM.top-CAM.bottom)*.24;if(!(kk.visible=dekat.distanceToSquared(look3)<900))return;
  for(let i=0;i<KM;i++){const f=kr[i]*6.28;if(i<kn){kd.position.set(x+p.mangkuk[i][0],2.3+Math.sin(t*1.3+f)*.12,y+p.mangkuk[i][1]);kd.scale.set(.19,.74,.19);kd.rotation.set(0,t*.7+f,0)}
   else{const s=(i-kn)/KJ*6.283+t*.10,r=4.75+.5*Math.sin(f*3.),k=.10+.07*kr[i];kd.position.set(x+Math.cos(s)*r,.8+kr[i]*.9+Math.sin(t*1.1+f)*.16,y+Math.sin(s)*r);kd.scale.set(k,k*2.6,k);kd.rotation.set(.35*Math.sin(f),t*.9+f,.45*Math.cos(f))}
   kd.updateMatrix();kk.setMatrixAt(i,kd.matrix)}kk.instanceMatrix.needsUpdate=true}}
// Dalam bulatan tugu, kamera mengundur dan naik supaya tugu, kolam dan pemain nampak sekali, di atas bar bawah.
// TG: atas dan bawah tugu, kiri dan kanan dalam unit skrin dari pusatnya. dekatZ ditambah pada zoom, PAN pada kamera.
let dekatZ=0;const PAN=new T3.Vector3();
function kameraTugu(){PAN.set(0,0,0);let zt=0;const g=playing&&PETA[Z3.id]?.tugu;if(g){const p=PETA[Z3.id],r=Math.hypot(P.x-g[0],P.y-g[1]),k=Math.max(0,Math.min(1,(14.5-r)/5)),w=k*k*(3-2*k);
  if(w>0){const tegak=VW<VH,fz=tegak?.5:.37,A=-g[3]/p.s+.3,B=-(g[3]+g[5])/p.s-.1,kiri=g[2]/p.s-.2,kanan=-kiri+.6,a=VW/VH,dx=P.x-g[0],dy=P.y-g[1],pu=(dx-dy)*SQ,pv=(dx+dy)*CU.x,h0=zoom*fz,
    h=Math.max(h0,Math.min(tegak?10.4:8.7,Math.max((A-Math.min(B,pv-.2))/1.62,(kanan-kiri)/2/a))),lu=look3.x-g[0],lv=look3.z-g[1],u=(lu-lv)*SQ,v=(lu+lv)*CU.x+look3.y*CU.y,
    v2=Math.min(A-h,Math.min(B,pv-.2)+.62*h),b=h*a,u2=Math.max(pu-b*.82,Math.min(pu+b*.82,Math.max(kanan-b,Math.min(kiri+b,u))));
   zt=(h-h0)/fz*w;PAN.addScaledVector(CR,(u2-u)*w).addScaledVector(CU,(v2-v)*w)}}dekatZ=zt}
// ---------- Zon lukisan asal (Cronus, Market) ----------
// PETA.<zon>.d3===2: petak dan koordinat ikut sumber (1 unit = 2 petak), gambar dibina oleh bina_lukisan.py.
// jenis setiap keping: 0 padat, 1 air bergerak di bawahnya, 2 pemandangan jauh di bawahnya, 3 air sahaja.
const LKV='varying vec2 q;varying vec2 u0;uniform vec4 kp;void main(){u0=uv;q=vec2(kp.x+uv.x*kp.z,kp.y+(1.-uv.y)*kp.w);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const LKF=j=>`varying vec2 q;varying vec2 u0;uniform sampler2D m,b;uniform float fr;uniform vec2 km;void main(){vec4 c=${j===3?'vec4(0.)':'texture2D(m,u0)'};vec3 w;
${j===2?'vec2 g=(q-km*.7)/vec2(8576.,3328.);w=texture2D(b,vec2(g.x,1.-g.y)).rgb;':'vec2 g=mod(q,128.)+4.+vec2(mod(fr,8.),floor(fr/8.))*136.;w=texture2D(b,vec2(g.x/1088.,1.-g.y/816.)).rgb;'}
gl_FragColor=vec4(mix(w,c.rgb,c.a),1.);}`;
// sudut kamera: lukisan asal isometrik 2:1 (30 darjah), lukisan kita 36 darjah
function sudutKamera(id){CE=(PETA[id].d3===2?30:36)*Math.PI/180;CDIR.set(Math.cos(CE)*SQ,Math.sin(CE),Math.cos(CE)*SQ);CU.set(-Math.sin(CE)*SQ,Math.cos(CE),-Math.sin(CE)*SQ)}
const texLk=(f,cb)=>{const t=new T3.TextureLoader().load('map/'+f,cb);t.generateMipmaps=false;t.minFilter=T3.LinearFilter;return t};
function lukisanAsal(z){const id=z.id,p=PETA[id],uk={fr:{value:0},km:{value:new T3.Vector2()}};let air,jauh;
 z.bg.forEach((q,i)=>{const j=+p.jenis[i];if(!j)return;const w=p.w/p.nx,h=p.h/p.ny,b=j===2?(jauh||=texLk(id+'_jauh.webp')):(air||=texLk(id+'_air.webp'));
  q.m.material=new T3.ShaderMaterial({uniforms:{m:{value:null},b:{value:b},kp:{value:new T3.Vector4(i%p.nx*w,(i/p.nx|0)*h,w,h)},...uk},vertexShader:LKV,fragmentShader:LKF(j),depthTest:false,depthWrite:false});q.j=j;if(j===3)q.l=2});
 // lukisan ikut kamera pada paksi pandangan sahaja, supaya map besar tak keluar dari julat kedalaman
 const LG=new T3.Group();LG.add(...z.G3.children.filter(m=>m.renderOrder===-11||m.renderOrder===-10));z.G3.add(LG);
 // satu satah tegak bagi setiap objek, ikut bentuk gambarnya: hanya menulis kedalaman supaya watak di belakang terlindung
 const n=p.tirai.length,P=new Float32Array(n*12),U=new Float32Array(n*8),I=new Uint32Array(n*6),[W,H]=p.topeng;p.tirai.forEach((q,i)=>{P.set(q.slice(0,12),i*12);const[a,b,c,d]=q.slice(12);U.set([a/W,b/H,c/W,b/H,c/W,d/H,a/W,d/H],i*8);const k=i*4;I.set([k,k+2,k+1,k,k+3,k+2],i*6)});
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(P,3));g.setAttribute('uv',new T3.BufferAttribute(U,2));g.setIndex(new T3.BufferAttribute(I,1));
 const t=texLk(id+'_topeng.png');t.flipY=false;t.format=T3.RedFormat;t.unpackAlignment=1;
 const d=new T3.Mesh(g,new T3.ShaderMaterial({uniforms:{m:{value:t}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D m;void main(){if(texture2D(m,u).r<.5)discard;gl_FragColor=vec4(0.);}',colorWrite:false,side:T3.DoubleSide}));d.renderOrder=-5;d.frustumCulled=false;z.G3.add(d);
 const kesan=z.kesan=kesanAsal(z,p),tugu=p.tugu&&tuguHidup(z,p);
 z.kemas=()=>{kesan?.();tugu?.();uk.fr.value=Math.floor(T*10)%45;const x=v3.copy(cam3).sub(z.C);LG.position.copy(CDIR).multiplyScalar(x.dot(CDIR));uk.km.value.set(p.w/2+x.dot(CR)*p.s-512,p.h/2-x.dot(CU)*p.s-384)};return z}
