# Licencia — projeto acadêmico (PUC-Rio, Produtos Digitais)

Material do pitch final do Grupo 4 (banca em 11–12/12/2026).

| Pasta | Conteúdo |
|---|---|
| `roteiro/` | Roteiro do vídeo de explicação do problema (v3, ~4 min 30 s), com fontes |
| `marca/brand.js` | **Arquivo único de marca** (cores, fonte, símbolo, nome). Vídeo, deck e protótipo leem daqui |
| `marca/exploracoes/` | Rodadas de logo (conceitos r2 e refino r3) |
| `marca/fonts/` | Fontes Google (licença OFL) usadas nas peças |
| `video/` | Código do vídeo animado (HTML/SVG → MP4) |

Marca escolhida: **conceito 3a · Dado estruturado** (grade 3×3 com check aceso) + Lexend.

Este material não contém dados internos da CAIXA; números de mercado vêm de fontes públicas
(Banco Mundial, CBIC, Secovi-SP) e da pesquisa do próprio grupo.

## Vídeo
```bash
cd licencia/video
node preview.js /tmp/prev 6 40 120   # quadros de prévia em segundos escolhidos
node render.js licencia_video.mp4 30 # vídeo completo 1080p com a narração
```
`timing.js` guarda as marcas de cena extraídas das pausas da narração. Para trocar a marca, edite só `marca/brand.js` e renderize de novo.
