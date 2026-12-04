#!/usr/bin/env python3
"""Generate GMAJ Desarrollos commercial investment PDF dossier.

Produces a crisp, 3-page A4 PDF at public/dossier-edificio-bv-san-juan-600.pdf
using standard Type 1 Helvetica fonts with WinAnsiEncoding (cp1252) so text is
selectable, lightweight, and renders consistently across browsers and PDF readers.
"""

from pathlib import Path
import zlib

PAGE_W = 595.0
PAGE_H = 842.0
MARGIN_X = 34.0
CONTENT_W = PAGE_W - 2 * MARGIN_X
MARGIN_BOTTOM = 38.0

# Palette aligned with GMAJ Desarrollos landing page
C_DARK = (18, 20, 23)        # #121417
C_DARK_ALT = (28, 32, 38)    # #1C2026
C_BG = (245, 244, 241)       # #F5F4F1
C_CARD = (255, 255, 255)     # #FFFFFF
C_CARD_SOFT = (250, 249, 246)# #FAF9F6
C_BORDER = (224, 221, 214)   # #E0DDD6
C_TERRACOTTA = (194, 69, 31) # #C2451F
C_CORAL = (226, 138, 107)    # #E28A6B
C_GREEN = (21, 128, 61)      # #15803D
C_GREEN_BG = (236, 253, 243) # #ECFDF3
C_AMBER_BG = (254, 243, 238) # #FEF3EE
C_SLATE = (48, 54, 62)       # #30363E
C_MUTED = (96, 102, 112)     # #606670
C_LIGHT_TXT = (214, 218, 224)# #D6DAE0
C_WHITE = (255, 255, 255)

# Approximate Helvetica (F1) and Helvetica-Bold (F2) character widths in 1/1000 em
CHAR_WIDTHS_REG = {
    ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
    '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
    '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
    '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556,
    '@': 1015, 'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
    'H': 722, 'I': 278, 'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778,
    'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
    'X': 667, 'Y': 667, 'Z': 611, '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556,
    '`': 333, 'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556,
    'h': 556, 'i': 222, 'j': 222, 'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556,
    'p': 556, 'q': 556, 'r': 333, 's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722,
    'x': 500, 'y': 500, 'z': 500, '{': 334, '|': 260, '}': 334, '~': 584,
    '·': 278, '•': 350, '–': 556, '—': 1000, '°': 400, '²': 333, '³': 333,
    'á': 556, 'é': 556, 'í': 278, 'ó': 556, 'ú': 556, 'ü': 556, 'ñ': 556,
    'Á': 667, 'É': 667, 'Í': 278, 'Ó': 778, 'Ú': 722, 'Ñ': 722, '¿': 611, '¡': 333,
}

CHAR_WIDTHS_BOLD = {
    ' ': 278, '!': 333, '"': 474, '#': 556, '$': 556, '%': 889, '&': 722, "'": 238,
    '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
    '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
    '8': 556, '9': 556, ':': 333, ';': 333, '<': 584, '=': 584, '>': 584, '?': 611,
    '@': 975, 'A': 722, 'B': 722, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
    'H': 722, 'I': 278, 'J': 556, 'K': 722, 'L': 611, 'M': 833, 'N': 722, 'O': 778,
    'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
    'X': 667, 'Y': 667, 'Z': 611, '[': 333, '\\': 278, ']': 333, '^': 584, '_': 556,
    '`': 333, 'a': 556, 'b': 611, 'c': 556, 'd': 611, 'e': 556, 'f': 333, 'g': 611,
    'h': 611, 'i': 278, 'j': 278, 'k': 556, 'l': 278, 'm': 889, 'n': 611, 'o': 611,
    'p': 611, 'q': 611, 'r': 389, 's': 556, 't': 333, 'u': 611, 'v': 556, 'w': 778,
    'x': 556, 'y': 556, 'z': 500, '{': 389, '|': 280, '}': 389, '~': 584,
    '·': 278, '•': 350, '–': 556, '—': 1000, '°': 400, '²': 333, '³': 333,
    'á': 556, 'é': 556, 'í': 278, 'ó': 611, 'ú': 611, 'ü': 611, 'ñ': 611,
    'Á': 722, 'É': 667, 'Í': 278, 'Ó': 778, 'Ú': 722, 'Ñ': 722, '¿': 611, '¡': 333,
}


def text_width(text: str, size: float, bold: bool = False) -> float:
    table = CHAR_WIDTHS_BOLD if bold else CHAR_WIDTHS_REG
    default_w = 580 if bold else 530
    scale = 1.20 if bold else 1.17
    total = sum(table.get(ch, default_w) for ch in text)
    return (total / 1000.0) * size * scale


def wrap_text(text: str, max_width: float, size: float, bold: bool = False) -> list[str]:
    words = text.split(' ')
    lines: list[str] = []
    current = ''
    for word in words:
        candidate = word if not current else f'{current} {word}'
        if text_width(candidate, size, bold) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def pdf_escape_winansi(text: str) -> bytes:
    raw = text.encode('cp1252')
    out = bytearray()
    for b in raw:
        if b in (ord('('), ord(')'), ord('\\')):
            out.extend(b'\\' + bytes([b]))
        else:
            out.append(b)
    return bytes(out)


def rgb(color: tuple[int, int, int]) -> str:
    return f'{color[0] / 255.0:.4f} {color[1] / 255.0:.4f} {color[2] / 255.0:.4f}'


