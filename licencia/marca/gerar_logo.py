"""Gera os arquivos finais do logo Licencia (conceito 3a) a partir das regras de marca/brand.js.

python3 marca/gerar_logo.py   (requer: pip install fonttools brotli)

Saída em marca/logo/: SVGs com o texto convertido em curvas (não dependem da fonte instalada).
Os PNGs são gerados em seguida por marca/logo_png.js.
"""
import os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(AQUI, 'logo')
os.makedirs(OUT, exist_ok=True)

COR = dict(grafite='#111418', limao='#C6F432', limaoClaro='#86B800', branco='#FFFFFF', gelo='#F2F4F1')
CHECK = {(1, 0), (2, 1), (1, 2), (0, 2)}
F600 = TTFont(os.path.join(AQUI, 'fonts/Lexend-600-latin-3.woff2'))
F400 = TTFont(os.path.join(AQUI, 'fonts/Lexend-400-latin-3.woff2'))


def texto(font, s, size, x, y, tracking=0.0):
    """Converte o texto em um path SVG. (x, y) = início da linha de base. Devolve (d, largura, bbox)."""
    upm = font['head'].unitsPerEm
    k = size / upm
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    hmtx = font['hmtx']
    d, cx = [], 0.0
    xmin = ymin = 1e9
    xmax = ymax = -1e9
    for i, ch in enumerate(s):
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        tp = TransformPen(pen, (k, 0, 0, -k, x + cx, y))
        gs[g].draw(tp)
        d.append(pen.getCommands())
        bp = BoundsPen(gs)
        gs[g].draw(bp)
        if bp.bounds:
            a, b, c, e = bp.bounds
            xmin, xmax = min(xmin, x + cx + a * k), max(xmax, x + cx + c * k)
            ymin, ymax = min(ymin, y - e * k), max(ymax, y - b * k)
        cx += hmtx[g][0] * k + (tracking * size if i < len(s) - 1 else 0)
    return ' '.join(d), cx, (xmin, ymin, xmax, ymax)


def simbolo(fg, accent, x=0, y=0, s=1.0):
    """Grade 3×3: células apagadas em contorno (opacidade .35), check aceso. Base 100×100."""
    out = []
    for r in range(3):
        for c in range(3):
            cx, cy = 9 + c * 29, 9 + r * 29
            if (r, c) in CHECK:
                out.append(f'<rect x="{x + cx * s:.2f}" y="{y + cy * s:.2f}" width="{25 * s:.2f}" height="{25 * s:.2f}" rx="{6 * s:.2f}" fill="{accent}"/>')
            else:
                out.append(f'<rect x="{x + (cx + 1.5) * s:.2f}" y="{y + (cy + 1.5) * s:.2f}" width="{22 * s:.2f}" height="{22 * s:.2f}" rx="{6 * s:.2f}" fill="none" stroke="{fg}" stroke-opacity=".35" stroke-width="{3 * s:.2f}"/>')
    return '\n  '.join(out)


def svg(w, h, corpo, fundo=None):
    bg = f'<rect width="{w:.2f}" height="{h:.2f}" fill="{fundo}"/>\n  ' if fundo else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.0f}" height="{h:.0f}">\n  {bg}{corpo}\n</svg>\n'


def wordmark(cor, x, base, size, iniciativa=True):
    """'licencia' em Lexend 600 (tracking -0,035em) + 'uma iniciativa CAIXA' alinhado à direita."""
    d, w, bb = texto(F600, 'licencia', size, x, base, -0.035)
    partes = [f'<path d="{d}" fill="{cor}"/>']
    caixa = bb
    if iniciativa:
        sz = size * 0.2
        b2 = base + size * 0.12 + sz
        _, w1, _ = texto(F400, 'uma iniciativa ', sz, 0, 0)
        _, w2, _ = texto(F600, 'CAIXA', sz, 0, 0)
        x0 = bb[2] - (w1 + w2)
        d1, _, bb1 = texto(F400, 'uma iniciativa ', sz, x0, b2)
        d2, _, bb2 = texto(F600, 'CAIXA', sz, x0 + w1, b2)
        partes.append(f'<path d="{d1} {d2}" fill="{cor}" fill-opacity=".75"/>')
        caixa = (min(bb[0], bb1[0]), bb[1], max(bb[2], bb2[2]), max(bb1[3], bb2[3]))
    return partes, caixa


