// Game-content-only patching for Windows. Installer/EXE upgrades are separate.
'use strict';
const fs=require('fs');
const path=require('path');
const https=require('https');
const crypto=require('crypto');

const HOST='https://astal90.github.io/sovereign-pusaka/';
const EXT=new Set(['html','js','json','css','webp','jpg','jpeg','png','woff2','mp3','wav','glb','wasm','bin']);
function safePath(s) {
  return typeof s==='string' && s.length<=240 &&
    /^[A-Za-z0-9_./+-]+$/.test(s) &&
    s.split('/').every(x=>x && x!=='.' && x!=='..' && !x.startsWith('.')) &&
    EXT.has(s.substring(s.lastIndexOf('.')+1).toLowerCase());
}
function checkManifest(m) {
  if(m.schema!==1 || m.filesBase!==HOST || !Number.isSafeInteger(m.v) || !Array.isArray(m.files) || m.files.length<4 || m.files.length>10000)throw Error('Bad patch manifest');
  const map=new Map();
  for(const e of m.files) {
    if(!safePath(e.p) || !/^[a-f0-9]{64}$/.test(e.h) || !Number.isSafeInteger(e.s) || e.s<0 || e.s>100*1024*1024 || map.has(e.p))throw Error('Unsafe patch entry');
    map.set(e.p,e);
  }
  for(const required of ['index.html','online.js','online-config.js','supabase.js'])if(!map.has(required))throw Error('Missing essential game file');
  return map;
}
const sha=(p)=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
function fetchUrl(url,limit) {
  return new Promise((resolve,reject)=>{
    if(!url.startsWith(HOST)){reject(Error('Untrusted host'));return;}
    const req=https.get(url,{timeout:12000},res=>{
      if(res.statusCode!==200){res.resume();reject(Error('HTTP '+res.statusCode));return;}
      let size=0;const blocks=[];
      res.on('data',chunk=>{size+=chunk.length;if(size>limit){req.destroy(Error('Download exceeded expected size'));return;}blocks.push(chunk);});
      res.on('end',()=>resolve(Buffer.concat(blocks)));
      res.on('error',reject);
    });
    req.on('timeout',()=>req.destroy(Error('Patch timeout')));
    req.on('error',reject);
  });
}
function loadPointer(root) {
  try {
    const data=JSON.parse(fs.readFileSync(path.join(root,'active.json'),'utf8'));
    const files=checkManifest(data),dir=path.join(root,'v'+data.v);
    return fs.statSync(dir).isDirectory()?{v:data.v,files,dir}:null;
  } catch {return null;}
}
function snapshot(root,baseRoot) {
  const active=loadPointer(root);
  const indexed=active?.files||new Map();
  return {
    version:active?.v||0,
    pathOf(name) {
      if(!safePath(name))return null;
      const patched=active && indexed.has(name)?path.join(active.dir,...name.split('/')):null;
      if(patched && fs.existsSync(patched))return patched;
      const base=path.join(baseRoot,...name.split('/'));
      return fs.existsSync(base)?base:null;
    }
  };
}
async function prepare({userData,baseRoot,appVersionCode}) {
  const root=path.join(userData,'web-patches');
  const current=snapshot(root,baseRoot);
  try {
    const base=JSON.parse(fs.readFileSync(path.join(baseRoot,'version.json'),'utf8'));
    const installed=Math.max(Number(base.v)||0,current.version);
    const manifest=JSON.parse((await fetchUrl(HOST+'autopatch/latest.json',3*1024*1024)).toString('utf8'));
    const files=checkManifest(manifest);
    if(manifest.v<=installed || (manifest.minAppVersionCode||0)>appVersionCode)return current;
    const old=loadPointer(root);const baseHashes=new Map(base.files.map(f=>[f.p,f.h]));
    const stage=path.join(root,'stage-'+manifest.v);
    fs.rmSync(stage,{recursive:true,force:true});fs.mkdirSync(stage,{recursive:true});
    try {
      for(const item of manifest.files) {
        if(item.h===baseHashes.get(item.p))continue;
        const output=path.join(stage,...item.p.split('/'));
        fs.mkdirSync(path.dirname(output),{recursive:true});
        const prior=old?.files.get(item.p) && path.join(old.dir,...item.p.split('/'));
        let bytes;
        if(prior && fs.existsSync(prior) && old.files.get(item.p).h===item.h && sha(prior)===item.h)bytes=fs.readFileSync(prior);
        else bytes=await fetchUrl(HOST+item.p,item.s);
        if(bytes.length!==item.s || crypto.createHash('sha256').update(bytes).digest('hex')!==item.h)throw Error('SHA-256 mismatch for '+item.p);
        fs.writeFileSync(output,bytes,{flag:'wx'});
      }
      const finalDir=path.join(root,'v'+manifest.v);
      fs.rmSync(finalDir,{recursive:true,force:true});
      fs.renameSync(stage,finalDir);
      const temp=path.join(root,'active.next');
      fs.writeFileSync(temp,JSON.stringify(manifest));
      fs.renameSync(temp,path.join(root,'active.json'));
      return snapshot(root,baseRoot);
    } catch(e){fs.rmSync(stage,{recursive:true,force:true});throw e;}
  } catch(e) {
    console.warn('AutoPatch is offline/invalid; using installed version:',e.message);
    return current;
  }
}
module.exports={prepare,snapshot,safePath,checkManifest};
