const { test } = require('node:test');
const assert = require('node:assert/strict');
const { safePath, checkManifest } = require('../desktop/patcher');
test('reject traversal and unsafe update paths',()=>{
  for(const p of ['../index.html','map/../secret.js','/.env','map\\evil.js','a//b.js','online.js?x=1'])
    assert.equal(safePath(p),false,p);
  for(const p of ['index.html','map/kota_0_0.webp','online.js'])assert.equal(safePath(p),true,p);
});
test('only accept reviewed origin and checksums',()=>{
  const h='a'.repeat(64);
  const base={schema:1,filesBase:'https://astal90.github.io/sovereign-pusaka/',v:202612240001,
    files:['index.html','online.js','online-config.js','supabase.js'].map(p=>({p,h,s:3}))};
  assert.equal(checkManifest(base).size,4);
  assert.throws(()=>checkManifest({...base,filesBase:'https://example.com/'}));
  assert.throws(()=>checkManifest({...base,files:[...base.files,base.files[0]]}));
});