class PageCanvas:
    def __init__(self) -> None:
        self.ops: list[bytes] = []

    def cmd(self, s: str) -> None:
        self.ops.append(s.encode('ascii'))

    def fill_rect(self, x: float, y: float, w: float, h: float, color: tuple[int, int, int]) -> None:
        yb = PAGE_H - y - h
        self.cmd(f'{rgb(color)} rg {x:.2f} {yb:.2f} {w:.2f} {h:.2f} re f')

    def stroke_rect(
        self, x: float, y: float, w: float, h: float, color: tuple[int, int, int], width: float = 0.75
    ) -> None:
        yb = PAGE_H - y - h
        self.cmd(f'{width:.2f} w {rgb(color)} RG {x:.2f} {yb:.2f} {w:.2f} {h:.2f} re S')

    def card(
        self,
        x: float,
        y: float,
        w: float,
        h: float,
        fill: tuple[int, int, int] = C_CARD,
        border: tuple[int, int, int] | None = C_BORDER,
        left_accent: tuple[int, int, int] | None = None,
        accent_w: float = 3.0,
    ) -> None:
        self.fill_rect(x, y, w, h, fill)
        if border is not None:
            self.stroke_rect(x, y, w, h, border, 0.75)
        if left_accent is not None:
            self.fill_rect(x, y, accent_w, h, left_accent)

    def hline(self, x: float, y: float, w: float, color: tuple[int, int, int], width: float = 0.75) -> None:
        yb = PAGE_H - y
        self.cmd(f'{width:.2f} w {rgb(color)} RG {x:.2f} {yb:.2f} m {x + w:.2f} {yb:.2f} l S')

    def text(
        self,
        x: float,
        y_baseline: float,
        txt: str,
        size: float = 9.5,
        color: tuple[int, int, int] = C_DARK,
        bold: bool = False,
        align: str = 'left',
    ) -> None:
        font = '/F2' if bold else '/F1'
        draw_x = x
        if align == 'right':
            draw_x = x - text_width(txt, size, bold)
        elif align == 'center':
            draw_x = x - text_width(txt, size, bold) / 2.0
        yb = PAGE_H - y_baseline
        self.ops.append(
            b'BT '
            + f'{font} {size:.2f} Tf {rgb(color)} rg 1 0 0 1 {draw_x:.2f} {yb:.2f} Tm ('.encode('ascii')
            + pdf_escape_winansi(txt)
            + b') Tj ET'
        )

    def text_block(
        self,
        x: float,
        y_first_baseline: float,
        lines: list[str],
        size: float = 9.2,
        leading: float = 12.8,
        color: tuple[int, int, int] = C_SLATE,
        bold: bool = False,
    ) -> float:
        y = y_first_baseline
        for line in lines:
            self.text(x, y, line, size=size, color=color, bold=bold)
            y += leading
        return y

    def badge(
        self,
        x: float,
        y_top: float,
        txt: str,
        bg: tuple[int, int, int],
        fg: tuple[int, int, int],
        size: float = 7.0,
        pad_x: float = 6.0,
        h: float = 14.0,
    ) -> float:
        w = text_width(txt, size, bold=True) + pad_x * 2
        self.fill_rect(x, y_top, w, h, bg)
        self.text(x + pad_x, y_top + h - 4.2, txt, size=size, color=fg, bold=True)
        return w

    def stream_bytes(self) -> bytes:
        return b'\n'.join(self.ops)


def draw_footer(c: PageCanvas, left_txt: str, page_num: int, total_pages: int) -> None:
    y = PAGE_H - 26.0
    c.hline(MARGIN_X, y - 9.0, CONTENT_W, C_BORDER, 0.7)
    c.text(MARGIN_X, y + 2.0, left_txt, size=7.6, color=C_MUTED)
    c.text(PAGE_W - MARGIN_X, y + 2.0, f'Página {page_num} de {total_pages}', size=7.6, color=C_MUTED, bold=True, align='right')


def draw_compact_header(c: PageCanvas, section_kicker: str, section_title: str, page_tag: str) -> float:
    hdr_h = 60.0
    c.fill_rect(0, 0, PAGE_W, hdr_h, C_DARK)
    c.fill_rect(0, hdr_h, PAGE_W, 3.0, C_TERRACOTTA)
    c.text(MARGIN_X, 23.0, section_kicker, size=7.6, color=C_CORAL, bold=True)
    c.text(MARGIN_X, 43.0, section_title, size=14.2, color=C_WHITE, bold=True)
    c.text(PAGE_W - MARGIN_X, 43.0, page_tag, size=8.4, color=C_LIGHT_TXT, bold=True, align='right')
    return hdr_h + 18.0


