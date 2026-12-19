/*!
 * Nisf-ul-Ilm (نصف العلم) — Meeraas Aasan
 * © 2026 Muhammad Khalid Khan (محمد خالد خان). All rights reserved.
 * Asatiza-e-kiram (ijazat ke saath): Maulana Muhammad Zuhair Rohani Bazi · Maulana Dr. Abid Jamshed (hafizahumallah ta’ala)
 * Is code ki naqal, tabdeeli, ya kisi aur naam se chalana bagair likhit ijazat mana hai. Dekhein: App-Nisf-ul-Ilm/LICENSE.md
 * Copying, modifying or republishing this code without written permission is not allowed. See App-Nisf-ul-Ilm/LICENSE.md
 */
// Node se chalayen:  node run-tests.js
const E = require('./engine.js'), T = require('./masail-tests.js');
let pass = 0, fail = 0, other = 0, bOk = 0, bAll = 0;
for (const t of T) {
  const r = E.solve(t.heirs);
  const got = {}; (r.groups || []).forEach(g => got[g.key] = E.str(g.share));
  const ok = Object.keys(t.expect).every(k => got[k] === t.expect[k]);
  const mark = ok ? '✅' : (t.status === 'ustad' ? '❌' : '⚠️');
  if (t.status === 'ustad') ok ? pass++ : fail++; else if (t.status === 'bahar') { bAll++; if (ok) bOk++; } else other++;
  console.log(mark, t.id.padEnd(5), t.status.padEnd(8), JSON.stringify(got), ok ? '' : ' expected ' + JSON.stringify(t.expect), r.flags && r.flags.length ? '[' + r.flags + ']' : '');
}
// Takhti (rough work) ki tasdeeq — har masle mein takhti ke aakhri hisse engine ke jawab ke barabar
const K = require('./takhti.js'); let tkOk = 0, tkAll = 0, tkEng = 0;
for (const t of T) { const r = E.solve(t.heirs); if (r.status !== 'ok') continue; tkAll++;
  const b = K.build(r, t.heirs, 'ro', 0); if (b.mode === 'engine') tkEng++;
  const good = b.ok && r.groups.every(g => { const c = b.cols.find(x => x.key === g.key); return Math.abs(c.final / b.F - g.share.n / g.share.d) < 1e-9; });
  if (good) tkOk++; else console.log('❌ takhti', t.id); }
console.log(`Takhti: ${tkOk} ✅ / ${tkAll}  (ustad ke tareeqe par: ${tkAll - tkEng}, sirf natija: ${tkEng})`);
console.log(`\nUstad ke masail: ${pass} ✅ / ${pass + fail}  ·  bahar ki tasdeeq: ${bOk} / ${bAll}  ·  tajweez/pending: ${other}`);
process.exitCode = fail ? 1 : 0;
