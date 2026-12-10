"""Generate portable SVG lockups from the original mark and outlined DM Sans glyphs."""
from html import escape
from pathlib import Path
import re
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

root = Path("public/brand")
original = (root / "logo.svg").read_text()
glyph = re.search(r"<g\b[\s\S]*</g>", original)[0]
regular = TTFont("scripts/brand-fonts/dm-sans-400.ttf")
bold = TTFont("scripts/brand-fonts/dm-sans-700.ttf")

def lettering(text, font, size, x, baseline, fill, center=False):
    cmap = font.getBestCmap()
    glyphset = font.getGlyphSet()
    letters = [cmap[ord(c)] for c in text]
    zoom = size / font['head'].unitsPerEm
    if center:
        x -= sum(glyphset[n].width for n in letters) * zoom / 2
    pen = SVGPathPen(glyphset, ntos=lambda n: f'{n:.3f}'.rstrip('0').rstrip('.'))
    for name in letters:
        glyphset[name].draw(TransformPen(pen, (zoom, 0, 0, -zoom, x, baseline)))
        x += glyphset[name].width * zoom
    return f'<path fill="{fill}" d="{pen.getCommands()}"/>'

def lockup(vertical, reverse):
    night, paper, blue = "#12304E", "#FFFEFA", "#0755A0"
    foreground = paper if reverse else night
    region = "#B7DAD9" if reverse else "#4A6071"
    mark = glyph.replace("#0755a0", paper if reverse else blue)
    if vertical:
        width, height = (440, 332)
        image = f'<g transform="translate(186 26) scale(.147)">{mark}</g>'
        copy = lettering("UMEFCH", bold, 54, 220, 228, foreground, True)
        copy += lettering("Unidad de Medicina Materno Fetal", regular, 20, 220, 260, foreground, True)
        copy += lettering("CHOLUTECA", bold, 14, 220, 291, region, True)
    else:
        width, height = (528, 174)
        image = f'<g transform="translate(27 20) scale(.133)">{mark}</g>'
        copy = lettering("UMEFCH", bold, 54, 116, 76, foreground)
        copy += lettering("Unidad de Medicina Materno Fetal", regular, 21, 117, 108, foreground)
        copy += lettering("CHOLUTECA", bold, 14, 118, 134, region)
    title = escape("UMEFCH · Unidad de Medicina Materno Fetal de Choluteca")
    return f'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{title}" viewBox="0 0 {width} {height}">{image}{copy}</svg>'

(root / "logotipo-horizontal.svg").write_text(lockup(False, False) + "\n")
(root / "logotipo-vertical.svg").write_text(lockup(True, False) + "\n")
(root / "logotipo-invertido.svg").write_text(lockup(False, True) + "\n")
