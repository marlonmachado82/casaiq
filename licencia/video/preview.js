// Gera quadros de prévia em tempos escolhidos: node preview.js saida_dir t1 t2 ...
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [out, ...ts] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('file://' + path.resolve(__dirname, 'index.html'));
  await p.evaluate(() => document.fonts.ready);
  for (const t of ts) {
    await p.evaluate(t => window.render(t), +t);
    await p.screenshot({ path: `${out}/f_${String(t).padStart(6, '0')}.png` });
  }
  if (errs.length) console.log('ERROS:', errs.join('\n'));
  await b.close();
})();
