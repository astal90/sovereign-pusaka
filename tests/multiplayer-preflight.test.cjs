// Static, offline preflight checks. Does not contact Supabase, create players, or publish the game.
// Run: node --test tests/multiplayer-preflight.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

test('web client and multiplayer entrypoints exist', () => {
  for (const file of ['index.html', 'online.js', 'online-config.js', 'supabase.js', 'version.json']) {
    assert.ok(fs.existsSync(path.join(root, file)), 'Missing ' + file);
  }
});

test('index references Supabase and the multiplayer script', () => {
  const html = read('index.html');
  for (const file of ['supabase.js', 'online-config.js', 'online.js']) {
    assert.ok(html.includes(file), 'index.html does not reference ' + file);
  }
});

test('manifest parses and refers only to local files', () => {
  const manifest = JSON.parse(read('version.json'));
  assert.ok(Array.isArray(manifest.files) && manifest.files.length > 0, 'Manifest has no files');
  let present = 0;
  for (const entry of manifest.files) {
    assert.equal(typeof entry.p, 'string');
    assert.ok(!path.isAbsolute(entry.p) && !entry.p.split(/[\\/]/).includes('..'), 'Unsafe path: ' + entry.p);
    if (fs.existsSync(path.join(root, entry.p))) present++;
  }
  assert.equal(present, manifest.files.length, 'Manifest references absent assets');
});

test('client config does not embed privileged server keys', () => {
  const cfg = read('online-config.js');
  assert.ok(!/service_role|sb_secret_|SUPABASE_SERVICE_ROLE/i.test(cfg), 'Potential privileged backend secret');
});

test('multiplayer still uses expected channel and character API', () => {
  const js = read('online.js');
  for (const snippet of ["createClient(", "from('watak')", "channel('rimba:", "event: 'g'", "event: 'c'"]) {
    assert.ok(js.includes(snippet), 'Missing multiplayer entrypoint ' + snippet);
  }
});

test('show migration warnings without changing deployment', () => {
  const sources = ['online.js', 'antaramuka.js', 'README_FROM_APK.md'];
  for (const file of sources) {
    if (!fs.existsSync(path.join(root, file))) continue;
    if (read(file).includes('astal90.github.io/semangat-rimba')) {
      console.warn('Migration warning: ' + file + ' still refers to the old host.');
    }
  }
  console.warn('Security warning: this does NOT test live Realtime, RLS, PvP authority, ownership, or asset licensing.');
});