def build_page_1() -> PageCanvas:
    c = PageCanvas()
    c.fill_rect(0, 0, PAGE_W, PAGE_H, C_BG)

    # Hero Dark Header
    hdr_h = 112.0
    c.fill_rect(0, 0, PAGE_W, hdr_h, C_DARK)
    c.fill_rect(0, hdr_h, PAGE_W, 3.5, C_TERRACOTTA)

    c.text(MARGIN_X, 26.0, 'GMAJ DESARROLLOS  |  DOSSIER COMERCIAL DE INVERSIÓN', size=8.2, color=C_CORAL, bold=True)
    c.text(MARGIN_X, 54.0, 'Edificio en Bloque en Venta - Bv. San Juan 600', size=19.0, color=C_WHITE, bold=True)
    c.text(MARGIN_X, 74.0, 'Centro de Córdoba Capital  ·  Zona Tribunales  ·  Operación integral en bloque', size=9.6, color=C_LIGHT_TXT)
    c.text(MARGIN_X, 93.0, 'Documento informativo orientativo (no incluye contratos ni documentación privada de inquilinos)', size=7.8, color=(155, 162, 174))

    y = hdr_h + 16.0

    # Top 2 KPI Cards
    gap = 12.0
    kpi_w = (CONTENT_W - gap) / 2.0
    kpi_h = 72.0

    c.card(MARGIN_X, y, kpi_w, kpi_h, fill=C_DARK, border=None)
    c.text(MARGIN_X + 14.0, y + 19.0, 'VALOR DEL EDIFICIO COMPLETO', size=7.8, color=C_LIGHT_TXT, bold=True)
    c.text(MARGIN_X + 14.0, y + 44.0, 'USD 307.000', size=19.5, color=C_WHITE, bold=True)
    c.text(MARGIN_X + 14.0, y + 60.0, 'Venta exclusiva en bloque (edificio completo)', size=7.7, color=(170, 176, 188))

    x2 = MARGIN_X + kpi_w + gap
    c.card(x2, y, kpi_w, kpi_h, fill=C_DARK, border=None, left_accent=C_TERRACOTTA, accent_w=3.5)
    c.text(x2 + 14.0, y + 19.0, 'INGRESO MENSUAL TOTAL ESTIMADO', size=7.8, color=C_CORAL, bold=True)
    c.text(x2 + 14.0, y + 44.0, '$3.730.000 ARS / mes', size=18.0, color=C_WHITE, bold=True)
    c.text(x2 + 14.0, y + 60.0, 'Proyección anual: $44.760.000 ARS (ver detalle pág. 2)', size=7.5, color=(170, 176, 188))

    y += kpi_h + 20.0

    # Section 01: Composition
    c.text(MARGIN_X, y, '01. COMPOSICIÓN DEL ACTIVO (360 m² CUBIERTOS + 120 m² TERRAZA)', size=9.5, color=C_TERRACOTTA, bold=True)
    y += 11.0

    composition_cards = [
        (
            'Planta Baja (~100 m²) - Oficinas comerciales',
            'Frente directo sobre Bv. San Juan 600 con 2 baños y 2 cocinas. Actualmente alquilada a un estudio jurídico bajo contrato vigente por 3 años con actualización por IPC ($1.100.000 ARS/mes).',
        ),
        (
            'Primer Piso - Dos lofts residenciales (Loft 1 y Loft 2 · ~55 m² c/u)',
            'Dos unidades modernas y luminosas en modalidad de alquiler residencial tradicional ($615.000 ARS mensuales por unidad · subtotal $1.230.000 ARS/mes contractuales).',
        ),
        (
            'Segundo Piso - Dos lofts en explotación temporaria (Loft 3 y Loft 4 · ~55 m² c/u)',
            'Dos unidades destinadas a alquiler temporario, con un ingreso promedio mensual estimado equivalente a $700.000 ARS por unidad (sujeto a ocupación y demanda, no garantizado).',
        ),
        (
            'Terraza Superior (120 m² propios)',
            'Remate exclusivo del edificio equipado con quincho techado, asador, baño completo y espacio social de uso privado para el inmueble.',
        ),
    ]

    for title, desc in composition_cards:
        lines = wrap_text(desc, CONTENT_W - 34.0, 8.7, bold=False)
        box_h = 28.0 + len(lines) * 12.2 + 9.0
        c.card(MARGIN_X, y, CONTENT_W, box_h, fill=C_CARD, border=C_BORDER, left_accent=C_TERRACOTTA, accent_w=3.0)
        c.text(MARGIN_X + 15.0, y + 19.0, title, size=10.0, color=C_DARK, bold=True)
        c.text_block(MARGIN_X + 15.0, y + 34.0, lines, size=8.7, leading=12.2, color=C_SLATE)
        y += box_h + 8.0

    # 5-column technical specs bar
    specs_h = 44.0
    c.card(MARGIN_X, y, CONTENT_W, specs_h, fill=C_DARK, border=None)
    specs = [
        ('ANTIGÜEDAD', '6 años'),
        ('ORIENTACIÓN', 'Noroeste'),
        ('DOMINIO', 'Escritura'),
        ('SERVICIOS', 'Completos'),
        ('EXPENSAS', '$60.000'),
    ]
    col_w = CONTENT_W / len(specs)
    for idx, (k, v) in enumerate(specs):
        sx = MARGIN_X + idx * col_w + 12.0
        c.text(sx, y + 16.0, k, size=7.0, color=(166, 172, 184), bold=True)
        c.text(sx, y + 32.0, v, size=10.0, color=C_WHITE, bold=True)
    y += specs_h + 18.0

    # Section 02: Strategic Location
    c.text(MARGIN_X, y, '02. UBICACIÓN ESTRATÉGICA - BV. SAN JUAN 600, CÓRDOBA CAPITAL', size=9.5, color=C_TERRACOTTA, bold=True)
    y += 10.0

    loc_headline = 'Referencias a pie: La Cañada (2 cuadras) · Tribunales I (4 cuadras) · Paseo Sobremonte (5 cuadras) · Patio Olmos (6 cuadras)'
    loc_desc = (
        'Conectividad directa sobre corredor de Bv. San Juan con acceso rápido a Nueva Córdoba y Ciudad Universitaria '
        '(UNC) en 10 a 15 minutos, sosteniendo demanda corporativa, jurídica, profesional y temporaria todo el año. '
        'Modalidad de venta exclusiva en bloque bajo una única adquisición (no admite venta por unidad ni alquiler suelto).'
    )
    h_lines = wrap_text(loc_headline, CONTENT_W - 32.0, 8.3, bold=True)
    d_lines = wrap_text(loc_desc, CONTENT_W - 32.0, 8.6, bold=False)
    loc_box_h = 13.0 + len(h_lines) * 11.8 + 5.0 + len(d_lines) * 12.2 + 9.0

    c.card(MARGIN_X, y, CONTENT_W, loc_box_h, fill=C_CARD_SOFT, border=C_BORDER)
    ny = c.text_block(MARGIN_X + 14.0, y + 18.0, h_lines, size=8.3, leading=11.8, color=C_DARK, bold=True)
    c.text_block(MARGIN_X + 14.0, ny + 4.0, d_lines, size=8.6, leading=12.2, color=C_SLATE)
    y += loc_box_h

    assert y <= PAGE_H - MARGIN_BOTTOM, f'Page 1 overflow: y={y}'
    draw_footer(c, 'GMAJ Desarrollos  ·  Bv. San Juan 600, Córdoba Capital  ·  WhatsApp / Tel: +54 9 351 204-2270', 1, 3)
    return c


