// Marcas de tempo extraídas da narração (licencia/video/audio/narracao_v3.mp3, 293,16 s)
// por detecção de pausas (ffmpeg silencedetect, -35 dB). Pausas de ~1,2 s = troca de cena.
// Tempos internos de cada cena são relativos ao início da cena.
const TIMING = {
  total: 293.16,
  scenes: [
    { id: 1, start: 0.0 },    // O investimento
    { id: 2, start: 18.2 },   // 5.570 regras
    { id: 3, start: 45.1 },   // Muitos atores
    { id: 4, start: 79.5 },   // Como funciona hoje
    { id: 5, start: 137.7 },  // Quem paga a conta
    { id: 6, start: 183.7 },  // A virada
    { id: 7, start: 194.1 },  // Como resolve
    { id: 8, start: 251.8 },  // Quem ganha / CAIXA
    { id: 9, start: 274.9 },  // Fecho
  ],
};
TIMING.scenes.forEach((s, i, a) => { s.end = i < a.length - 1 ? a[i + 1].start : TIMING.total; });
if (typeof module !== 'undefined') module.exports = { TIMING };