def horizontal(fg, accent, iniciativa=True, fundo=None):
    # proporções do vídeo: símbolo 260 px, nome 190 px, espaço 56 px
    S, size, gap, pad = 260, 190, 56, 40
    partes, bb = wordmark(fg, 0, 0, size, iniciativa)
    th = bb[3] - bb[1]
    h = max(S, th) + 2 * pad
    sy = (h - S) / 2
    ox = pad + S + gap - bb[0]
    oy = (h - th) / 2 - bb[1]
    w = pad + S + gap + (bb[2] - bb[0]) + pad
    corpo = simbolo(fg, accent, pad, sy, S / 100) + f'\n  <g transform="translate({ox:.2f} {oy:.2f})">' + ''.join(partes) + '</g>'
    return svg(w, h, corpo, fundo)


def vertical(fg, accent, fundo=None):
    S, size, gap, pad = 320, 190, 40, 40
    partes, bb = wordmark(fg, 0, 0, size, True)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    w = max(S, tw) + 2 * pad
    h = pad + S + gap + th + pad
    corpo = simbolo(fg, accent, (w - S) / 2, pad, S / 100) + f'\n  <g transform="translate({(w - tw) / 2 - bb[0]:.2f} {pad + S + gap - bb[1]:.2f})">' + ''.join(partes) + '</g>'
    return svg(w, h, corpo, fundo)


def so_nome(fg, iniciativa=True):
    pad = 30
    partes, bb = wordmark(fg, 0, 0, 190, iniciativa)
    w, h = bb[2] - bb[0] + 2 * pad, bb[3] - bb[1] + 2 * pad
    return svg(w, h, f'<g transform="translate({pad - bb[0]:.2f} {pad - bb[1]:.2f})">' + ''.join(partes) + '</g>')


def icone(fundo, fg, accent):
    """Ícone de app / favicon: símbolo sobre quadrado arredondado."""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">\n  <rect width="100" height="100" rx="22" fill="{fundo}"/>\n  {simbolo(fg, accent, 10, 10, .8)}\n</svg>\n'


ARQ = {
    # para fundo escuro (grafite): nome branco, check limão
    'licencia_horizontal_fundo-escuro.svg': horizontal(COR['branco'], COR['limao']),
    'licencia_horizontal_sem-iniciativa_fundo-escuro.svg': horizontal(COR['branco'], COR['limao'], iniciativa=False),
    'licencia_vertical_fundo-escuro.svg': vertical(COR['branco'], COR['limao']),
    'licencia_simbolo_fundo-escuro.svg': svg(100, 100, simbolo(COR['branco'], COR['limao'])),
    'licencia_nome_fundo-escuro.svg': so_nome(COR['branco']),
    # para fundo claro: nome grafite, check limão escuro (contraste)
    'licencia_horizontal_fundo-claro.svg': horizontal(COR['grafite'], COR['limaoClaro']),
    'licencia_horizontal_sem-iniciativa_fundo-claro.svg': horizontal(COR['grafite'], COR['limaoClaro'], iniciativa=False),
    'licencia_vertical_fundo-claro.svg': vertical(COR['grafite'], COR['limaoClaro']),
    'licencia_simbolo_fundo-claro.svg': svg(100, 100, simbolo(COR['grafite'], COR['limaoClaro'])),
    'licencia_nome_fundo-claro.svg': so_nome(COR['grafite']),
    # com fundo aplicado (prontos para slide, e-mail, redes)
    'licencia_horizontal_com-fundo-grafite.svg': horizontal(COR['branco'], COR['limao'], fundo=COR['grafite']),
    'licencia_horizontal_com-fundo-gelo.svg': horizontal(COR['grafite'], COR['limaoClaro'], fundo=COR['gelo']),
    'licencia_icone-app.svg': icone(COR['grafite'], COR['branco'], COR['limao']),
}
for nome, conteudo in ARQ.items():
    with open(os.path.join(OUT, nome), 'w') as f:
        f.write(conteudo)
print(len(ARQ), 'SVGs em', OUT)
