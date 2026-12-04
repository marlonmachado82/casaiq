// Trilha de efeitos sonoros do vídeo v2: node sfx.js
// Edite a lista CUES e rode o script; ele reescreve o bloco <!--SFX:BEGIN--> … <!--SFX:END--> do index.html.
// Efeitos: Pixabay Content License (vindos do HyperFrames, skills/media-use/audio/assets/sfx).
// Volumes baixos para ficar por baixo da narração (a voz é o relógio).
const fs = require('fs');
const path = require('path');
const DUR = { whoosh: .57, 'whoosh-short': .57, pop: .72, 'click-soft': .37, click: .37, ping: 1.32, 'glitch-1': 2.64, 'glitch-3': 3.1, typing: 1.5, error: 1.62, riser: 10.03, 'impact-bass-1': 2.12, sparkle: 1.8, chime: 2.5, notification: 2.46 };

// [tempo em s, efeito, volume]
const CUES = [
  // cena 1
  [2.6, 'click-soft', .35], [3.97, 'click-soft', .35], [5.6, 'pop', .4], [8.25, 'ping', .35],
  [12.65, 'whoosh-short', .55], [15.9, 'click', .4], [17.4, 'click', .4],
  [18.0, 'whoosh', .6],
  // cena 2
  [22.6, 'pop', .4], [31.4, 'pop', .45], [34.2, 'click-soft', .35], [36.4, 'glitch-3', .3], [38.7, 'click-soft', .35],
  [41.2, 'click-soft', .3], [42.1, 'click-soft', .3], [43.0, 'click-soft', .3],
  [44.9, 'whoosh-short', .6],
  // cena 3 (um toque leve para cada ator)
  ...[49.1, 50.7, 52.8, 54.4, 57.6, 59.45, 61.45, 63.5, 65.0, 67.6, 68.9, 71.8, 72.4].map(t => [t, 'click-soft', .22]),
  [77.55, 'glitch-3', .35],
  [79.3, 'whoosh', .6],
  // cena 4
  [82.3, 'pop', .4], [83.1, 'whoosh-short', .4], [88.35, 'glitch-1', .3], [90.6, 'typing', .3], [93.6, 'typing', .3], [96.6, 'typing', .3],
  [94.6, 'pop', .35], [97.6, 'pop', .35], [105.4, 'error', .3], [110.6, 'error', .35],
  [114.2, 'ping', .35], [119.6, 'ping', .35], [127.8, 'whoosh-short', .3], [130.8, 'whoosh-short', .35],
  [137.5, 'whoosh', .6],
  // cena 5
  [139.6, 'ping', .35], [149.6, 'pop', .3], [155.6, 'ping', .35], [159.9, 'pop', .35], [164.2, 'click-soft', .3],
  [173.5, 'whoosh-short', .3], [176.2, 'whoosh-short', .45], [180.9, 'chime', .3],
  // cena 6: um único riser que cresce até a marca, e um impacto
  [191.8 - 10.03, 'riser', .32], [188.55, 'whoosh-short', .5], [191.8, 'impact-bass-1', .7],
  [193.9, 'whoosh', .55],
  // cena 7
  [195.6, 'whoosh-short', .45], [196.6, 'pop', .4], [204.6, 'click-soft', .3], [209.1, 'sparkle', .3], [216.6, 'whoosh-short', .3],
  [220.0, 'pop', .35], [225.3, 'glitch-3', .25], [231.1, 'click-soft', .3], [231.8, 'click-soft', .3], [232.5, 'click-soft', .3],
  [234.6, 'pop', .3], [238.7, 'pop', .35], [246.8, 'click', .35], [247.5, 'click', .35], [248.2, 'notification', .3],
  [251.6, 'whoosh', .6],
  // cena 8
  [252.6, 'ping', .35], [258.2, 'whoosh-short', .3], [260.2, 'pop', .4], [264.0, 'whoosh-short', .35], [266.3, 'sparkle', .3],
  [274.7, 'whoosh', .55],
  // cena 9
  [280.0, 'click-soft', .3], [285.1, 'sparkle', .45], [290.15, 'chime', .35],
];

const lanes = []; // fim de cada pista; o narrador está na pista 0
const tags = CUES.sort((a, b) => a[0] - b[0]).map(([t, name, vol], i) => {
  const end = t + DUR[name];
  let k = lanes.findIndex(e => e <= t - .01); if (k < 0) { k = lanes.length; lanes.push(0); }
  lanes[k] = end;
  return `  <audio id="sfx${String(i + 1).padStart(3, '0')}" class="clip" data-start="${t.toFixed(2)}" data-duration="${DUR[name]}" data-track-index="${k + 1}" data-volume="${vol}" src="assets/sfx/${name}.mp3"></audio>`;
});
const f = path.join(__dirname, 'index.html');
const html = fs.readFileSync(f, 'utf8').replace(/<!--SFX:BEGIN-->[\s\S]*<!--SFX:END-->/, `<!--SFX:BEGIN-->\n${tags.join('\n')}\n<!--SFX:END-->`);
fs.writeFileSync(f, html);
console.log(`${tags.length} efeitos em ${lanes.length} pistas`);