def build_page_2() -> PageCanvas:
    c = PageCanvas()
    c.fill_rect(0, 0, PAGE_W, PAGE_H, C_BG)

    y = draw_compact_header(
        c,
        'GMAJ DESARROLLOS  ·  BV. SAN JUAN 600, CÓRDOBA CAPITAL',
        'Estructura de ingresos y explotación del activo',
        'Pág. 2 / 3',
    )

    c.text(MARGIN_X, y, '03. ESTRUCTURA DE INGRESOS Y EXPLOTACIÓN DEL ACTIVO (CIFRAS EN ARS)', size=9.4, color=C_TERRACOTTA, bold=True)
    y += 11.0

    # Two Highlighted KPI Cards (Monthly Estimated & Annual Projected)
    gap = 12.0
    kpi_w = (CONTENT_W - gap) / 2.0
    kpi_h = 72.0

    c.card(MARGIN_X, y, kpi_w, kpi_h, fill=C_DARK, border=None, left_accent=C_GREEN, accent_w=3.5)
    c.text(MARGIN_X + 14.0, y + 18.0, 'INGRESO MENSUAL TOTAL ESTIMADO', size=7.7, color=(134, 239, 172), bold=True)
    c.text(MARGIN_X + 14.0, y + 43.0, '$3.730.000 ARS', size=18.5, color=C_WHITE, bold=True)
    c.text(MARGIN_X + 14.0, y + 59.0, '$2.330.000 contractuales + $1.400.000 est.', size=7.5, color=C_LIGHT_TXT)

    x2 = MARGIN_X + kpi_w + gap
    c.card(x2, y, kpi_w, kpi_h, fill=C_DARK, border=None, left_accent=C_TERRACOTTA, accent_w=3.5)
    c.text(x2 + 14.0, y + 18.0, 'INGRESO ANUAL PROYECTADO', size=7.7, color=C_CORAL, bold=True)
    c.text(x2 + 14.0, y + 43.0, '$44.760.000 ARS', size=18.5, color=C_WHITE, bold=True)
    c.text(x2 + 14.0, y + 59.0, 'Proyección anual sobre ingreso estimado (x 12)', size=7.4, color=C_LIGHT_TXT)

    y += kpi_h + 14.0

    # Income Composition Table
    tbl_hdr_h = 23.0
    row_h = 25.0
    sub_h = 22.0
    rows = [
        ('Planta Baja · Oficinas', 'Estudio jurídico · contrato 3 años (ajuste IPC)', 'Contractual', True, '$1.100.000'),
        ('Primer Piso · Loft 1', 'Alquiler residencial tradicional', 'Contractual', True, '$615.000'),
        ('Primer Piso · Loft 2', 'Alquiler residencial tradicional', 'Contractual', True, '$615.000'),
        ('Segundo Piso · Loft 3', 'Alquiler temporario (sujeto a ocupación y demanda)', 'Prom. est.', False, '$700.000 est.'),
        ('Segundo Piso · Loft 4', 'Alquiler temporario (sujeto a ocupación y demanda)', 'Prom. est.', False, '$700.000 est.'),
    ]
    tbl_h = tbl_hdr_h + len(rows) * row_h + 2 * sub_h + 27.0
    c.card(MARGIN_X, y, CONTENT_W, tbl_h, fill=C_CARD, border=C_BORDER)

    # Table Header
    c.fill_rect(MARGIN_X, y, CONTENT_W, tbl_hdr_h, C_DARK_ALT)
    col_x = [MARGIN_X + 11.0, MARGIN_X + 126.0, MARGIN_X + 364.0, MARGIN_X + CONTENT_W - 11.0]
    c.text(col_x[0], y + 15.0, 'UNIDAD / NIVEL', size=7.3, color=C_WHITE, bold=True)
    c.text(col_x[1], y + 15.0, 'MODALIDAD Y CONDICIÓN', size=7.3, color=C_WHITE, bold=True)
    c.text(col_x[2], y + 15.0, 'NATURALEZA', size=7.3, color=C_WHITE, bold=True)
    c.text(col_x[3], y + 15.0, 'MENSUAL (ARS)', size=7.3, color=C_WHITE, bold=True, align='right')

    ry = y + tbl_hdr_h
    for idx, (unit, cond, kind, is_contract, amount) in enumerate(rows):
        if idx % 2 == 1:
            c.fill_rect(MARGIN_X + 1.0, ry, CONTENT_W - 2.0, row_h, C_CARD_SOFT)
        c.hline(MARGIN_X, ry + row_h, CONTENT_W, C_BORDER, 0.5)
        c.text(col_x[0], ry + 16.0, unit, size=8.1, color=C_DARK, bold=True)
        c.text(col_x[1], ry + 16.0, cond, size=7.8, color=C_SLATE)
        badge_bg = C_GREEN_BG if is_contract else C_AMBER_BG
        badge_fg = C_GREEN if is_contract else C_TERRACOTTA
        c.badge(col_x[2], ry + 5.5, kind, bg=badge_bg, fg=badge_fg, size=6.9, pad_x=5.0, h=14.0)
        c.text(col_x[3], ry + 16.0, amount, size=8.2, color=C_DARK if is_contract else C_TERRACOTTA, bold=True, align='right')
        ry += row_h

    # Subtotals distinguishing contractual vs estimated
    c.fill_rect(MARGIN_X + 1.0, ry, CONTENT_W - 2.0, sub_h, C_GREEN_BG)
    c.text(col_x[0], ry + 14.5, 'Subtotal ingresos contractuales vigentes (PB + Lofts 1 y 2)  ·  62,5%', size=8.0, color=C_GREEN, bold=True)
    c.text(col_x[3], ry + 14.5, '$2.330.000', size=8.3, color=C_GREEN, bold=True, align='right')
    ry += sub_h

    c.fill_rect(MARGIN_X + 1.0, ry, CONTENT_W - 2.0, sub_h, C_AMBER_BG)
    c.text(col_x[0], ry + 14.5, 'Subtotal promedio estimado temporario (Lofts 3 y 4)  ·  37,5%', size=8.0, color=C_TERRACOTTA, bold=True)
    c.text(col_x[3], ry + 14.5, '$1.400.000 est.', size=8.3, color=C_TERRACOTTA, bold=True, align='right')
    ry += sub_h

    # Grand Total Row
    c.fill_rect(MARGIN_X, ry, CONTENT_W, 27.0, C_DARK)
    c.text(col_x[0], ry + 17.0, 'INGRESO MENSUAL TOTAL ESTIMADO (ARS)', size=8.3, color=C_WHITE, bold=True)
    c.text(MARGIN_X + 332.0, ry + 17.0, 'Anual: $44.760.000', size=8.0, color=C_CORAL, bold=True)
    c.text(col_x[3], ry + 17.0, '$3.730.000', size=9.6, color=C_WHITE, bold=True, align='right')

    y += tbl_h + 13.0

    # Distribution Chart Card
    chart_h = 132.0
    c.card(MARGIN_X, y, CONTENT_W, chart_h, fill=C_CARD, border=C_BORDER)
    c.text(MARGIN_X + 13.0, y + 19.0, 'DISTRIBUCIÓN DE FUENTES DE RENTA (SOBRE INGRESO MENSUAL ESTIMADO)', size=8.1, color=C_DARK, bold=True)

    # Stacked horizontal bar
    bar_x = MARGIN_X + 13.0
    bar_y = y + 29.0
    bar_w = CONTENT_W - 26.0
    bar_h = 18.0
    w_pb = bar_w * (1.10 / 3.73)
    w_p1 = bar_w * (1.23 / 3.73)
    w_p2 = bar_w - w_pb - w_p1

    c.fill_rect(bar_x, bar_y, w_pb - 1.5, bar_h, C_DARK)
    c.fill_rect(bar_x + w_pb, bar_y, w_p1 - 1.5, bar_h, C_GREEN)
    c.fill_rect(bar_x + w_pb + w_p1, bar_y, w_p2, bar_h, C_TERRACOTTA)

    c.text(bar_x + w_pb / 2.0, bar_y + 12.2, 'PB · 29,5%', size=7.3, color=C_WHITE, bold=True, align='center')
    c.text(bar_x + w_pb + w_p1 / 2.0, bar_y + 12.2, 'Piso 1 · 33,0%', size=7.3, color=C_WHITE, bold=True, align='center')
    c.text(bar_x + w_pb + w_p1 + w_p2 / 2.0, bar_y + 12.2, 'Piso 2 · 37,5%', size=7.3, color=C_WHITE, bold=True, align='center')

    # Individual comparative breakdown bars (clean non-overlapping columns)
    sources = [
        ('PB · Comercial (contrato 3 años / IPC)', 1.10 / 3.73, '$1.100.000 ARS (29,5%) · Contractual', C_DARK),
        ('Piso 1 · Residencial (Lofts 1 y 2)', 1.23 / 3.73, '$1.230.000 ARS (33,0%) · Contractual', C_GREEN),
        ('Piso 2 · Temporario (Lofts 3 y 4)', 1.40 / 3.73, '$1.400.000 ARS est. (37,5%) · Est.', C_TERRACOTTA),
    ]
    sy = y + 63.0
    track_x = MARGIN_X + 216.0
    track_w = 102.0
    for label, frac, val_str, col in sources:
        c.fill_rect(MARGIN_X + 13.0, sy - 6.5, 7.5, 7.5, col)
        c.text(MARGIN_X + 25.0, sy, label, size=7.5, color=C_SLATE, bold=True)
        c.fill_rect(track_x, sy - 6.5, track_w, 7.5, (234, 232, 226))
        c.fill_rect(track_x, sy - 6.5, track_w * frac, 7.5, col)
        c.text(MARGIN_X + CONTENT_W - 13.0, sy, val_str, size=7.5, color=col, bold=True, align='right')
        sy += 21.0

    y += chart_h + 13.0

    # Commercial Rationale (3 Pillars)
    c.text(MARGIN_X, y, 'FUNDAMENTACIÓN COMERCIAL DEL MODELO HÍBRIDO', size=8.6, color=C_TERRACOTTA, bold=True)
    y += 10.0

    pillars = [
        (
            '1. Estabilidad comercial',
            'Contrato vigente por 3 años en Planta Baja con estudio jurídico y ajuste por índice IPC ($1.100.000 ARS/mes).',
        ),
        (
            '2. Base residencial',
            'Dos lofts en Primer Piso bajo alquiler residencial tradicional que aportan flujo previsible ($1.230.000 ARS/mes).',
        ),
        (
            '3. Potencial temporario',
            'Dos lofts en Segundo Piso orientados a renta temporaria ($700.000 ARS est./u), sujetos a ocupación y demanda.',
        ),
    ]
    p_gap = 10.0
    p_w = (CONTENT_W - 2 * p_gap) / 3.0
    p_lines_all = [wrap_text(d, p_w - 20.0, 7.7) for _, d in pillars]
    max_p_lines = max(len(ls) for ls in p_lines_all)
    p_h = 28.0 + max_p_lines * 10.8 + 9.0

    for i, (ptitle, _) in enumerate(pillars):
        px = MARGIN_X + i * (p_w + p_gap)
        c.card(px, y, p_w, p_h, fill=C_CARD_SOFT, border=C_BORDER, left_accent=C_TERRACOTTA if i == 2 else C_DARK, accent_w=2.5)
        c.text(px + 10.0, y + 18.0, ptitle, size=8.2, color=C_DARK, bold=True)
        c.text_block(px + 10.0, y + 32.0, p_lines_all[i], size=7.7, leading=10.8, color=C_SLATE)

    y += p_h + 11.0

    # Financial Precision Callout
    note_title = 'PRECISIÓN FINANCIERA Y ALCANCE DE LAS CIFRAS'
    note_body = (
        'Las cifras expresadas en pesos argentinos (ARS) corresponden a ingresos brutos informados y promedios estimados de '
        'explotación; no constituyen rentabilidad neta ni contemplan gastos operativos, mantenimiento o vacancia. '
        'Los ingresos de los Lofts 3 y 4 en alquiler temporario son estimaciones sujetas a ocupación y demanda y no están garantizados. '
        'Valor de adquisición del edificio completo en bloque: USD 307.000.'
    )
    n_lines = wrap_text(note_body, CONTENT_W - 28.0, 7.6)
    note_h = 23.0 + len(n_lines) * 10.5 + 8.0
    c.card(MARGIN_X, y, CONTENT_W, note_h, fill=C_CARD_SOFT, border=C_BORDER, left_accent=C_DARK, accent_w=3.0)
    c.text(MARGIN_X + 13.0, y + 16.0, note_title, size=7.6, color=C_DARK, bold=True)
    c.text_block(MARGIN_X + 13.0, y + 28.0, n_lines, size=7.6, leading=10.5, color=C_MUTED)
    y += note_h

    assert y <= PAGE_H - MARGIN_BOTTOM, f'Page 2 overflow: y={y}'
    draw_footer(c, 'GMAJ Desarrollos  ·  Estructura de ingresos en pesos argentinos (ARS)', 2, 3)
    return c


