// Dashboard se board link chalu/band: board_bridge.js ko child process ki tarah chalata hai aur uski aakhri baat yaad rakhta hai.
const path = require('node:path');
const { spawn } = require('node:child_process');

function createBoardLink(options = {}) {
  const start = options.spawn || (() => spawn(process.execPath, [path.join(__dirname, 'board_bridge.js')], { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] }));
  let child = null, last = '', ai = null, shared = null;
  const now = options.now || Date.now;
  // Models ka aakhri jawab sirf 10 s tak "taza" mana jaata hai
  const status = () => ({ running: !!child, last, ai: child && ai && now() - ai.at < 10000 ? ai : null, shared: child && shared && now() - shared.at < 10000 ? shared.n : 0 });
  const note = (line) => {
    const m2 = /^SHARED (\d+)$/.exec(line);
    if (m2) { shared = { n: Number(m2[1]), at: now() }; return; }
    if (!line.startsWith('AI ')) { last = line.slice(0, 200); return; }
    try { const m = JSON.parse(line.slice(3)); ai = { see: m.see || null, hear: m.hear || null, at: now() }; } catch { /* adhoori line: agli aa jayegi */ }
  };
  return {
    status,
    set(on) {
      if (on && !child) {
        last = 'starting'; ai = null; shared = null;
        child = start();
        let rest = '';
        const feed = (chunk) => { const lines = (rest + String(chunk)).split('\n'); rest = lines.pop().slice(-4000); lines.map((l) => l.trim()).filter(Boolean).forEach(note); };
        child.stdout.on('data', feed); child.stderr.on('data', feed);
        const me = child; child.on('exit', () => { if (child === me) child = null; });
      } else if (!on && child) { child.kill(); child = null; last = 'stopped'; }
      return status();
    }
  };
}
module.exports = { createBoardLink };
