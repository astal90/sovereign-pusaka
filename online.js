// Cronus Ujian: akaun, watak server (cu_*), multiplayer dan PvP (Supabase). Akaun login dikongsi dengan game awam,
// tetapi watak, simpanan dan saluran masa nyata berasingan: jadual public.watak tidak dibaca atau ditulis dari sini.
// Fail ini dimuat selepas skrip utama game dan membalut beberapa fungsinya.
(function () {
  'use strict';
  const CFG = window.RIMBA_ONLINE || {};
  if (!CFG.url || !CFG.key || !window.supabase) return; // tiada server: main seperti biasa

  const MAXW = 3, PVPK = 0.5;
  const sb = window.supabase.createClient(CFG.url, CFG.key, {
    global: { headers: KAWAL.header },
    auth: { persistSession: true, storageKey: 'rimba-auth' },
    realtime: { params: { eventsPerSecond: 10 } }
  });
  KAWAL.pasang(sb); // versi minimum dan maintenance: kawalan.js
  const ONL = window.ONL = { sb, w: null, ch: null, zone: null, rem: new Map(), pvp: false, mode: '' };
  const now = () => performance.now() / 1000;
  const mk = (tag, cls, parent, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.append(e); return e; };

  // ---------- Gaya ----------
  const css = document.createElement('style');
  css.textContent = `
#akaun{position:fixed;inset:0;z-index:40;display:flex;overflow:auto;padding:12px;background:linear-gradient(#0d0a1a00 40%,#1f1026cc),url(latar.jpg) center top/cover #2a1a10}#akaun .kad.tanpaLogo{margin:auto auto 0;background:#2d1a33dd}#akaun .kad.muat{background:#1a0f1fcc;padding:10px 16px;margin-bottom:10px}#akaun .kad.muat p{margin:0;font-size:16px;color:var(--gold)}body.cusibuk #panel button{opacity:.7;pointer-events:none}@media(min-aspect-ratio:3/2) and (max-height:520px){#akaun .kad.tanpaLogo{margin:auto 0 auto auto;width:min(300px,38vw)}}#akaun h1 img{display:block;margin:0 auto 6px;width:150px;height:auto;filter:drop-shadow(0 4px 10px #000a)}
#akaun[hidden],#namaWatak[hidden]{display:none}
#cermin{position:fixed;inset:0;z-index:35;background:#0d0a1a33;display:flex;justify-content:center;align-items:flex-start;padding-top:60px}#cermin[hidden]{display:none}
#cermin .kad{width:min(420px,90vw);background:#2d1a33ee;border-radius:14px;padding:12px 16px;text-align:center;box-shadow:0 10px 30px #0008}#cermin p{margin:0 0 10px;font-size:15px}#cermin button{margin:2px 4px}#cermin .lain{background:none;color:var(--dim);text-decoration:underline}
@media(max-height:520px){#cermin{padding-top:30px}#cermin p{font-size:13px;margin-bottom:6px}#cermin button{min-height:32px;font-size:13px}}
#akaun .kad{margin:auto;width:min(420px,100%);background:#2d1a33e8;border-radius:18px;padding:20px;box-shadow:0 18px 50px #0009;text-align:center}
#akaun h1{font:400 clamp(30px,7vw,48px)/1 Chango,"Baloo 2",sans-serif;color:#fff4e0;text-shadow:0 3px 0 #8c2f4b;margin-bottom:14px}
#akaun h2{color:var(--gold);font-size:22px;margin:4px 0 12px}
#akaun label{display:block;text-align:left;font-size:15px;color:var(--dim);margin:10px 0 4px}
#akaun input,#namaWatak input,#sembang input{width:100%;font:600 17px "Baloo 2",system-ui,sans-serif;padding:10px 12px;border-radius:10px;border:2px solid #5b3d62;background:#1a0f1f;color:var(--ink)}
#akaun input:focus,#namaWatak input:focus{outline:none;border-color:var(--gold)}
#akaun .tabs{display:flex;gap:6px;margin-bottom:6px}#akaun .tabs button{flex:1;background:var(--panel2);color:var(--ink)}#akaun .tabs button.on{background:var(--gold);color:#2d1a33}
#akaun .utama{width:100%;margin-top:16px;font-size:18px}
#akaun .lain{background:none;color:var(--dim);text-decoration:underline;font-weight:500;min-height:36px;padding:4px 6px}
#akaun .bawah{display:flex;flex-wrap:wrap;justify-content:center;gap:0 12px;margin-top:6px}
#akaun .ralat.baik{color:#9ff0b0}
#akaun .ralat{color:#ff9d8a;min-height:1.3em;margin-top:10px;font-size:15px}
#akaun .watak{display:flex;align-items:center;gap:10px;background:var(--panel2);border-radius:12px;padding:10px 12px;margin:8px 0;text-align:left}
#akaun .watak div{flex:1;min-width:0}#akaun .watak b{display:block;color:var(--gold);font-size:18px;overflow:hidden;text-overflow:ellipsis}#akaun .watak small{color:var(--dim)}
#akaun .watak .padam{background:#5b2a35;color:#ffd0c8;font-size:14px;padding:6px 10px}
#namaWatak{width:min(420px,100%);margin:0 auto 12px;text-align:left}#namaWatak label{font-size:16px;color:var(--gold)}
#namaWatak .baris{display:flex;gap:8px;margin-top:4px}#namaWatak button{background:var(--panel2);color:var(--ink)}
#namaWatak .ralat{color:#ff9d8a;min-height:1.2em;font-size:15px;margin-top:4px;text-shadow:0 1px 3px #000}
#onl{position:fixed;left:10px;bottom:150px;width:min(330px,calc(100vw - 20px));z-index:6;pointer-events:none}
#onl .atas{display:flex;gap:6px;align-items:center;pointer-events:auto}
#onl .atas button{white-space:nowrap;background:#2d1a33e6;color:var(--ink);font-size:14px;padding:4px 10px;min-height:36px}
#onl .atas button.on{background:var(--red);color:#2d0b10}
#ramai{position:fixed;left:6px;top:3px;width:calc(var(--hudw)*.44);z-index:5;text-align:center;white-space:nowrap;font-size:12.5px;line-height:15px;font-weight:700;color:#bff5c4;text-shadow:0 1px 2px #000,0 0 3px #000;pointer-events:none}.adaramai :is(#me,#bawah){margin-top:16px}
@media(max-height:520px),(max-width:760px){#ramai{left:3px;top:1px;font-size:10.5px;line-height:13px}.adaramai :is(#me,#bawah){margin-top:12px}}@media(max-width:760px) and (min-height:521px){.adaramai #pets{margin-top:12px}}
#log{margin-bottom:6px;font-size:14px;line-height:1.35;text-shadow:0 1px 3px #000,0 0 2px #000;max-height:5.5em;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;background:#170c1a66;border-radius:10px;padding:4px 8px}#log:empty{display:none}#onl.buka #log{max-height:160px;overflow:auto;justify-content:flex-start;pointer-events:auto}
#log p{margin:0;transition:opacity .6s}#log p.lama{opacity:0}#onl.buka #log p.lama{opacity:.85}#log b{color:var(--gold)}#log .sis{color:#9fe8ff}
#sembang{display:none;margin-bottom:6px;pointer-events:auto}#onl.buka #sembang{display:flex;gap:6px}#onl.buka #log{background:#170c1acc;border-radius:10px;padding:6px 8px}
#sembang input{padding:6px 10px;font-size:15px}#sembang button{white-space:nowrap;padding:4px 10px;min-height:36px}#sembang .siar{background:#e0803a;color:#2d0b10}
#log .siar{color:#ffcf6a;font-weight:700}
#siaran{position:fixed;left:50%;transform:translateX(-50%);top:44px;width:min(620px,70vw);height:30px;overflow:hidden;z-index:7;pointer-events:none;background:linear-gradient(90deg,#0000,#2d1a33dd 12%,#2d1a33dd 88%,#0000)}#siaran span{position:absolute;left:0;top:0;white-space:nowrap;line-height:30px;font-weight:700;font-size:16px;color:#ffd45e;text-shadow:0 1px 3px #000}
@media(max-height:520px){#siaran{top:34px;height:24px;width:min(460px,52vw)}#siaran span{line-height:24px;font-size:13px}}
@media(max-height:520px){#akaun{padding:6px}#akaun .kad{padding:10px 16px 8px;width:min(460px,100%)}#akaun h1{font-size:24px;margin-bottom:6px}#akaun h1 img{width:70px;margin:0 auto 2px}#akaun h2{font-size:18px;margin:0 0 6px}#akaun .tabs button{min-height:36px;padding:4px 8px}#akaun label{margin:4px 0 2px;font-size:13px}#akaun input{padding:5px 10px;font-size:15px}#akaun .utama{margin-top:8px;min-height:40px;padding:4px 10px}#akaun .ralat{margin-top:4px;font-size:13px;min-height:0}#akaun .watak{padding:6px 10px;margin:5px 0}#akaun .watak b{font-size:16px}#namaWatak{margin-bottom:6px}#namaWatak input{padding:5px 10px;font-size:15px}}
@media(max-height:520px){#onl{bottom:60px;left:6px;width:min(300px,40vw)}#onl .atas button{min-height:30px;font-size:12px;padding:2px 8px}#log{max-height:4.2em;font-size:12px}#onl.buka #log{max-height:110px}}
@media(max-width:760px) and (min-height:521px){#onl{bottom:190px;width:min(280px,calc(100vw - 20px))}#log{max-height:110px;font-size:13px}}
`;
  document.head.append(css);

  // ---------- Skrin akaun ----------
  const logoKad = () => { const h = mk('h1', '', kad), im = mk('img', '', h); im.src = 'logo.webp'; im.alt = 'Sovereign: Pusaka'; };
  const box = mk('div'); box.id = 'akaun'; document.body.append(box);
  const kad = mk('div', 'kad', box);
  let tab = 'masuk', emelAkhir = '';
  const SITE = CFG.site || 'https://astal90.github.io/semangat-rimba/';
  const ralatAuth = e => {
    const m = (e && (e.message || e.error_description || e.msg)) || String(e);
    if (/invalid login/i.test(m)) return 'Wrong email or password.';
    if (/already registered|already exists/i.test(m)) return 'This email is already registered. Please sign in.';
    if (/not confirmed/i.test(m)) return 'Email not confirmed yet. Open our email and tap the confirmation link.';
    if (/rate limit|too many|security purposes/i.test(m)) return 'Too many attempts. Wait a moment and try again.';
    if (/invalid.*email|email.*invalid|unable to validate/i.test(m)) return 'Invalid email address.';
    if (/same.*password|different from the old/i.test(m)) return 'The new password must differ from the old one.';
    if (/password/i.test(m)) return 'The password must have at least 6 characters.';
    if (/fetch|network|failed/i.test(m)) return 'No internet connection. Try again.';
    return m;
  };
  const emelOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  function skrinMasuk(msg, ok) {
    box.hidden = false; kad.innerHTML = '';
    kad.classList.add('tanpaLogo'); kad.classList.remove('muat');
    if (tab === 'masuk' || tab === 'daftar') {
      const t = mk('div', 'tabs', kad);
      const b1 = mk('button', tab === 'masuk' ? 'on' : '', t, 'Sign in'), b2 = mk('button', tab === 'daftar' ? 'on' : '', t, 'Register');
      b1.onclick = () => { tab = 'masuk'; skrinMasuk(); }; b2.onclick = () => { tab = 'daftar'; skrinMasuk(); };
    } else mk('h2', '', kad, tab === 'lupa' ? 'Forgot password' : 'New password');
    const f = mk('form', 'borang', kad);
    let u = null, p = null, p2 = null;
    if (tab !== 'baru') { mk('label', '', f, 'Email'); u = mk('input', '', f); u.type = 'email'; u.autocomplete = 'email'; u.value = emelAkhir; u.placeholder = 'name@example.com'; }
    if (tab !== 'lupa') { mk('label', '', f, tab === 'baru' ? 'New password' : 'Password'); p = mk('input', '', f); p.type = 'password'; p.autocomplete = tab === 'masuk' ? 'current-password' : 'new-password'; }
    if (tab === 'daftar' || tab === 'baru') { mk('label', '', f, 'Repeat password'); p2 = mk('input', '', f); p2.type = 'password'; p2.autocomplete = 'new-password'; }
    const label = { masuk: 'Sign in', daftar: 'Create account', lupa: 'Send reset email', baru: 'Save password' }[tab];
    const go = mk('button', 'utama', f, label); go.type = 'submit';
    const er = mk('div', 'ralat' + (ok ? ' baik' : ''), f, msg || '');
    const bawah = mk('div', 'bawah', kad);
    if (tab === 'masuk') { const l = mk('button', 'lain', bawah, 'Forgot password?'); l.onclick = () => { emelAkhir = u.value.trim(); tab = 'lupa'; skrinMasuk(); }; }
    if (tab === 'lupa') { const l = mk('button', 'lain', bawah, 'Back to sign in'); l.onclick = () => { tab = 'masuk'; skrinMasuk(); }; }
    if (tab !== 'baru') { const off = mk('button', 'lain', bawah, 'Play without an account'); off.onclick = () => { box.hidden = true; ONL.mode = ''; }; }
    let resend = null;
    const tunjukResend = em => {
      if (resend) return;
      resend = mk('button', 'lain', bawah, 'Resend confirmation email');
      resend.onclick = async () => {
        resend.disabled = true;
        const { error } = await sb.auth.resend({ type: 'signup', email: em, options: { emailRedirectTo: SITE } });
        er.className = 'ralat' + (error ? '' : ' baik'); er.textContent = error ? ralatAuth(error) : 'Confirmation email sent again to ' + em + '.';
        setTimeout(() => { resend.disabled = false; }, 30000);
      };
    };
    f.onsubmit = async ev => {
      ev.preventDefault(); er.className = 'ralat'; er.textContent = '';
      const em = u ? u.value.trim().toLowerCase() : '';
      if (u && !emelOk(em)) { er.textContent = 'Enter a valid email address.'; return; }
      if (p && p.value.length < 6) { er.textContent = 'The password must have at least 6 characters.'; return; }
      if (p2 && p2.value !== p.value) { er.textContent = 'The passwords do not match.'; return; }
      if (u) emelAkhir = em;
      go.disabled = true; go.textContent = 'One moment...';
      try {
        if (tab === 'lupa') {
          const { error } = await sb.auth.resetPasswordForEmail(em, { redirectTo: SITE });
          if (error) throw error;
          tab = 'masuk'; return skrinMasuk('If this email is registered, a password reset link has been sent. Check your inbox (and Spam folder).', 1);
        }
        if (tab === 'baru') {
          const { error } = await sb.auth.updateUser({ password: p.value });
          if (error) throw error;
          tab = 'masuk'; toast('New password saved.'); return skrinWatak();
        }
        const r = tab === 'daftar'
          ? await sb.auth.signUp({ email: em, password: p.value, options: { emailRedirectTo: SITE } })
          : await sb.auth.signInWithPassword({ email: em, password: p.value });
        if (r.error) throw r.error;
        if (!r.data.session) { tab = 'masuk'; return skrinMasuk('Account created! We sent a confirmation email to ' + em + '. Tap the link in that email, then sign in here.', 1); }
        await skrinWatak();
      } catch (e) {
        er.textContent = ralatAuth(e); go.disabled = false; go.textContent = label;
        if (/not confirmed/i.test(e && e.message || '')) tunjukResend(em);
      }
    };
    setTimeout(() => (u && !u.value ? u : p || u).focus(), 50);
  }
  sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') { tab = 'baru'; skrinMasuk('Enter your new password.', 1); } });

  const kelas = d => (CLS[d.kelas] ? CLS[d.kelas].n : d.kelas) + ', ' + (d.jantina === 'p' ? 'Female' : 'Male') + ', Level ' + (d.lv || 1);

  async function skrinWatak(msg) {
    box.hidden = false; kad.innerHTML = '';
    kad.classList.add('tanpaLogo');
    const s = (await sb.auth.getSession()).data.session;
    if (!s) return skrinMasuk();
    ONL.user = s.user;
    const akaun = s.user.email || '';
    mk('h2', '', kad, 'Choose a character');
    const er = mk('div', 'ralat');
    const senarai = mk('div', '', kad, 'Loading...');
    kad.classList.remove('muat');
    const { d, e: gagal, tiada } = await cuRpc('cu_watak_senarai', undefined, 2);
    senarai.textContent = '';
    if (gagal) {
      er.textContent = gagal; kad.append(er);
      if (tiada) { kad.querySelector('h2').textContent = 'Play without an account'; er.textContent = ''; mk('p', '', senarai, 'The online server is not open yet. You can play now without an account. Your progress is saved on this device only.'); }
      const off = mk('button', tiada ? 'utama' : 'lain', kad, tiada ? 'Play now' : 'Play without an account'); off.onclick = () => { box.hidden = true; ONL.mode = ''; };
      const u = mk('button', tiada ? 'lain' : 'utama', kad, 'Try again'); u.onclick = () => skrinWatak();
    }
    const rows = d || [], error = gagal;
    for (const w of rows) {
      const r = mk('div', 'watak', senarai), info = mk('div', '', r);
      mk('b', '', info, w.nama); mk('small', '', info, kelas(w));
      const pd = mk('button', 'padam', r, 'Delete');
      pd.onclick = async () => {
        if (pd.dataset.pasti !== '1') { pd.dataset.pasti = '1'; pd.textContent = 'Sure?'; return; }
        pd.disabled = true;
        const { e } = await cuRpc('cu_watak_padam', { p_watak: w.id, p_nama: w.nama });
        if (e) { er.textContent = e; pd.disabled = false; return; }
        skrinWatak();
      };
      const m = mk('button', '', r, 'Play'); m.onclick = () => mainWatak(w);
    }
    if (!error && !rows.length) mk('p', '', senarai, 'No characters yet. Create your first one!');
    if (rows.length < MAXW && !error) { const c = mk('button', 'utama', kad, '+ Create a new character'); c.onclick = skrinCipta; }
    er.textContent = msg || er.textContent; kad.append(er);
    const lk = mk('button', 'lain', kad, 'Sign out (' + akaun + ')');
    lk.onclick = async () => { await sb.auth.signOut(); skrinMasuk(); };
  }

  // Cipta watak: guna skrin pilih kelas asal, tambah kotak nama.
  let namaBox = null, namaIn = null, namaEr = null;
  function skrinCipta() {
    box.hidden = true; ONL.mode = 'cipta'; old = null; sure = null;
    $('cont').hidden = true;
    if (!namaBox) {
      namaBox = mk('div'); namaBox.id = 'namaWatak';
      mk('label', '', namaBox, 'Character name');
      const b = mk('div', 'baris', namaBox);
      namaIn = mk('input', '', b); namaIn.maxLength = 14; namaIn.placeholder = '3 to 14 characters';
      const bk = mk('button', '', b, 'Back'); bk.onclick = () => { ONL.mode = ''; skrinWatak(); };
      namaEr = mk('div', 'ralat', namaBox, 'Choose a gender, enter a name, then tap a class.');
      $('sexes').before(namaBox);
    }
    namaBox.hidden = false; namaIn.value = ''; try { DRAWS.forEach(f => f()); } catch (e) {} setTimeout(() => namaIn.focus(), 50);
  }

  async function cipta(s) {
    const nama = namaIn.value.trim().replace(/\s+/g, ' ');
    if (!/^[A-Za-z0-9_ ]{3,14}$/.test(nama)) { namaEr.textContent = 'Names have 3 to 14 characters: letters, numbers, spaces or _.'; namaIn.focus(); return; }
    namaEr.textContent = 'Creating character...';
    if (ONL.cipta) return; ONL.cipta = 1;
    const { d, e } = await cuRpc('cu_watak_cipta', { p_nama: nama, p_kelas: s.cls, p_jantina: s.sex || 'l' }); ONL.cipta = 0;
    if (e) { namaEr.textContent = /Unknown class/i.test(e) ? 'This class opens after the server update.' : e; return; }
    mainWatak(d);
  }

  async function mainWatak(w) {
    muatkan('Connecting to the server...'); ONL.mode = '';
    if (namaBox) namaBox.hidden = true;
    // Kalau watak ini sedang dibuka di peranti lain, peranti itu menyerahkan keadaan terkininya dan menjadi cermin.
    await sertaiWatak(w.id);
    await mohon(); // peranti lama menyimpan dahulu, kemudian menjawab
    muatkan('Loading your character...');
    const { d, e } = await cuRpc('cu_watak_muat', { p_watak: w.id }, 3);
    if (e) return skrinWatak(e);
    muatkan('Loading the map...'); await new Promise(r => setTimeout(r, 60));
    ONL.w = { id: d.id, nama: d.nama }; ONL.aktif = true;
    await balMuat(); balPemilik();
    _begin(cuMula(d)); cuSelepas(); box.hidden = true;
    panelOnline(); sertaiDunia();
    toast('Welcome, ' + d.nama + '!');
  }
  // Skrin muat: gambar latar yang sama, tanpa pilihan jantina, kelas atau watak lain
  function muatkan(t) { box.hidden = false; kad.innerHTML = ''; kad.classList.add('tanpaLogo', 'muat'); mk('p', '', kad, t); }

  // ---------- Satu watak, banyak peranti ----------
  // Hanya satu peranti mengawal watak pada satu masa. Peranti yang baru membuka watak mengambil alih;
  // peranti lama menyerahkan keadaan terkini dan menjadi cermin yang menunjukkan pergerakan yang sama.
  // Cermin tidak menyimpan apa-apa, jadi emas dan barang tidak boleh berganda.
  const SID = Math.random().toString(36).slice(2, 10);
  ONL.aktif = true;
  let wch = null, wchOk = false, tungguSerah = null, cerminEl = null;
  function sertaiWatak(id) {
    return new Promise(res => {
      if (wch) { sb.removeChannel(wch); wch = null; wchOk = false; }
      const ch = wch = sb.channel('cronus:w:' + id, { config: { broadcast: { self: false }, presence: { key: SID } } });
      ch.on('broadcast', { event: 'mohon' }, ({ payload: p }) => { if (p.sid !== SID && ONL.aktif && ONL.w && playing) serahkan(p.sid); });
      ch.on('broadcast', { event: 'serah' }, ({ payload: p }) => { if (p.to === SID && tungguSerah) tungguSerah(p.data); });
      ch.on('broadcast', { event: 'cermin' }, ({ payload: p }) => { if (!ONL.aktif && playing) ikutCermin(p); });
      let siap = false; const fin = () => { if (!siap) { siap = true; res(); } };
      ch.subscribe(st => { if (st === 'SUBSCRIBED' && wch === ch) { wchOk = true; ch.track({ t: Date.now() }); fin(); } });
      setTimeout(fin, 5000);
    });
  }
  function mohon() {
    return new Promise(res => {
      if (!wch || !wchOk) return res(null);
      const lain = Object.keys(wch.presenceState()).some(k => k !== SID);
      const t = setTimeout(() => { tungguSerah = null; res(null); }, lain ? 3500 : 1500);
      tungguSerah = d => { clearTimeout(t); tungguSerah = null; res(d); };
      wch.send({ type: 'broadcast', event: 'mohon', payload: { sid: SID } });
    });
  }
  async function serahkan(to) {
    await Promise.race([cuSimpan(true), new Promise(r => setTimeout(r, 2500))]);
    jadiCermin();
    wch.send({ type: 'broadcast', event: 'serah', payload: { to, data: 1 } });
  }
  function jadiCermin() {
    ONL.aktif = false; auto = false; P.path = []; P.target = null;
    if (ONL.ch && ONL.joined) try { ONL.ch.untrack(); } catch (e) {}
    if (!cerminEl) {
      cerminEl = mk('div'); cerminEl.id = 'cermin'; document.body.append(cerminEl);
      const k = mk('div', 'kad', cerminEl);
      mk('p', '', k, 'This character is being played on another device. You can watch it here, but you cannot control it.');
      const b = mk('button', '', k, 'Play on this device'); b.onclick = ambilSemula;
      const t = mk('button', 'lain', k, 'Change character'); t.onclick = () => location.reload();
    }
    cerminEl.hidden = false; cerminEl.querySelector('button').disabled = false;
  }
  async function ambilSemula() {
    const b = cerminEl.querySelector('button'); b.disabled = true;
    await mohon();
    const { d } = await cuRpc('cu_watak_muat', { p_watak: ONL.w.id }, 2);
    if (!d) { b.disabled = false; toast('Could not take over. Try again.'); return; }
    cerminEl.hidden = true; ONL.aktif = true;
    if (ONL.ch) { sb.removeChannel(ONL.ch); ONL.ch = null; ONL.zone = null; }
    _begin(cuMula(d)); cuSelepas();
    toast('You now control this character on this device.');
  }
  // Peranti cermin mengikut apa yang peranti aktif buat.
  function ikutCermin(p) {
    if (p.ev === 'g') {
      if (p.z && p.z !== z && Z[p.z]) enter(p.z, p.x - .5, p.y - .5);
      const pts = [];
      for (let i = 0; i + 1 < (p.p || []).length; i += 2) pts.push({ x: p.p[i], y: p.p[i + 1] });
      if (Math.hypot(p.x - P.x, p.y - P.y) > 3 || !pts.length) { if (!pts.length && Math.hypot(p.x - P.x, p.y - P.y) < 3) pts.push({ x: p.x, y: p.y }); else { P.x = p.x; P.y = p.y; } }
      P.path = pts; P.jmp = null;
      P.ride = Object.hasOwn(MT, p.r) ? 1 : 0; if (P.ride) P.mount = p.r;
      if (p.d && !P.dead) { P.dead = 1; P.deadT = 0; } else if (!p.d && P.dead) { P.dead = 0; deadUI && deadUI(0); }
      if (p.lv) { P.lv = p.lv; P.xp = p.xp; P.gold = p.gold; P.hp = p.hp; P.mp = p.mp; }
    } else if (p.ev === 'a') { P.an = 1; P.aim = { x: p.x, y: p.y }; pukulJauh(P, p); }
    else if (p.ev === 'sk') skillJauh(P, p, SKV);
    else if (p.ev === 'j') { P.path = []; P.jmp = { x0: P.x, y0: P.y, x1: p.x1, y1: p.y1, t: 0, l: p.l, h: p.h }; }
  }
  const _harm = harm;
  harm = function (d) { if (ONL.w && !ONL.aktif) return; return _harm(d); };

  // ---------- Balut fungsi game ----------
  const _begin = begin;
  begin = function (s) {
    if (ONL.mode === 'cipta') return void cipta(s);
    return _begin(s);
  };

  const _save = save;
  save = function () {
    if (!ONL.w) return _save();
    if (!ONL.aktif) return; // cermin: peranti lain yang menyimpan
    cuSimpan(false);
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden && ONL.w && ONL.aktif) cuSimpan(true); });

  const _hud = hud;
  hud = function () {
    _hud();
    if (!ONL.w) return;
    $('mname').textContent = ONL.w.nama;
    for (const q of ONL.rem.values()) petaTitik(q.x, q.y, window.ttAhli?.(q.rp) ? '#7dff7a' : q.pv && ONL.pvp ? '#ff5a48' : '#6fc7ff', 6.5);
  };

  const _enter = enter;
  enter = function (id, x, y) {
    const r = _enter(id, x, y);
    if (ONL.w && playing) sertaiZon(id);
    return r;
  };

  // ---------- Rangkaian ----------
  const S = { dest: '', last: 0, mv: 0, ride: '', dead: 0, hp: 100, lastA: 0, want: 0, meta: '', metaT: 0 };
  ONL.hantar = (ev, p) => send(ev, p);
  function send(ev, payload) {
    if (!ONL.aktif) return;
    if (ONL.ch && ONL.joined) ONL.ch.send({ type: 'broadcast', event: ev, payload });
    if (wch && wchOk && (ev === 'a' || ev === 'sk' || ev === 'j')) wch.send({ type: 'broadcast', event: 'cermin', payload: { ev, ...payload } });
  }
  // Semua yang pemain lain perlu lukis: rupa, pet yang dipanggil, gabung, pet kutip barang.
  function meta() {
    return {
      n: ONL.w.nama, lv: P.lv, c: P.cls, o: look(), pv: ONL.pvp ? 1 : 0,
      // Kunci lama (pt, mg, kp) dihantar kosong supaya versi lama yang masih terbuka tak cuba melukis model yang ia tak kenal.
      pt: [], mg: '', kp: '',
      pr: pets.filter(q => P.merge?.d !== q.d && !nwMati(q.d)).map(q => [q.d.k, stage(q.d), q.d.u, namaPet(q.d), bintang(q.d), q.d.rp || 0]),
      gb: P.merge ? P.merge.d.u : '', pk: '', kt: P.kutip ? kutipNo(P.it.kp) : 0
    };
  }

  function sertaiZon(id) {
    if (ONL.zone === id && ONL.ch) return;
    if (ONL.ch) { sb.removeChannel(ONL.ch); ONL.ch = null; }
    for (const q of ONL.rem.values()) buang(q);
    ONL.rem.clear(); ONL.zone = id; ONL.joined = false;
    const ch = ONL.ch = sb.channel('cronus:' + id, { config: { broadcast: { self: false }, presence: { key: ONL.w.id } } });
    ch.on('presence', { event: 'sync' }, () => {
      const st = ch.presenceState(), ada = new Set();
      for (const k in st) {
        if (k === ONL.w.id) continue;
        const m = st[k][st[k].length - 1]; if (!m) continue;
        ada.add(k); let q = ONL.rem.get(k);
        if (!q) { q = { rp: k, k: 'pemain', x: m.x || 23.5, y: m.y || 24.5, path: [], spd: 3.5, h: 100, hp: 100, max: 100, an: 0, t: Math.random() * 9, ride: '', dead: 0 }; ONL.rem.set(k, q); }
        q.n = m.n; q.lv = m.lv; q.c = m.c; q.o = m.o; q.pv = m.pv; q.pt = (m.pr || []).filter(v => PET[v[0]]); q.mg = m.gb || ''; q.kp = ''; q.kt = m.kt | 0;
      }
      for (const [k, q] of ONL.rem) if (!ada.has(k)) { buang(q); ONL.rem.delete(k); }
      bilangan();
    });
    ch.on('presence', { event: 'join' }, ({ key }) => { if (key !== ONL.w.id) { S.want = now() + 0.6; setTimeout(() => { for (const d of drops) if (d.own === ONL.w.id && !d.off) send('d', dropMsg(d)); }, 900); } });
    ch.on('broadcast', { event: 'g' }, ({ payload: p }) => terimaGerak(p));
    ch.on('broadcast', { event: 'mh' }, ({ payload: p }) => { if (id === z) monKhabar(p); });
    ch.on('broadcast', { event: 'd' }, ({ payload: p }) => terimaDrop(p));
    ch.on('broadcast', { event: 'ambil' }, ({ payload: p }) => { for (const d of drops) if (d.id === p.id) { d.off = 1; if (P.loot === d) { P.loot = null; toast(p.n + ' already picked up that item'); } } });
    ch.on('broadcast', { event: 'a' }, ({ payload: p }) => { const q = ONL.rem.get(p.i); if (q) pukulJauh(q, p); });
    ch.on('broadcast', { event: 'sk' }, ({ payload: p }) => { const q = ONL.rem.get(p.i); if (q) skillJauh(q, p, q.skv || (q.skv = [])); });
    ch.on('broadcast', { event: 'j' }, ({ payload: p }) => { const q = ONL.rem.get(p.i); if (q) { q.jmp = { x0: q.x, y0: q.y, x1: p.x1, y1: p.y1, t: 0, l: p.l, h: p.h }; q.path = []; } });
    ch.on('broadcast', { event: 'h' }, ({ payload: p }) => terimaPukul(p));
    ch.on('broadcast', { event: 'tt' }, ({ payload: p }) => window.ttTiba?.(p)); // Team dan Trade: hanya suruhan membaca semula daripada server
    ch.on('broadcast', { event: 'k' }, ({ payload: p }) => logMsg(null, String(p.k).slice(0, 14) + (BHS.kod === 'ms' ? ' menewaskan ' : ' defeated ') + String(p.v).slice(0, 14) + '!'));
    ch.on('broadcast', { event: 'c' }, ({ payload: p }) => logMsg(String(p.n).slice(0, 14), String(p.t).slice(0, 120)));
    ch.subscribe(st => {
      if (st === 'SUBSCRIBED' && ONL.ch === ch) {
        ONL.joined = true; S.meta = JSON.stringify(meta());
        if (ONL.aktif) ch.track({ ...meta(), x: +P.x.toFixed(1), y: +P.y.toFixed(1) });
        S.want = now() + 0.3;
      }
    });
  }

  function terimaGerak(p) {
    const q = ONL.rem.get(p.i); if (!q) return;
    const pts = [];
    for (let i = 0; i + 1 < (p.p || []).length; i += 2) pts.push({ x: p.p[i], y: p.p[i + 1] });
    if (Math.hypot(p.x - q.x, p.y - q.y) > 4) { q.x = p.x; q.y = p.y; if (q.r) { q.r.px = q.x; q.r.py = q.y; } }
    else pts.unshift({ x: p.x, y: p.y });
    q.path = pts; q.spd = p.s || 3.5; q.ride = p.r || ''; q.h = q.hp = p.h ?? 100;
    if (p.d && !q.dead) q.deadT = 0;
    q.dead = p.d ? 1 : 0;
  }

  function pvpOk(q) {
    if (!q || !ONL.pvp || !q.pv || q.dead || P.dead || window.ttAhli?.(q.rp)) return false;
    if (zonAman()) return false;
    return true;
  }

  function terimaPukul(p) {
    if (p.to !== ONL.w.id || P.dead || !ONL.pvp || zonAman()) return;
    harm(p.d);
    const q = ONL.rem.get(p.i); if (q && !P.target && !auto) P.target = q; // balas serangan
    S.want = now();
    if (P.dead) {
      send('k', { k: p.n, v: ONL.w.nama });
      logMsg(null, 'You were defeated by ' + p.n + '.', 'sis');
    }
  }

  function sendGerak() {
    const pts = [];
    for (const n of P.path.slice(0, 20)) pts.push(+n.x.toFixed(1), +n.y.toFixed(1));
    const g = { i: ONL.w.id, x: +P.x.toFixed(2), y: +P.y.toFixed(2), p: pts, s: +stats().spd.toFixed(2), r: P.ride ? P.mount : '', d: P.dead ? 1 : 0, h: S.hp };
    send('g', g);
    if (wch && wchOk) wch.send({ type: 'broadcast', event: 'cermin', payload: { ev: 'g', ...g, z, hp: Math.round(P.hp), mp: Math.round(P.mp), gold: P.gold, lv: P.lv, xp: P.xp } });
    S.last = now(); S.want = 0;
  }

  // ---------- Barang jatuh dikongsi ----------
  const MILIK = 120; let dropN = 0;
  const masa = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const dropMsg = d => ({ id: d.id, x: +d.x.toFixed(2), y: +d.y.toFixed(2), g: d.g, i: d.i, t: +d.t.toFixed(1), o: d.own, n: d.ownN });
  function umumDrop() {
    if (!ONL.aktif) return;
    for (const d of drops) if (!d.id && !d.off && !d.cu) { // jatuhan server milik sendiri, tidak dikongsi
      d.id = ONL.w.id.slice(0, 8) + '-' + (++dropN) + '-' + Math.random().toString(36).slice(2, 6);
      d.own = ONL.w.id; d.ownN = ONL.w.nama;
      send('d', dropMsg(d));
    }
  }
  function terimaDrop(p) {
    if (!p.id || drops.some(d => d.id === p.id) || (p.t || 0) >= 180) return;
    if (!p.g && !p.i || CUS.on) return;
    drops.push({ id: p.id, x: p.x, y: p.y, g: p.g, i: p.i, t: Math.max(.5, p.t || 0), own: p.o, ownN: p.n, rem: 1 });
  }
  window.dropOk = d => {
    if (!d.own || !ONL.w || d.own === ONL.w.id || d.t >= MILIK) return true;
    return false;
  };
  window.dropAmbil = d => { if (d.id && ONL.w) send('ambil', { id: d.id, n: ONL.w.nama }); };

  function tick() {
    if (!ONL.joined || !P) return;
    umumDrop();
    const t = now(), d = P.path.length ? P.path[P.path.length - 1] : null;
    const dest = d ? d.x.toFixed(1) + ',' + d.y.toFixed(1) : '', ride = P.ride ? P.mount : '', dead = P.dead ? 1 : 0;
    const hp = Math.round(Math.max(0, P.hp) / stats().hp * 100);
    let need = S.want && t >= S.want;
    if (dest !== S.dest) need = true;
    if (P.mv && !d && t - S.last > 0.5) need = true;
    if (P.mv && t - S.last > 3) need = true;
    if (!P.mv && S.mv) need = true;
    if (ride !== S.ride || dead !== S.dead) need = true;
    if (Math.abs(hp - S.hp) >= 8) need = true;
    if (need && t - S.last >= 0.3) { S.dest = dest; S.mv = P.mv; S.ride = ride; S.dead = dead; S.hp = hp; sendGerak(); }
    if (P.an > 0.9 && t - S.lastA > 0.35 && !S.sk) { const a = P.aim || P.target; if (a) { S.lastA = t; send('a', { i: ONL.w.id, c: P.cls, k: CLS[P.cls].mel ? CLS[P.cls].c2 : '', x: +a.x.toFixed(1), y: +a.y.toFixed(1) }); } }
    S.sk = false;
    if (P.jmp && P.jmp !== S.jmp) { S.jmp = P.jmp; send('j', { i: ONL.w.id, x1: +P.jmp.x1.toFixed(2), y1: +P.jmp.y1.toFixed(2), l: +P.jmp.l.toFixed(3), h: P.jmp.h }); }
    if (t - S.metaT > 2) {
      S.metaT = t; const m = JSON.stringify(meta());
      if (m !== S.meta) { S.meta = m; ONL.ch.track({ ...meta(), x: +P.x.toFixed(1), y: +P.y.toFixed(1) }); }
    }
  }

  const _update = update;
  update = function (dt) {
    if (ONL.w && !ONL.aktif) { click = null; for (const k in keys) delete keys[k]; auto = false; P.target = null; P.talk = null; P.loot = null; goal = null; try { if (joy) { joy.on = false; joy.x = joy.y = 0; } } catch (e) {} }
    _update(dt);
    if (ONL.w) { if (ONL.aktif) tick(); gerakJauh(dt); }
  };

  function gerakJauh(dt) {
    for (const q of ONL.rem.values()) {
      q.t += dt; q.an = Math.max(0, q.an - dt * 3.6); q.mv = 0;
      if (q.buff && (q.buffT -= dt) <= 0) q.buff = null;
      if (q.dead) { q.deadT = (q.deadT || 0) + dt; continue; }
      if (q.jmp) {
        const j = q.jmp; j.t += dt; const k = Math.min(1, j.t / j.l);
        q.x = j.x0 + (j.x1 - j.x0) * k; q.y = j.y0 + (j.y1 - j.y0) * k;
        if (k >= 1) q.jmp = null;
        continue;
      }
      let go = q.spd * dt;
      while (q.path.length && go > 0) {
        const n = q.path[0], dx = n.x - q.x, dy = n.y - q.y, l = Math.hypot(dx, dy);
        if (l <= go) { q.x = n.x; q.y = n.y; q.path.shift(); go -= l; } else { q.x += dx / l * go; q.y += dy / l * go; go = 0; }
        q.mv = 1;
      }
    }
  }

  // ---------- Lukis pemain lain ----------
  function buang(q) {
    if (q.r) SC.remove(q.r.o); if (q.m) SC.remove(q.m.o);
    for (const v of q.skv || []) SC.remove(v.L.o);
    q.skv = []; q.buff = null;
    q.r = q.m = null;
    if (P && P.target === q) P.target = null;
    q.dead = 1;
  }

  // Dipanggil dari dalam render() selepas pemain sendiri dilukis.
  window.lukisJauh = function (dt) {
    if (!ONL.w) return;
    const keep = RIDE_LEG;
    for (const q of ONL.rem.values()) { lukis(q, dt); lukisPet(q, dt); kutipLain(q, dt); }
    RIDE_LEG = keep;
  };
  window.fxJauh = function (dt, put) {
    if (!ONL.w) return;
    for (const q of ONL.rem.values()) {
      if (!q.r || !q.r.o.visible) { for (const v of q.skv || []) v.L.o.visible = false; continue; }
      if ((q.skv && q.skv.length) || q.buff) { for (const v of q.skv || []) v.L.o.visible = true; skUpdate(q.r, dt, put, q, q.skv || (q.skv = [])); }
    }
  };

  // Pet yang mengikut pemain lain: pet lawan (paling banyak tiga) dan pet kutip barang.
  function lukisPet(q, dt) {
    const want = q.r && q.r.o.visible && !q.dead ? (q.pt || []) : [];
    q.pf = q.pf || [];
    q.pf.length = Math.min(q.pf.length, want.length);
    want.forEach(([k, st, u, n, s, rp], i) => {
      let f = q.pf[i];
      if (!f || f.k !== k) f = q.pf[i] = { k, x: q.x - .7, y: q.y + .5, t: Math.random() * 5, mv: 0 };
      Object.assign(f, { st, u, n: bersihNama(n) || PET[k].n, s: s | 0 });
      ikut(f, q, [-.8, .8, 0][i % 3], i > 1 ? 1.4 : .7, dt);
      rp = +rp || 0; const r = rig('j' + k + st + u + (rp || ''), f, () => animal(k, st, u, rp));
      place(r, f.x, f.y, 0, 0, dt); r.o.scale.setScalar(skalaPet(r)); aAnimal(r, f.t, f.mv, 0);
    });
  }
  function ikut(f, q, ox, oy, dt) {
    f.t += dt; f.mv = 0;
    const g = { x: q.x + ox, y: q.y + oy }, l = dist(f, g);
    if (l > 7) { f.x = g.x; f.y = g.y; return; }
    if (l > .5) { const v = Math.min(l, Math.max(4, (q.spd || 3.5) * 1.15) * dt); f.x += (g.x - f.x) / l * v; f.y += (g.y - f.y) / l * v; f.mv = 1; }
  }

  function lukis(q, dt) {
    if (!q.o) return;
    const near = Math.abs(q.x - P.x) + Math.abs(q.y - P.y) < 27;
    const key = JSON.stringify(q.o);
    if (!q.r || q.key !== key || eoRupaTiba(q.r)) {
      if (q.r) SC.remove(q.r.o);
      q.r = human(q.o); q.key = key; q.r.px = q.x; q.r.py = q.y; q.r.yaw = 0.785; SC.add(q.r.o);
    }
    const r = q.r; r.o.visible = near;
    if (q.m) q.m.o.visible = near && !!q.ride;
    if (!near) return;
    const face = q.an > 0 && q.aim ? q.aim : 0, J = q.jmp, up = J ? Math.sin(Math.PI * Math.min(1, J.t / J.l)) * J.h / 52 : 0;
    if (q.ride && Object.hasOwn(MT, q.ride)) {
      if (!q.m || q.mk !== q.ride) { if (q.m) SC.remove(q.m.o); q.m = animal(q.ride, 1); q.mk = q.ride; q.m.px = q.x; q.m.py = q.y; q.m.yaw = 0.785; SC.add(q.m.o); }
      const mt = MT[q.ride], m = q.m; m.o.visible = true; m.o.scale.setScalar(TG * BW / 1.8); RIDE_LEG = tungKaki(m, q.ride);
      place(m, q.x, q.y, 0, face, dt, 10); aAnimal(m, q.t, q.mv);
      place(r, q.x, q.y, (mt[4] / 100 + (m.fly ? (m.body.position.y - m.y0) : 0)) * BW, 0, dt, 10); r.yaw = m.yaw; r.o.rotation.y = m.yaw;
    } else {
      if (q.m) q.m.o.visible = false;
      place(r, q.x, q.y, up, face, dt, 18);
    }
    aHuman(r, q.t, { mov: q.mv && !J, atk: q.an, gs: q.gs, w: q.o.w, air: !!J && !q.ride, aq: J ? Math.min(1, J.t / J.l) : 0, ride: !!q.ride, dead: q.dead ? Math.max(.001, q.deadT || 0) : 0, hurt: q.hitT > 0 });
    q.hitT = (q.hitT || 0) - dt;
    r.o.rotation.order = 'YXZ';
    const k = q.dead && !(r.hero && r.hero.FA) ? Math.min(1, (q.deadT || 0) / .6) : 0;
    r.o.rotation.x = -1.5 * k * k; r.o.position.y += k * .16;
    r.o.scale.setScalar(saizWatak(q.o, q.mg));
    if (q.ride && q.m && q.mk === q.ride) tungDuduk(r, q.m, q.ride);
    sayap(r, q.dead ? '' : q.mg);
  }

  // Pukulan biasa pemain lain: hayunan pedang atau peluru kecil (tiada kerosakan, hanya rupa).
  function pukulJauh(q, p) {
    q.an = 1; q.aim = { x: p.x, y: p.y };
    if (dist(q, P) > 27) return;
    if (p.c && !CLS[p.c]?.mel) shots.push({ x: q.x, y: q.y, m: { x: p.x, y: p.y }, tg: EO_LEPAS[p.c], c: p.c === 'rimbawan' ? '#e9d79a' : CLS[p.c]?.col || '#e9d79a', f: () => {} });
  }

  // Ulang rupa skill pemain lain (atau peranti lain bagi watak sendiri): bulatan rune, aura, kesan di sasaran.
  function skillJauh(A, p, V) {
    const s = CLS[p.c]?.sk[p.s]; if (!s) return;
    const o = s[5], j = s[4], tx = p.tx ?? A.x, ty = p.ty ?? A.y, col = o.col, diri = ['kuat', 'suis', 'sorok', 'totem', 'taunt', 'jiwa'].includes(j);
    A.an = 1; A.aim = { x: tx, y: ty }; A.castT = .35;
    if (dist(A, P) > 27) return;
    if (A !== P) { bySkil(o.id, A, { x: tx, y: ty }); gerakSkil(A, o.id); }
    // kesan asal klien (eo-efek.js); gelang hanya bagi kawasan yang klien tiada kesannya
    const ef = (x, y) => efKena(o.id, { x, y }), ring = (x, y, r) => { if (!efAda(o.id)) fx.push({ ring: 1, x, y, r, c: col, t: 0, l: .5 }); };
    if (diri) { burst(A.x, A.y, col, 24); return; }
    if (j === 'aoe') { const d = Math.hypot(tx - A.x, ty - A.y) || 1, x = o.di ? tx : A.x + (tx - A.x) / d * (o.f || 0), y = o.di ? ty : A.y + (ty - A.y) / d * (o.f || 0); for (const m of skDalam(x, y, o.r)) efKena(o.id, m); }
    if (j === 'satu') { ef(tx, ty); }
    if (j === 'kombo') ef(tx, ty);
    if (['proj', 'rantai', 'pedang'].includes(j)) for (let k = 0; k < (j === 'proj' && o.n || 1); k++) shots.push({ x: A.x, y: A.y, m: { x: tx, y: ty }, tg: k * .07, sid: o.id, c: col, big: 1, f: () => { if (!k) ef(tx, ty); } });
    if (j === 'hujan') for (let k = 0; k < o.n; k++) fx.push({ l: .15 + k * .22, t: 0, done: () => { const x = tx + rand(-.5, .5) * o.r, y = ty + rand(-.5, .5) * o.r; if (!k) ef(x, y); } });
    if (j === 'zon') { const c = o.fol || o.alam ? A : { x: tx, y: ty }, hb = performance.now() + o.t * 1e3; efTapak(o.id, c, () => performance.now() < hb); for (let k = 0; k < Math.min(8, o.t); k++) fx.push({ l: .1 + k, t: 0, done: () => { ring(c.x, c.y, o.r); if (o.pc) for (const m of skDalam(c.x, c.y, o.r)) efKena(o.id, m); } }); }
  }

  const _label = label;
  label = function () {
    _label();
    if (!ONL.w) return;
    for (const q of ONL.rem.values()) {
      if (!q.r || !q.r.o.visible) continue;
      for (const f of q.pf || []) tagPet(f.x, f.y, f.k, f.st, f.u, f.n, f.s);
      const a = pr(q.x, floorY(q.x, q.y) + (q.ride ? q.r.duduk || 2.6 * BW : (TG + .2) * BW * (q.mg ? 1.1 : 1)), q.y);
      if (!a[2]) continue;
      const lawan = pvpOk(q);
      tag(a[0], a[1], q.n + (q.pv ? ' ⚔' : ''), q.dead ? '#b9a8c0' : lawan ? '#ff8a7a' : window.ttAhli?.(q.rp) ? '#a5f59a' : '#ffffff', 14);
      if (q.h < 100 && !q.dead) palangHP(a[0], a[1], q.h / 100);
    }
  };

  // ---------- PvP ----------
  function pilih(c) {
    let best = null;
    for (const q of ONL.rem.values()) if (q.r && q.r.o.visible && !q.dead && hitAt(c, q, 105, 28)) if (!best || q.x + q.y > best.x + best.y) best = q;
    return best;
  }
  addEventListener('pointerdown', e => {
    if (!ONL.w || !playing || !P || P.dead || e.target !== cv) return;
    const c = at(e), q = pilih(c); if (!q) return;
    if (!pvpOk(q)) {
      if (e.button === 0 && window.pemainUI && CUS.on) window.pemainUI(q);
      else if (e.button === 0) toast(q.n + ' · ' + (CLS[q.c] ? CLS[q.c].n : '') + ' Lv' + q.lv + (zonAman() ? ' (safe area)' : !ONL.pvp ? ' (switch to PK Mode to fight)' : !q.pv ? ' (this player is in Peace Mode)' : ''));
      return;
    }
    e.stopImmediatePropagation(); e.preventDefault();
    shut(); goal = null; P.talk = null; setAuto(0);
    if (e.button === 2) { P.target = q; if (dist(q, P) > 8) { toast('Target is too far away'); return; } if (!P.jmp) { P.path = []; skill(sel, q); } return; }
    if (e.button) return;
    P.target = q; P.path = [];
  }, true);

  const _hurt = hurt;
  hurt = function (m, d, c) {
    if (!m || !m.rp) return _hurt(m, d, c);
    if (!pvpOk(m)) return;
    const cr = Math.random() < .12;
    d = Math.max(1, Math.round(d * rand(.88, 1.12) * (cr ? 1.8 : 1) * PVPK));
    send('h', { to: m.rp, d, i: ONL.w.id, n: ONL.w.nama });
    m.hitT = .15; num(m, d, ANGKA, cr); beep(cr ? 260 : 190, .07, 'square', .025, 80);
  };

  const _skill = skill;
  skill = function (i, aim) {
    if (ONL.w && !ONL.aktif) return 0;
    const t0 = aim || P.target, ok = _skill(i, aim);
    if (!ok || !ONL.w) return ok;
    { const a = P.aim || t0 || P; S.sk = true; send('sk', { i: ONL.w.id, s: i, c: P.cls, tx: +a.x.toFixed(2), ty: +a.y.toFixed(2), m: 1 }); }
    // Pemain lain dalam kawasan atau yang disasar menerima jumlah kuasa skill sekali; pihak penerima dan PVPK mengehadkannya.
    const s = CLS[P.cls].sk[i], o = s[5], j = s[4], q = t0 && t0.rp ? t0 : null, a0 = q || t0 || P;
    if (!o.pc && !o.fl) return ok;
    const K = skKuasa(o, i), d = stats().atk * K.m + K.f, kena = (w, l) => fx.push({ l, t: 0, done: () => { if (pvpOk(w)) hurt(w, d); } });
    if (['satu', 'kombo', 'proj', 'rantai', 'pedang'].includes(j)) { if (q) kena(q, Math.min(1, dist(q, P) / 12)); }
    else if (['aoe', 'hujan', 'zon'].includes(j)) {
      let c = P;
      if (j === 'aoe' && o.f && a0 !== P) { const l = dist(a0, P) || 1; c = { x: P.x + (a0.x - P.x) / l * o.f, y: P.y + (a0.y - P.y) / l * o.f }; } else if (o.di || j !== 'aoe' && !o.fol) c = a0;
      for (const w of ONL.rem.values()) if (pvpOk(w) && dist(w, c) <= o.r + .4) kena(w, .3);
    }
    return ok;
  };

  // ---------- Panel sembang dan PvP ----------
  let onl = null, logEl = null, bilEl = null, inp = null;
  function panelOnline() {
    if (onl) return;
    onl = mk('div'); onl.id = 'onl'; document.body.append(onl);
    logEl = mk('div', '', onl); logEl.id = 'log';
    if (typeof salPakai === 'function') setTimeout(salPakai);
    // Baris ikon dan baris tulis seperti klien: Pub untuk map ini, World untuk siaran kepada semua pemain
    const ik = mk('div', 'ikc', onl), ikon = (k, l, f) => { const b = mk('button', 'c-' + k, ik); b.type = 'button'; b.title = l; b.setAttribute('aria-label', l); b.onclick = f; };
    ikon('emosi', 'Emoji', () => { const a = onl.querySelector('.emo'); if (a) return a.remove(); const e = mk('div', 'emo'); ik.after(e); for (const c of ['😀', '😂', '😍', '😎', '😭', '😡', '👍', '👋', '❤️', '🔥', '⚔️', '🎉']) { const b = mk('button', '', e, c); b.type = 'button'; b.onclick = () => { inp.value += c; e.remove(); bukaSembang(true); }; } });
    ikon('bersih', 'Clear chat', () => logEl.replaceChildren());
    ikon('sekitar', 'Players nearby', () => $('bTeam').click());
    // Telefon: tab saluran dan butang lipat di atas senarai mesej
    const tb = mk('div', 'stb', onl), tabS = [['', 'All'], ['pub', 'Pub'], ['siar', 'World'], ['sis', 'Sys']].map(([k, l]) => { const b = mk('button', k ? '' : 'on', tb, l); b.type = 'button'; b.onclick = () => { logEl.dataset.s = k; tabS.forEach(q => q.classList.toggle('on', q === b)); logEl.scrollTop = logEl.scrollHeight; }; return b; });
    const lip = mk('button', 'lip', tb), lipat = v => { onl.classList.toggle('lipat', v); lip.textContent = v ? '▴' : '▾'; lip.title = v ? 'Show chat' : 'Hide chat'; lip.setAttribute('aria-label', lip.title); }; lip.type = 'button';
    let lp = false; try { lp = localStorage.getItem('rimba-sembang') === '0'; } catch (e) {} lipat(lp);
    lip.onclick = () => { lp = !lp; try { localStorage.setItem('rimba-sembang', lp ? '0' : '1'); } catch (e) {} lipat(lp); };
    const sem = mk('form', '', onl); sem.id = 'sembang';
    const sal = mk('button', 'sal', sem, 'Pub'); sal.type = 'button'; let dunia = false;
    const salur = () => { sal.textContent = dunia ? 'World' : 'Pub'; sal.classList.toggle('on', dunia); sal.title = dunia ? 'World: every player sees it' + (percuma() ? '' : ' (' + bal('price.siar') + ' gold)') : 'Public: players on this map'; }; salur();
    sal.onclick = () => { dunia = !dunia; salur(); bukaSembang(true); };
    inp = mk('input', '', sem); inp.maxLength = 120; inp.placeholder = 'Press Enter to chat'; inp.onfocus = () => onl.classList.add('buka');
    mk('button', '', sem, 'Send').type = 'submit';
    $('bChat').onclick = () => bukaSembang(!onl.classList.contains('buka'));
    // Mod serangan dipilih dalam tetingkap PK Mode (ui-eo.js)
    ONL.setPvp = v => { ONL.pvp = !!v; toast(v ? 'PK Mode. Cronus and Market stay safe areas.' : 'Peace Mode.'); if (!v && P.target && P.target.rp) P.target = null; S.metaT = 0; modIkon(); };
    window.tukarWatak = async () => { if (ONL.aktif) await Promise.race([cuSimpan(true), new Promise(r => setTimeout(r, 4000))]); location.reload(); };
    bilEl = mk('div', '', $('hud')); bilEl.id = 'ramai'; document.body.classList.add('adaakaun'); bilEl.setAttribute('role', 'status'); 
    sem.onsubmit = e => {
      e.preventDefault(); const t = inp.value.trim().slice(0, 120); if (!t) { bukaSembang(false); return; }
      if (dunia) { if (siar(t.slice(0, 100))) { inp.value = ''; bukaSembang(false); } return; }
      inp.value = ''; send('c', { n: ONL.w.nama, t }); logMsg(ONL.w.nama, t); bukaSembang(false);
    };
    for (const ev of ['keydown', 'keyup']) inp.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'keydown' && e.key === 'Escape') bukaSembang(false); });
    addEventListener('keydown', e => {
      if (e.key !== 'Enter' || !playing || document.activeElement === inp || /INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) return;
      e.preventDefault(); bukaSembang(true);
    }, true);
    bilangan();
  }
  // ---------- Siaran dunia (semua pemain) ----------
  let siarAkhir = 0, banner = null; const siarQ = [];
  function sertaiDunia() {
    if (ONL.dunia) return;
    const ch = ONL.dunia = sb.channel('cronus:dunia', { config: { broadcast: { self: false }, presence: { key: ONL.w.id } } });
    ch.on('presence', { event: 'sync' }, bilangan);
    ch.on('broadcast', { event: 'siar' }, ({ payload: p }) => tunjukSiar(String(p.n).slice(0, 14), String(p.t).slice(0, 100)));
    ch.subscribe(s => { if (s === 'SUBSCRIBED') ch.track({ n: ONL.w.nama }); });
  }
  function siar(t) {
    if (!ONL.dunia) return false;
    if (now() - siarAkhir < 15) { toast('Wait a moment before broadcasting again'); return false; }
    const h = bal('price.siar'); if (P.gold < h) { toast('A broadcast costs ' + h + ' gold'); return false; }
    siarAkhir = now();
    cuTx('siar').then(r => {
      if (!r.ok) { siarAkhir = 0; if (r.m) toast(r.m); return; }
      ONL.dunia.send({ type: 'broadcast', event: 'siar', payload: { n: ONL.w.nama, t } }); tunjukSiar(ONL.w.nama, t);
    });
    return true;
  }
  function tunjukSiar(n, t) {
    logMsg(n, t, 'siar');
    siarQ.push([n, t]); if (!banner) mainBanner();
  }
  // Pengumuman seperti klien: tanda Sys dan satu baris tulisan kuning tanpa kotak merentas skrin. Baris yang lebih panjang daripada skrin bergerak ke kiri.
  function mainBanner() {
    const q = siarQ.shift(); if (!q) { banner = null; return; }
    banner = mk('div', '', document.body); banner.id = 'siaran';
    const sp = mk('span', '', banner); mk('i', 'tag', sp, 'Sys'); if (q[0]) { const b = mk('b', '', sp, q[0]); b.dataset.asli = 1; sp.append(': '); } warnai(sp, q[1]);
    const lebih = sp.offsetWidth - banner.clientWidth, dur = 7 + Math.max(0, lebih) / 60;
    sp.animate(lebih > 0 ? [{ transform: 'none' }, { transform: 'none', offset: .2 }, { transform: `translateX(${-lebih}px)`, offset: .85 }, { transform: `translateX(${-lebih}px)` }] : [{ opacity: 0 }, { opacity: 1, offset: .05 }, { opacity: 1, offset: .92 }, { opacity: 0 }], { duration: dur * 1000 }).onfinish = () => { banner.remove(); mainBanner(); };
  }
  // [Nama barang] dalam kurungan siku ditulis ungu muda bergaris, seperti pautan barang dalam klien
  function warnai(e, t) { for (const k of String(t).split(/(\[[^\[\]]{1,40}\])/)) if (/^\[.*\]$/.test(k)) mk('u', '', e, k); else if (k) e.append(k); }

  function bukaSembang(on) { onl.classList.toggle('buka', on); if (on) { for (const k in keys) delete keys[k]; inp.focus(); logEl.scrollTop = logEl.scrollHeight; } else inp.blur(); }
  // Semua pemain yang sedang online di mana-mana map (kehadiran saluran dunia), dicampur pemain di map ini yang masih memakai versi lama
  function bilangan() {
    if (!bilEl) return;
    const n = new Set([ONL.w.id, ...ONL.rem.keys(), ...Object.keys(ONL.dunia?.presenceState?.() || {})]).size;
    bilEl.textContent = n === 1 ? '1 player online' : n + ' players online';
  }
  function logMsg(n, t, cls) {
    if (!logEl) return;
    const p = mk('p', cls || (n ? 'pub' : 'sis'), logEl); mk('i', 'tag', p, cls === 'siar' ? 'World' : n ? 'Pub' : 'Sys');
    if (n) { const b = mk('b', '', p, n); b.dataset.asli = 1; p.append(': '); }
    warnai(p, n ? t : BHS.t(t));
    while (logEl.children.length > 60) logEl.firstChild.remove();
    logEl.scrollTop = logEl.scrollHeight;
  }
  // Kata-kata boss dalam baris Pub: "Ogre Lvl 31 speaks to All: ..."
  ONL.cakapMon = (n, t) => { if (!logEl) return; const p = mk('p', 'pub', logEl); mk('i', 'tag', p, 'Pub'); mk('b', '', p, n).dataset.asli = 1; mk('span', 'cm', p, ' speaks to All: '); mk('span', 'cma', p, t); while (logEl.children.length > 60) logEl.firstChild.remove(); logEl.scrollTop = logEl.scrollHeight; };
  ONL.sis = t => logMsg(null, t, 'sis');

  // ---------- Mula ----------
  addEventListener('beforeunload', () => { if (ONL.w) save(); });
  const pulih = /type=recovery/.test(location.hash + location.search);
  sb.auth.getSession().then(r => pulih ? (tab = 'baru', skrinMasuk('Enter your new password.', 1)) : r.data.session ? skrinWatak() : skrinMasuk()).catch(() => skrinMasuk('No connection to the server. You can play without an account.'));
})();