def build_page_3() -> PageCanvas:
    c = PageCanvas()
    c.fill_rect(0, 0, PAGE_W, PAGE_H, C_BG)

    y = draw_compact_header(
        c,
        'GMAJ DESARROLLOS  ·  BV. SAN JUAN 600, CÓRDOBA CAPITAL',
        'Potencial de renta temporaria y referencias de mercado',
        'Pág. 3 / 3',
    )

    c.text(MARGIN_X, y, '04. REFERENCIA DE MERCADO Y ESCENARIO TEMPORARIO (2 LOFTS · CIFRAS EN USD)', size=9.4, color=C_TERRACOTTA, bold=True)
    y += 12.0

    # TuLugar Market Benchmark Header + 4 Metric Cards
    c.text(MARGIN_X, y + 2.0, 'Relevamiento externo TuLugar — Alquileres temporarios en Barrio Centro, Córdoba Capital', size=8.3, color=C_DARK, bold=True)
    y += 10.0

    bench_cards = [
        ('TARIFA MEDIANA', 'USD 53', 'por noche'),
        ('OCUPACIÓN EST.', '61%', 'promedio plaza'),
        ('FACTURACIÓN BRUTA', 'USD 1.021', 'mensual est. / u.'),
        ('MUESTRA', '185', 'propiedades'),
    ]
    b_gap = 9.0
    b_w = (CONTENT_W - 3 * b_gap) / 4.0
    b_h = 54.0
    for i, (k, v, sub) in enumerate(bench_cards):
        bx = MARGIN_X + i * (b_w + b_gap)
        c.card(bx, y, b_w, b_h, fill=C_CARD, border=C_BORDER, left_accent=C_TERRACOTTA if i == 2 else C_DARK, accent_w=2.5)
        c.text(bx + 10.0, y + 15.0, k, size=6.9, color=C_MUTED, bold=True)
        c.text(bx + 10.0, y + 34.0, v, size=14.0, color=C_DARK, bold=True)
        c.text(bx + 10.0, y + 47.0, sub, size=7.3, color=C_MUTED)
    y += b_h + 7.0
    c.text(MARGIN_X, y + 6.0, 'Fuente: TuLugar (https://tulugar.com/es/airbnb/argentina/cordoba). Indicadores externos de mercado, no resultados del edificio.', size=7.2, color=C_MUTED)
    y += 17.0

    # Two-column section: Left = Unit Economics (1 Loft), Right = 2-Unit Projection
    col_gap = 12.0
    left_w = 304.0
    right_w = CONTENT_W - left_w - col_gap
    box_h = 228.0

    # Left Card: Unit Economics
    c.card(MARGIN_X, y, left_w, box_h, fill=C_CARD, border=C_BORDER)
    c.fill_rect(MARGIN_X, y, left_w, 23.0, C_DARK_ALT)
    c.text(MARGIN_X + 12.0, y + 15.0, 'ESCENARIO ECONÓMICO POR UNIDAD (1 LOFT · USD)', size=7.5, color=C_WHITE, bold=True)

    econ_rows = [
        ('Facturación bruta mensual de referencia', 'USD 850', True, C_DARK),
        ('(-) Comisión de plataforma', '-USD 35', False, C_SLATE),
        ('(-) Expensas', '-USD 90', False, C_SLATE),
        ('(-) Servicios', '-USD 75', False, C_SLATE),
        ('(-) Impuestos', '-USD 30', False, C_SLATE),
        ('(-) Limpieza, lavandería e insumos', '-USD 80', False, C_SLATE),
    ]
    ey = y + 25.0
    for idx, (label, val, is_bold, col) in enumerate(econ_rows):
        if idx == 0:
            c.fill_rect(MARGIN_X + 1.0, ey, left_w - 2.0, 20.5, C_CARD_SOFT)
        c.hline(MARGIN_X + 10.0, ey + 20.5, left_w - 20.0, C_BORDER, 0.45)
        c.text(MARGIN_X + 12.0, ey + 13.5, label, size=7.8, color=col, bold=is_bold)
        c.text(MARGIN_X + left_w - 11.0, ey + 13.5, val, size=8.0, color=col, bold=True, align='right')
        ey += 20.5

    # Net Result Row
    c.fill_rect(MARGIN_X + 1.0, ey + 2.0, left_w - 2.0, 24.0, C_GREEN_BG)
    c.text(MARGIN_X + 12.0, ey + 17.5, 'Resultado neto estimado mensual', size=8.2, color=C_GREEN, bold=True)
    c.text(MARGIN_X + left_w - 11.0, ey + 17.5, 'USD 540 / mes', size=9.0, color=C_GREEN, bold=True, align='right')
    ey += 31.0

    # Proportion bar (540 net vs 310 expenses over 850)
    pbar_x = MARGIN_X + 12.0
    pbar_w = left_w - 24.0
    net_w = pbar_w * (540.0 / 850.0)
    c.fill_rect(pbar_x, ey, net_w - 1.0, 12.0, C_GREEN)
    c.fill_rect(pbar_x + net_w, ey, pbar_w - net_w, 12.0, (206, 202, 194))
    c.text(pbar_x + net_w / 2.0, ey + 8.8, 'Neto 63,5% (USD 540)', size=6.6, color=C_WHITE, bold=True, align='center')
    c.text(pbar_x + net_w + (pbar_w - net_w) / 2.0, ey + 8.8, 'Gastos 36,5%', size=6.6, color=C_DARK, bold=True, align='center')
    ey += 22.0

    c.text(MARGIN_X + 12.0, ey + 3.0, 'Rango neto orientativo por unidad: USD 420 a USD 580 / mes', size=7.7, color=C_TERRACOTTA, bold=True)

    # Right Card: 2-Unit Projection
    rx = MARGIN_X + left_w + col_gap
    c.card(rx, y, right_w, box_h, fill=C_DARK, border=None, left_accent=C_TERRACOTTA, accent_w=3.5)
    c.text(rx + 13.0, y + 21.0, 'PROYECCIÓN PARA LAS 2 UNIDADES', size=7.8, color=C_CORAL, bold=True)
    c.text(rx + 13.0, y + 34.0, 'Loft 3 y Loft 4 (Segundo Piso)', size=8.0, color=C_LIGHT_TXT)

    c.text(rx + 13.0, y + 58.0, 'ESCENARIO CENTRAL MENSUAL', size=7.0, color=(166, 172, 184), bold=True)
    c.text(rx + 13.0, y + 79.0, 'USD 1.080 / mes', size=16.5, color=C_WHITE, bold=True)

    c.hline(rx + 13.0, y + 90.0, right_w - 26.0, (52, 58, 68), 0.7)

    c.text(rx + 13.0, y + 106.0, 'RANGO NETO MENSUAL CONJUNTO', size=7.0, color=(166, 172, 184), bold=True)
    c.text(rx + 13.0, y + 123.0, 'USD 840 a USD 1.160', size=11.5, color=(134, 239, 172), bold=True)

    # Range bar cleanly scaled [700..1260] with central callout ABOVE bar so labels never collide
    rb_x = rx + 13.0
    rb_w = right_w - 26.0
    rb_y = y + 143.0
    min_s, max_s = 700.0, 1260.0
    span_start = rb_w * ((840.0 - min_s) / (max_s - min_s))
    span_end = rb_w * ((1160.0 - min_s) / (max_s - min_s))
    central_x = rb_w * ((1080.0 - min_s) / (max_s - min_s))
    c.text(rb_x + central_x, rb_y - 4.0, 'Central: USD 1.080', size=6.7, color=C_CORAL, bold=True, align='center')
    c.fill_rect(rb_x, rb_y, rb_w, 8.0, (46, 52, 62))
    c.fill_rect(rb_x + span_start, rb_y, span_end - span_start, 8.0, C_GREEN)
    c.fill_rect(rb_x + central_x - 1.5, rb_y - 2.0, 3.0, 12.0, C_CORAL)
    c.text(rb_x + span_start, rb_y + 17.5, 'USD 840', size=6.8, color=C_LIGHT_TXT)
    c.text(rb_x + span_end, rb_y + 17.5, 'USD 1.160', size=6.8, color=C_LIGHT_TXT, align='right')

    c.hline(rx + 13.0, y + 170.0, right_w - 26.0, (52, 58, 68), 0.7)
    c.text(rx + 13.0, y + 188.0, 'RESULTADO NETO ANUAL CENTRAL', size=7.0, color=(166, 172, 184), bold=True)
    c.text(rx + 13.0, y + 209.0, 'USD 12.960 / año', size=14.5, color=C_CORAL, bold=True)

    y += box_h + 13.0

    # Visual Comparison of 3 Modalities (Strict Currency Separation)
    c.text(MARGIN_X, y, 'COMPARATIVA DE MODALIDADES (MONEDAS ESTRICTAMENTE SEPARADAS)', size=8.5, color=C_TERRACOTTA, bold=True)
    y += 9.0

    comp_cards = [
        (
            '1. RENTA COMERCIAL VIGENTE',
            '$1.100.000 ARS / mes',
            'Planta Baja · Estudio jurídico. Contrato vigente por 3 años con ajuste por IPC. Ingreso contractual vigente.',
            C_DARK,
            C_DARK,
        ),
        (
            '2. RENTA RESIDENCIAL',
            '$1.230.000 ARS / mes',
            'Primer Piso · Lofts 1 y 2 ($615.000 ARS c/u). Alquiler residencial tradicional. Ingresos contractuales vigentes.',
            C_GREEN,
            C_GREEN,
        ),
        (
            '3. POTENCIAL TEMPORARIO',
            'USD 840 - 1.160 / mes',
            'Segundo Piso (2 lofts) · Neto est. (central USD 1.080/mes; prom. equiv. $700.000 ARS/u). Proyección.',
            C_TERRACOTTA,
            C_TERRACOTTA,
        ),
    ]
    c_gap = 9.0
    c_w = (CONTENT_W - 2 * c_gap) / 3.0
    c_lines = [wrap_text(d, c_w - 20.0, 7.5) for _, _, d, _, _ in comp_cards]
    c_h = 43.0 + max(len(ls) for ls in c_lines) * 10.4 + 9.0

    for i, (k, val, _, acc, vcol) in enumerate(comp_cards):
        cx = MARGIN_X + i * (c_w + c_gap)
        c.card(cx, y, c_w, c_h, fill=C_CARD, border=C_BORDER, left_accent=acc, accent_w=2.8)
        c.text(cx + 10.0, y + 15.5, k, size=6.9, color=C_MUTED, bold=True)
        c.text(cx + 10.0, y + 32.0, val, size=9.8, color=vcol, bold=True)
        c.text_block(cx + 10.0, y + 45.0, c_lines[i], size=7.5, leading=10.4, color=C_SLATE)

    y += c_h + 7.0
    note_sep_lines = wrap_text(
        'Nota: Los importes en pesos argentinos (ARS) y en dólares estadounidenses (USD) se muestran por separado; no se suman sin definir tipo de cambio y fecha de conversión.',
        CONTENT_W,
        7.3,
        bold=True,
    )
    y = c.text_block(MARGIN_X, y + 6.0, note_sep_lines, size=7.3, leading=10.0, color=C_MUTED, bold=True) + 4.0

    # Mandatory Disclaimers Box
    disc_items = [
        '• Los indicadores de TuLugar representan referencias de mercado y no resultados históricos comprobados de los lofts del edificio.',
        '• Se distingue expresamente entre: ingresos contractuales vigentes (PB y Piso 1), facturación temporaria estimada (USD 850 brutos / equiv. $700.000 ARS prom. est. por unidad) y ganancia neta proyectada bajo los supuestos del modelo (USD 540/u; USD 1.080 conjunto).',
        '• Ni el resultado neto proyectado ni los ingresos del alquiler temporario se presentan como garantizados.',
    ]
    disc_wrapped = [wrap_text(item, CONTENT_W - 28.0, 7.4) for item in disc_items]
    total_d_lines = sum(len(ls) for ls in disc_wrapped)
    disc_h = 21.0 + total_d_lines * 10.0 + len(disc_wrapped) * 2.2 + 6.0
    c.card(MARGIN_X, y, CONTENT_W, disc_h, fill=C_CARD_SOFT, border=C_BORDER, left_accent=C_TERRACOTTA, accent_w=3.0)
    c.text(MARGIN_X + 12.0, y + 14.5, 'ADVERTENCIAS METODOLÓGICAS', size=7.5, color=C_TERRACOTTA, bold=True)
    dy = y + 26.0
    for ls in disc_wrapped:
        dy = c.text_block(MARGIN_X + 12.0, dy, ls, size=7.4, leading=10.0, color=C_SLATE)
        dy += 2.2
    y += disc_h + 10.0

    # Bottom Contact Bar
    cta_h = 52.0
    c.card(MARGIN_X, y, CONTENT_W, cta_h, fill=C_DARK, border=None)
    c.text(MARGIN_X + 15.0, y + 16.0, 'PRÓXIMO PASO: COORDINAR VISITA PRIVADA AL INMUEBLE', size=7.8, color=C_CORAL, bold=True)
    c.text(MARGIN_X + 15.0, y + 32.0, 'GMAJ Desarrollos  ·  Bv. San Juan 600, Córdoba Capital  ·  WhatsApp / Tel: +54 9 351 204-2270', size=8.6, color=C_WHITE, bold=True)
    c.text(MARGIN_X + 15.0, y + 45.0, 'Solicitá recorrida presencial con tu asesor técnico o escribanía para verificar estado general y documentación.', size=7.4, color=C_LIGHT_TXT)
    y += cta_h

    assert y <= PAGE_H - MARGIN_BOTTOM, f'Page 3 overflow: y={y}'
    draw_footer(c, 'GMAJ Desarrollos  ·  Potencial temporario en USD y advertencias metodológicas', 3, 3)
    return c


