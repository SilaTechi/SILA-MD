// SILA MD — public bootstrap launcher.
// Core (private repo siladata2/rich2) is auto-downloaded on first boot
// using GITHUB_TOKEN (set as env var — never committed here).
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const https = require('https');

const CORE_DIR = path.join(__dirname, 'core');
const CORE_INDEX = path.join(CORE_DIR, 'index.js');
const REPO = 'siladata2/rich2';

function log(m){ console.log(`[LAUNCHER] ${new Date().toISOString()} ${m}`); }

function extractTarGz(file, dest) {
  return new Promise((res, rej) => {
    const t = spawn('tar', ['-xzf', file, '-C', dest]);
    t.on('exit', c => c === 0 ? res() : rej(new Error('tar exit ' + c)));
    t.on('error', rej);
  });
}

async function ensureCore() {
  if (fs.existsSync(CORE_INDEX)) { log('core present — skipping download'); return; }
  const token = process.env.GITHUB_TOKEN;
  if (!token) { log('FATAL: GITHUB_TOKEN not set and core missing'); process.exit(1); }
  log('downloading core from private repo…');
  const url = `https://${token}@api.github.com/repos/${REPO}/tarball/main`;
  await new Promise((res, rej) => {
    const get = u => https.get(u, { headers: { 'User-Agent': 'sila-md-launcher' } }, r => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) return get(r.headers.location);
      if (r.statusCode !== 200) return rej(new Error('HTTP ' + r.statusCode));
      const f = fs.createWriteStream('/tmp/core.tar.gz');
      r.pipe(f); f.on('finish', () => f.close(res));
    }).on('error', rej);
    get(url);
  });
  fs.mkdirSync(CORE_DIR, { recursive: true });
  await extractTarGz('/tmp/core.tar.gz', '/tmp/core-x');
  const inner = fs.readdirSync('/tmp/core-x')[0];
  fs.cpSync(path.join('/tmp/core-x', inner), CORE_DIR, { recursive: true });
  fs.rmSync('/tmp/core-x', { recursive: true, force: true });
  fs.rmSync('/tmp/core.tar.gz', { force: true });
  fs.rmSync(path.join(CORE_DIR, '.git'), { recursive: true, force: true });
  log('core downloaded + extracted ✓');
}

(async () => {
  await ensureCore();
  log('starting core (node index.js in core/)');
  const child = spawn(process.execPath, [CORE_INDEX], { cwd: CORE_DIR, stdio: 'inherit', env: process.env });
  child.on('exit', c => { log(`core exited (${c}) — exiting for panel restart`); process.exit(c || 1); });
})().catch(e => { log('ERROR: ' + e.message); process.exit(1); });
