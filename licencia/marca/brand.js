// Licencia — arquivo único de marca.
// Todas as peças (vídeo, deck, protótipo) leem daqui. Para trocar a marca,
// altere só este arquivo e renderize de novo.

const BRAND = {
  conceito: '3a · Dado estruturado',
  fonte: { familia: 'Lexend', css: '../marca/fonts/fonts3.css', pesoTitulo: 600, pesoTexto: 400 },
  cores: {
    grafite: '#111418',   // fundo principal
    limao: '#C6F432',     // destaque / "aprovado" em fundo escuro
    limaoClaro: '#86B800',// destaque em fundo claro
    cinza: '#5B6472',     // textos secundários
    gelo: '#F2F4F1',      // fundo claro
    branco: '#FFFFFF',
    alerta: '#FF8A3D',    // exigência / atraso (uso pontual)
  },
  // Células da grade 3x3 que formam o check: [linha, coluna]
  checkCells: [[1, 0], [2, 1], [1, 2], [0, 2]],
};

// Símbolo: grade 3x3; células apagadas em contorno, check aceso.
// opts.lit = lista de células acesas (padrão: o check completo) — usado na animação.
function symbolSVG({ fg = BRAND.cores.branco, accent = BRAND.cores.limao, lit = BRAND.checkCells, size } = {}) {
  const on = new Set(lit.map(([r, c]) => `${r},${c}`));
  let cells = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = 9 + c * 29, y = 9 + r * 29, L = on.has(`${r},${c}`);
    cells += L
      ? `<rect data-cell="${r},${c}" x="${x}" y="${y}" width="25" height="25" rx="6" fill="${accent}"/>`
      : `<rect data-cell="${r},${c}" x="${x + 1.5}" y="${y + 1.5}" width="22" height="22" rx="6" fill="none" stroke="${fg}" stroke-opacity=".35" stroke-width="3"/>`;
  }
  const s = size ? ` width="${size}" height="${size}"` : '';
  return `<svg viewBox="0 0 100 100"${s} xmlns="http://www.w3.org/2000/svg">${cells}</svg>`;
}

function wordmarkHTML({ color = BRAND.cores.branco, size = 64, iniciativa = true } = {}) {
  return `<div style="line-height:1"><div style="font-family:${BRAND.fonte.familia};font-weight:${BRAND.fonte.pesoTitulo};font-size:${size}px;letter-spacing:-.035em;color:${color}">licencia</div>` +
    (iniciativa ? `<div style="font-family:${BRAND.fonte.familia};font-weight:${BRAND.fonte.pesoTexto};font-size:${size * 0.2}px;color:${color};opacity:.75;text-align:right;margin-top:${size * 0.12}px">uma iniciativa <b>CAIXA</b></div>` : '') + `</div>`;
}

if (typeof module !== 'undefined') module.exports = { BRAND, symbolSVG, wordmarkHTML };