def write_pdf(pages: list[PageCanvas], out_path: Path) -> None:
    objects: list[bytes] = []

    def add_obj(body: bytes) -> int:
        objects.append(body)
        return len(objects)

    # 1: Catalog, 2: Pages placeholder, 3: F1 Helvetica, 4: F2 Helvetica-Bold
    add_obj(b'<< /Type /Catalog /Pages 2 0 R >>')
    add_obj(b'')  # placeholder for /Pages
    add_obj(b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
    add_obj(b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')

    page_ids: list[int] = []
    for page in pages:
        raw_stream = page.stream_bytes()
        compressed = zlib.compress(raw_stream)
        content_obj = (
            f'<< /Length {len(compressed)} /Filter /FlateDecode >>\nstream\n'.encode('ascii')
            + compressed
            + b'\nendstream'
        )
        content_id = add_obj(content_obj)
        page_obj = (
            f'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {int(PAGE_W)} {int(PAGE_H)}] '
            f'/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> '
            f'/Contents {content_id} 0 R >>'
        ).encode('ascii')
        page_ids.append(add_obj(page_obj))

    kids = ' '.join(f'{pid} 0 R' for pid in page_ids)
    objects[1] = f'<< /Type /Pages /Kids [{kids}] /Count {len(page_ids)} >>'.encode('ascii')

    # Info dictionary
    info_id = add_obj(
        b'<< /Title (Dossier de Inversion - Edificio Bv. San Juan 600 - GMAJ Desarrollos) '
        b'/Author (GMAJ Desarrollos) '
        b'/Subject (Edificio en Bloque en Venta - Cordoba Capital) >>'
    )

    out = bytearray(b'%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')
    offsets: list[int] = [0]
    for idx, obj_body in enumerate(objects, start=1):
        offsets.append(len(out))
        out.extend(f'{idx} 0 obj\n'.encode('ascii'))
        out.extend(obj_body)
        out.extend(b'\nendobj\n')

    xref_pos = len(out)
    out.extend(f'xref\n0 {len(objects) + 1}\n'.encode('ascii'))
    out.extend(b'0000000000 65535 f \n')
    for off in offsets[1:]:
        out.extend(f'{off:010d} 00000 n \n'.encode('ascii'))

    out.extend(
        (
            f'trailer\n<< /Size {len(objects) + 1} /Root 1 0 R /Info {info_id} 0 R >>\n'
            f'startxref\n{xref_pos}\n%%EOF\n'
        ).encode('ascii')
    )

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_bytes(bytes(out))


def main() -> None:
    pages = [build_page_1(), build_page_2(), build_page_3()]
    out_path = Path(__file__).resolve().parent.parent / 'public' / 'dossier-edificio-bv-san-juan-600.pdf'
    write_pdf(pages, out_path)
    print(f'Generated {out_path} ({out_path.stat().st_size} bytes, {len(pages)} pages)')


if __name__ == '__main__':
    main()
