// Seals the confidential case studies after `astro build` (round 14).
//
// The readable page is built at /<lang>/work/inscribe--sealed/ from src/data/private (not in the repository).
// This script:
//   1. packs every screen of that page with it, once each, so no image is left on the server;
//   2. encrypts the whole page with AES-256-GCM, with a key made from the password (PBKDF2-SHA-256, 600 000 rounds);
//   3. writes the result into the lock page /<lang>/work/inscribe/ and into src/vault/inscribe-<lang>.json
//      (only the encrypted text goes into the repository, so a build without the private files still has it);
//   4. deletes the readable page and the screens from the build.
//
// Usage:  INSCRIBE_KEY='the password' node scripts/seal.mjs [dist]
// Without the private files there is nothing to seal: the lock page keeps the last encrypted copy.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.argv[2] || 'dist';
const slug = 'inscribe';
const ITER = 600000;
const plainOf = (lang) => path.join(root, lang, 'work', `${slug}--sealed`, 'index.html');
const shellOf = (lang) => path.join(root, lang, 'work', slug, 'index.html');
const imgDir = path.join(root, 'img', slug);

const langs = ['en', 'fr'].filter((l) => fs.existsSync(plainOf(l)));
if (!langs.length) {
  console.log('seal: no readable page to seal, the lock pages keep their last encrypted copy.');
} else {
  const pass = process.env.INSCRIBE_KEY;
  if (!pass) { console.error('seal: set INSCRIBE_KEY to the password.'); process.exit(1); }
  // The page's own style and script files are frozen next to it, in /sealed/ (kept in the repository):
  // later builds rename their files, and the sealed page must never point to a file that is gone.
  const frozen = [path.join(root, 'sealed'), ...(root === 'dist' ? [path.join('public', 'sealed')] : [])];
  frozen.forEach((d) => { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); });
  const freeze = (html) => {
    const todo = [...new Set(html.match(/\/_astro\/[\w.-]+\.\w+/g) || [])].map((x) => x.slice(8));
    const done = new Set();
    while (todo.length) {
      const name = todo.pop();
      if (done.has(name)) continue;
      done.add(name);
      const f = path.join(root, '_astro', name);
      if (!fs.existsSync(f)) throw new Error(`seal: missing ${f}`);
      let body = fs.readFileSync(f);
      if (/\.(js|css)$/.test(name)) {
        let txt = body.toString('utf8');
        // JS chunks import each other with "./name.js"; CSS points to fonts with /_astro/name.
        for (const m of txt.matchAll(/["'(]\.\/([\w.-]+\.\w+)["')]/g)) todo.push(m[1]);
        for (const m of txt.matchAll(/\/_astro\/([\w.-]+\.\w+)/g)) todo.push(m[1]);
        txt = txt.split('/_astro/').join('/sealed/');
        body = Buffer.from(txt, 'utf8');
      }
      frozen.forEach((d) => fs.writeFileSync(path.join(d, name), body));
    }
    return html.split('/_astro/').join('/sealed/');
  };
  // A small check per language, made with the same key as the page: the password box on any page of the site
  // can tell a right password from a wrong one without downloading the whole case study.
  const check = {};
  for (const lang of langs) {
    let html = freeze(fs.readFileSync(plainOf(lang), 'utf8'));
    // Screens: any path ending in img/inscribe/<name>.webp, absolute (/img/…) or relative (../../../img/…).
    // Each screen is stored once, next to the page; the lock page puts them back as data URLs after decrypting.
    const imgs = {};
    html = html.replace(/(?:\.\.\/)*\/?img\/inscribe\/([\w-]+)\.webp/g, (m, name) => {
      const f = path.join(imgDir, `${name}.webp`);
      if (!fs.existsSync(f)) throw new Error(`seal: missing ${f}`);
      imgs[name] ??= fs.readFileSync(f).toString('base64');
      return `sealed-img/${name}.webp`;
    });
    const n = Object.keys(imgs).length;
    // The decrypted page lives at /<lang>/work/inscribe/: point any link to the readable copy there.
    html = html.split(`${slug}--sealed`).join(slug);
    const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
    const key = crypto.pbkdf2Sync(pass, salt, ITER, 32, 'sha256');
    const c = crypto.createCipheriv('aes-256-gcm', key, iv);
    const data = Buffer.concat([c.update(JSON.stringify({ html, imgs }), 'utf8'), c.final(), c.getAuthTag()]); // Web Crypto expects the tag at the end
    const vault = { v: 1, iter: ITER, salt: salt.toString('base64'), iv: iv.toString('base64'), data: data.toString('base64') };
    const iv2 = crypto.randomBytes(12), c2 = crypto.createCipheriv('aes-256-gcm', key, iv2);
    const ok = Buffer.concat([c2.update('inscribe-ok', 'utf8'), c2.final(), c2.getAuthTag()]);
    check[lang] = { iter: ITER, salt: vault.salt, iv: iv2.toString('base64'), data: ok.toString('base64') };
    const json = JSON.stringify(vault);
    if (root === 'dist') fs.writeFileSync(path.join('src', 'vault', `${slug}-${lang}.json`), json);
    const shell = fs.readFileSync(shellOf(lang), 'utf8');
    const out = shell.replace(/(<script type="application\/json" id="vault">)[\s\S]*?(<\/script>)/, (m, a, b) => a + json.replace(/</g, '\\u003c') + b);
    if (out === shell) throw new Error(`seal: no vault slot in ${shellOf(lang)}`);
    fs.writeFileSync(shellOf(lang), out);
    fs.rmSync(path.dirname(plainOf(lang)), { recursive: true, force: true });
    console.log(`seal: ${lang} sealed (${n} screens inside, ${(data.length / 1024).toFixed(0)} KB encrypted).`);
  }
  const checkJson = JSON.stringify(check);
  frozen.forEach((d) => fs.writeFileSync(path.join(d, 'check.json'), checkJson));
}
// No screen of a confidential case study stays readable on the server.
fs.rmSync(imgDir, { recursive: true, force: true });
