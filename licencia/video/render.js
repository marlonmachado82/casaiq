// Renderiza o vídeo: node render.js saida.mp4 [fps] [inicio] [fim]
// Captura cada quadro com o Chromium (Playwright) e envia ao ffmpeg, que junta a narração.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
(async () => {
  const out = process.argv[2] || 'licencia_video.mp4';
  const fps = +(process.argv[3] || 24);
  const audio = path.resolve(__dirname, 'audio/narracao_v3.mp3');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.resolve(__dirname, 'index.html'));
  await p.evaluate(() => document.fonts.ready);
  const total = await p.evaluate(() => TIMING.total);
  const t0 = +(process.argv[4] || 0), t1 = +(process.argv[5] || total);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-ss', String(t0), '-t', String(t1 - t0), '-i', audio,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', out],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.ceil((t1 - t0) * fps);
  const started = Date.now();
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.render(t), t0 + i / fps);
    const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 240 === 0) console.log(`${i}/${n} quadros · ${((Date.now() - started) / 1000).toFixed(0)} s`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await b.close();
  console.log('ok', out);
})();
