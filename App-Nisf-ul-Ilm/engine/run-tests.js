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
console.log(`\nUstad ke masail: ${pass} ✅ / ${pass + fail}  ·  bahar ki tasdeeq: ${bOk} / ${bAll}  ·  tajweez/pending: ${other}`);
process.exitCode = fail ? 1 : 0;
