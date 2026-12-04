// Converte os SVGs de marca/logo/ em PNG (fundo transparente) e monta a folha de conferência.
// node marca/logo_png.js   (depois de python3 marca/gerar_logo.py)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, 'logo');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const svgs = fs.readdirSync(DIR).filter(f => f.endsWith('.svg'));
  for (const f of svgs) {
    const src = fs.readFileSync(path.join(DIR, f), 'utf8');
    const [, w, h] = src.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
    const larg = f.includes('icone') ? [512, 180, 32] : f.includes('simbolo') ? [1024, 256] : [2000];
    for (const W of larg) {
      const H = Math.round(W * h / w);
      await p.setViewportSize({ width: W, height: H });
      await p.setContent(`<html><body style="margin:0;background:transparent">${src.replace(/width="[\d.]+" height="[\d.]+"/, `width="${W}" height="${H}"`)}</body></html>`);
      const nome = f.replace('.svg', larg.length > 1 ? `_${W}px.png` : '.png');
      await p.screenshot({ path: path.join(DIR, 'png', nome), omitBackground: true, clip: { x: 0, y: 0, width: W, height: H } });
    }
  }
  // folha de conferência
  const cards = svgs.map(f => { const claro = f.includes('claro') || f.includes('gelo');
    return `<div style="background:${claro ? '#F2F4F1' : '#111418'};border-radius:16px;padding:28px;display:flex;flex-direction:column;gap:14px"><div style="height:150px;display:flex;align-items:center;justify-content:center"><img src="data:image/svg+xml;base64,${Buffer.from(fs.readFileSync(path.join(DIR, f))).toString('base64')}" style="max-height:150px;max-width:100%"></div><div style="font:14px monospace;color:${claro ? '#5B6472' : '#8C96A3'}">${f}</div></div>`; }).join('');
  await p.setViewportSize({ width: 1600, height: 1200 });
  await p.setContent(`<body style="margin:0;padding:30px;background:#2A313A;display:grid;grid-template-columns:repeat(3,1fr);gap:20px">${cards}</body>`);
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(DIR, 'Licencia_Logo_Folha.png'), fullPage: true });
  await b.close();
  console.log('ok');
})();
