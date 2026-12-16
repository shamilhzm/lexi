import json, os, sys, math
OUT = sys.argv[1]; DATA = sys.argv[2]
INK = '#2b3ea6'

def write(name, body):
    open(os.path.join(OUT, name), 'w').write(body)

# ---------- A: the shipped pictograms, exactly as production holds them ----------
p = {**json.load(open(f'{DATA}/picto-A1.json')), **json.load(open(f'{DATA}/picto-A2.json'))}
for key, name in [('voc:A1:die Tasse','a-tasse'), ('voc:A1:das Fahrrad','a-fahrrad'), ('voc:A1:laufen','a-laufen')]:
    inner = p[key].replace('currentColor', '#16181f')
    write(name + '.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="240" height="240" fill="none" stroke="#16181f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>')

# ---------- B: Heftskizze — fountain pen in Königsblau, coloured-pencil fills ----------
B_DEFS = '''<defs>
<filter id="ink" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="2" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="pencil" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.2 0 0 0 1.75" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="p"/><feDisplacementMap in="p" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>'''

def B(name, *layers, paper='#ffffff'):
    parts = []
    for kind, body in layers:
        body = body.replace('PAPER', paper)
        if kind == 'fill':
            parts.append(f'<g filter="url(#pencil)" transform="translate(2 2)">{body}</g>')
        else:
            parts.append(f'<g filter="url(#ink)" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">{body}</g>')
    write(name + '.svg', f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="480" height="400">{B_DEFS}' + ''.join(parts) + '</svg>')

CAMEL, CORAL, SKY, GRAPH, BROWN, SKIN = '#dba45e', '#ef8a6a', '#94c3e6', '#b3b7be', '#8a5a3b', '#f0c4a2'


def drop(x, y, s=1.0, fill='none'):
    return f'<path fill="{fill}" d="M{x} {y} C{x+4*s:.1f} {y+6*s:.1f} {x+5*s:.1f} {y+10*s:.1f} {x} {y+12*s:.1f} C{x-5*s:.1f} {y+10*s:.1f} {x-4*s:.1f} {y+6*s:.1f} {x} {y} Z"/>'

def spokes(cx, cy, r=29):
    s = ''
    for a in range(0, 180, 30):
        t = math.radians(a + 15)
        s += f'<path stroke-width="1.3" d="M{cx - r*math.cos(t):.1f} {cy - r*math.sin(t):.1f} L{cx + r*math.cos(t):.1f} {cy + r*math.sin(t):.1f}"/>'
    return s

MANTEL_BODY = 'M80 62 C74 90 71 120 70 150 L84 152 C85 128 87 108 90 88 C87 120 84 150 82 182 C104 185 136 185 158 182 C156 150 153 120 150 88 C153 108 155 128 156 152 L170 150 C169 120 166 90 160 62 C148 57 138 55 132 54 C126 50 114 50 108 54 C102 55 92 57 80 62 Z'
SHOE_UP = 'M42 146 V120 C42 112 50 112 56 117 C62 121 68 121 72 115 L78 106 C81 102 87 103 88 108 L90 113 C102 119 114 125 126 129 C136 132 142 138 140 146 Z'
SHOE_SOLE = 'M38 146 H142 C147 146 148 157 142 158 H40 C34 158 33 147 38 146 Z'
SHOE_DET = '<path d="M93 110 L98 118 M101 114 L105 122 M109 118 L113 126"/><path d="M121 128 C117 134 117 140 120 146"/><path d="M46 118 C52 116 58 120 64 121"/>'

def draw_B(paper, sfx):
    B('b-mantel' + sfx,
      ('fill', f'<path fill="{CAMEL}" d="{MANTEL_BODY}"/>'),
      ('ink', '<path d="M120 38 V28 C120 18 132 18 132 26"/><path d="M120 38 L100 52 M120 38 L140 52"/>'
              f'<path d="{MANTEL_BODY}"/>'
              '<path d="M108 54 L98 70 L112 96 L120 106 M132 54 L142 70 L128 96 L120 106"/><path d="M120 106 V183"/>'
              '<path d="M88 124 C104 128 136 128 152 124 M88 132 C104 136 136 136 152 132"/>'
              + ''.join(f'<circle cx="{x}" cy="{y}" r="2.6"/>' for x in (112,128) for y in (116,146,164)) +
              '<path d="M92 156 L106 158 M134 158 L148 156"/>'),
      paper=paper)
    B('b-tasse' + sfx,
      ('fill', f'<ellipse cx="114" cy="157" rx="60" ry="10" fill="{SKY}"/>'),
      ('ink', '<path d="M54 156 C54 151 68 148 88 147 M140 147 C160 148 174 151 174 156 M54 156 C57 167 171 167 174 156"/>'),
      ('fill', f'<path fill="{CORAL}" d="M77 100 C90 106 138 106 151 100 L149 114 C136 120 92 120 79 114 Z"/><ellipse cx="114" cy="86" rx="32" ry="6" fill="{BROWN}"/>'),
      ('ink', '<ellipse cx="114" cy="84" rx="38" ry="9"/><path d="M76 84 C76 126 88 150 114 150 C140 150 152 126 152 84"/>'
              '<path d="M151 96 C178 94 178 132 144 130 M150 105 C166 104 166 122 146 121"/>'
              '<path d="M102 70 C94 60 110 54 102 42 M116 66 C108 54 124 48 116 34 M130 70 C122 60 138 54 130 44"/>'),
      paper=paper)
    B('b-fahrrad' + sfx,
      ('fill', f'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="64" cy="132" r="33" stroke="{GRAPH}" stroke-width="6"/><circle cx="176" cy="132" r="33" stroke="{GRAPH}" stroke-width="6"/>'
               f'<path stroke="{CORAL}" stroke-width="7" d="M64 132 L104 86 L160 88 L157 100 L116 134 Z M116 134 L102 80 M157 100 L176 132"/></g>'
               f'<path fill="{BROWN}" d="M86 68 C92 63 110 63 114 68 C110 72 92 72 86 68 Z"/>'),
      ('ink', '<circle cx="64" cy="132" r="36"/><circle cx="176" cy="132" r="36"/><circle cx="64" cy="132" r="30"/><circle cx="176" cy="132" r="30"/>'
              + spokes(64,132) + spokes(176,132) +
              '<circle cx="64" cy="132" r="3"/><circle cx="176" cy="132" r="3"/>'
              '<path d="M64 132 L104 86 M64 132 L116 134 M116 134 L102 80 M104 88 L160 88 M157 100 L116 134 M160 84 L157 100 M157 100 L176 132"/>'
              '<path d="M102 80 L100 70 M86 68 C92 63 110 63 114 68 C110 72 92 72 86 68 Z"/><path d="M160 84 L158 70 M146 72 C154 66 168 66 174 74"/>'
              '<circle cx="116" cy="134" r="9"/><path d="M116 134 L124 147 M118 148 L130 146"/><path stroke-width="1.4" d="M64 128 L116 125 M64 136 L116 143"/>'),
      paper=paper)
    B('b-laufen' + sfx,
      ('fill', f'<path fill="{CORAL}" d="M134 58 C142 54 152 56 158 60 L150 100 C142 104 130 102 124 98 Z"/><path fill="{SKY}" d="M124 96 L150 100 L154 114 L138 120 L132 110 L120 116 L116 104 Z"/><circle cx="152" cy="40" r="11" fill="{SKIN}"/>'),
      ('ink', '<circle cx="152" cy="40" r="11"/><path d="M141 38 C141 27 159 24 163 36 C158 32 148 32 141 38"/><path d="M148 51 L146 57"/>'
              '<path d="M134 58 C142 54 152 56 158 60 L150 100 C142 104 130 102 124 98 Z"/><path d="M124 96 L150 100 L154 114 L138 120 L132 110 L120 116 L116 104 Z"/>'
              '<path stroke-width="5" d="M140 62 L124 80 L114 68 M155 64 L168 82 L182 72"/>'
              '<path stroke-width="5.5" d="M128 110 L106 126 L88 113 M146 114 L166 125 L160 150"/>'
              '<path d="M89 109 L73 105 C67 105 67 114 72 114 L87 118 Z M158 150 L176 152 C181 153 181 160 176 160 L156 160 Z"/>'
              '<path stroke-width="2.2" d="M58 66 H88 M46 84 H82 M56 102 H80"/><path stroke-width="1.6" d="M40 176 C90 173 150 178 204 174"/>'),
      paper=paper)
    B('b-nass' + sfx,
      ('fill', f'<ellipse cx="120" cy="171" rx="86" ry="11" fill="{SKY}"/>'),
      ('ink', '<path d="M32 171 C34 158 206 158 208 171 C206 184 34 184 32 171"/>'),
      ('fill', f'<g transform="translate(62 -10)"><path fill="{CORAL}" d="{SHOE_UP}"/></g>'),
      ('ink', f'<g transform="translate(62 -10)"><path d="{SHOE_UP}"/><path d="{SHOE_SOLE}" fill="PAPER"/>{SHOE_DET}</g>'
              f'<path d="{SHOE_UP}" fill="PAPER"/><path d="{SHOE_SOLE}" fill="PAPER"/>'),
      ('fill', f'<path fill="{CORAL}" d="{SHOE_UP}"/>'),
      ('ink', f'<path d="{SHOE_UP}"/><path d="{SHOE_SOLE}"/>{SHOE_DET}'
              '<path stroke-width="1.6" d="M150 168 C156 165 168 165 174 168 M60 174 C70 177 86 177 94 174"/>'
              + drop(150,112,0.8) + drop(196,138,0.9) + drop(30,116,0.9) + drop(98,84,0.7) +
              '<path stroke-width="1.8" d="M64 158 V164 M126 158 V163"/>'),
      ('fill', f'<g fill="{SKY}">' + drop(150,112,0.8) + drop(196,138,0.9) + drop(30,116,0.9) + drop(98,84,0.7) + '</g>'),
      paper=paper)
    B('b-bewerbung' + sfx,
      ('fill', f'<path fill="{SKY}" d="M56 50 L176 40 L186 168 L66 178 Z"/>'),
      ('ink', '<path d="M56 50 L176 40 L186 168 L66 178 Z"/><path d="M150 41 L152 32 L174 30 L176 40"/>'
              '<path d="M80 38 L168 44 L162 170 L74 164 Z" fill="PAPER"/><path d="M68 34 L160 30 L166 162 L74 166 Z" fill="PAPER"/>'),
      ('fill', f'<path fill="{GRAPH}" d="M130 46 L152 45 L153 72 L131 73 Z"/>'),
      ('ink', '<path d="M130 46 L152 45 L153 72 L131 73 Z"/><circle cx="141" cy="54" r="5"/><path d="M133 72 C134 64 148 63 151 71"/>'
              '<path stroke-width="4" d="M80 46 L118 44"/>'
              + ''.join(f'<path stroke-width="1.6" d="M80 {y} C86 {y-2} 92 {y+2} 98 {y} C104 {y-2} 108 {y+2} {w} {y}"/>' for y, w in [(58,114),(66,108),(98,150),(106,140),(114,148),(124,128),(146,146),(154,136)]) +
              '<path stroke-width="1.8" d="M80 82 L156 79 M82 136 L158 133"/>'
              '<path d="M84 26 V48 C84 54 94 54 94 48 V30 C94 26 88 26 88 30 V46"/>'),
      ('fill', f'<path fill="{CORAL}" d="M146 182 L194 132 L202 140 L154 190 Z"/>'),
      ('ink', '<path d="M146 182 L194 132 L202 140 L154 190 Z"/><path d="M194 132 L210 118 L202 140"/><path stroke-width="1.6" d="M184 150 L172 162"/>'),
      paper=paper)

draw_B('#ffffff', '')
draw_B('#f4f1e8', '-p')

# ---------- A: the three this mockup had to draw, to the PICTOGRAMS grammar ----------
def A(name, inner):
    write(name + '.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="240" height="240" fill="none" stroke="#16181f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>')

A('a-mantel', '<path d="M18 8L12 11L8 30H13L15 18L13 42H35L33 18L35 30H40L36 11L30 8"/><path d="M18 8A8 4 0 0 1 30 8"/><path d="M18 8L24 20L30 8"/><path d="M24 20V42"/>'
              '<circle cx="24" cy="27" r="2" fill="#16181f"/><circle cx="24" cy="35" r="2" fill="#16181f"/>')
A('a-nass', '<path d="M6 42V32H16L20 36H32A6 6 0 0 1 38 42Z"/><path d="M12 10L14 14"/><path d="M22 6L24 10"/><path d="M32 12L34 16"/><path d="M18 20L20 24"/><path d="M28 22L30 26"/><path d="M38 24L40 28"/>')
A('a-bewerbung', '<path d="M10 6H30L38 14V42H10Z"/><path d="M30 6V14H38"/><path d="M24 18H34V30H24Z"/><circle cx="29" cy="22" r="2" fill="#16181f"/><path d="M26 30A3 3 0 0 1 32 30"/>'
                 '<path d="M14 12H24"/><path d="M14 20H20"/><path d="M14 25H20"/><path d="M14 35H34"/><path d="M14 39H28"/>')

# ---------- C: Illustration — flat editorial, figures, shadow and grain ----------
C_DEFS = '''<defs><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.7 -0.22" result="d"/><feComposite in="d" in2="SourceGraphic" operator="in" result="dm"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="dm"/></feMerge></filter></defs>'''

def C(name, disc, art):
    write(name + '.svg', f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="480" height="400">{C_DEFS}'
          f'<g filter="url(#grain)">{disc}{art}</g></svg>')

NAVY, INKD, CAM, CAMD, CAMM, SKINC, SKIND, HAIR, KB = '#1f2a5c', '#16181f', '#c98b4e', '#a86f37', '#b97c42', '#c68a68', '#a96f50', '#2a211c', '#2b3ea6'
SHADOW = 'fill="#16181f" fill-opacity="0.13"'

C('c-mantel', '<circle cx="120" cy="94" r="80" fill="#f1dfbf"/>',
  f'<path {SHADOW} d="M100 184 L140 184 L204 197 L150 199 Z"/>'
  f'<path fill="{NAVY}" d="M106 146 L118 146 L117 178 L107 178 Z M123 146 L135 146 L137 176 L126 177 Z"/>'
  f'<path fill="{INKD}" d="M104 177 H119 C120 182 117 185 112 185 H104 Z M125 175 H138 C141 180 137 183 132 183 H125 Z"/>'
  f'<path fill="{CAM}" d="M96 56 C100 50 110 48 120 48 C130 48 140 50 144 56 L150 92 L154 150 C140 156 100 156 86 150 L90 92 Z"/>'
  f'<path fill="{CAMD}" d="M128 49 C136 50 141 52 144 56 L150 92 L154 150 C148 152 142 153 136 154 L133 96 Z"/>'
  f'<path fill="none" stroke="{CAMD}" stroke-width="1.6" stroke-linecap="round" d="M120 108 V152 M120 138 L125 152"/>'
  f'<path fill="{CAMD}" d="M89 100 C100 104 140 104 151 100 L151 107 C140 111 100 111 89 107 Z"/>'
  f'<path fill="{CAMM}" d="M98 58 C90 62 86 86 85 108 L84 124 C88 126 92 126 95 124 L97 100 Z"/>'
  f'<path fill="{CAMD}" d="M142 58 C150 62 154 86 155 108 L156 124 C152 126 148 126 145 124 L143 100 Z"/>'
  f'<ellipse cx="89.5" cy="127" rx="4" ry="4.5" fill="{SKINC}"/><ellipse cx="150.5" cy="127" rx="4" ry="4.5" fill="{SKIND}"/>'
  f'<rect x="113" y="36" width="14" height="12" fill="{SKIND}"/>'
  f'<path fill="{KB}" d="M105 46 C112 40 128 40 135 46 L135 53 C127 49 113 49 105 53 Z M109 50 L104 78 L113 79 L117 52 Z"/>'
  f'<ellipse cx="108.6" cy="31" rx="2.2" ry="3.6" fill="{SKINC}"/><ellipse cx="131.4" cy="31" rx="2.2" ry="3.6" fill="{SKIND}"/>'
  f'<ellipse cx="120" cy="29" rx="11.5" ry="12.5" fill="{HAIR}"/>')

C('c-tasse', '<circle cx="120" cy="96" r="78" fill="#fbe0d2"/>',
  f'<ellipse cx="128" cy="163" rx="70" ry="9" {SHADOW}/>'
  '<ellipse cx="120" cy="152" rx="66" ry="14" fill="#ffffff"/><path fill="#d9dde3" d="M54 152 C58 166 182 166 186 152 C182 160 58 160 54 152 Z"/><ellipse cx="120" cy="149" rx="40" ry="8" fill="#eef1f5"/>'
  '<path fill="#ffffff" d="M158 92 C188 89 188 134 150 131 L152 122 C175 122 175 100 156 101 Z"/><path fill="#dfe3e9" d="M168 98 C178 108 176 124 152 126 L152 122 C170 121 174 106 168 98 Z"/>'
  '<path fill="#ffffff" d="M80 82 L160 82 C160 124 146 150 120 150 C94 150 80 124 80 82 Z"/>'
  '<path fill="#e3e7ec" d="M138 82 L160 82 C160 124 146 150 120 150 C134 146 143 120 138 82 Z"/>'
  f'<path fill="{KB}" d="M80.4 98 L159.6 98 L158.8 108 L81.2 108 Z"/><path fill="#22328a" d="M140 98 L159.6 98 L158.8 108 L141 108 Z"/>'
  '<ellipse cx="120" cy="82" rx="40" ry="9" fill="#ffffff"/><ellipse cx="120" cy="83" rx="35" ry="6.5" fill="#6b3f22"/><ellipse cx="117" cy="83" rx="27" ry="4.6" fill="#8d5a34"/><ellipse cx="108" cy="82" rx="7" ry="1.6" fill="#b88257"/>'
  '<path fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" d="M104 66 C96 56 112 50 104 38 M122 62 C114 50 130 44 122 30 M139 66 C131 56 146 50 139 40"/>')

C('c-fahrrad', '<circle cx="120" cy="98" r="80" fill="#fbe8b4"/>',
  f'<ellipse cx="122" cy="171" rx="94" ry="7" {SHADOW}/>'
  '<g fill="none" stroke-linecap="round">'
  + ''.join(f'<path stroke="#9aa0a8" stroke-width="1.1" d="M{cx - 27*math.cos(math.radians(a)):.1f} {134 - 27*math.sin(math.radians(a)):.1f} L{cx + 27*math.cos(math.radians(a)):.1f} {134 + 27*math.sin(math.radians(a)):.1f}"/>' for cx in (64,176) for a in range(10,190,30)) +
  '<circle cx="64" cy="134" r="27" stroke="#9aa0a8" stroke-width="2.6"/><circle cx="176" cy="134" r="27" stroke="#9aa0a8" stroke-width="2.6"/>'
  '<circle cx="64" cy="134" r="33" stroke="#16181f" stroke-width="7"/><circle cx="176" cy="134" r="33" stroke="#16181f" stroke-width="7"/>'
  '<path stroke="#4d4f58" stroke-width="1.6" d="M64 130 L116 126 M64 138 L116 146"/>'
  f'<path stroke="{KB}" stroke-width="6" stroke-linejoin="round" d="M64 134 L104 86 M64 134 L116 136 M116 136 L102 80 M104 88 L160 88 M158 98 L116 136"/>'
  f'<path stroke="{KB}" stroke-width="7.5" d="M160 84 L157 100"/><path stroke="{KB}" stroke-width="5" d="M157 100 L176 134"/>'
  '<path stroke="#9aa0a8" stroke-width="3" d="M102 80 L101 74"/>'
  '<path stroke="#16181f" stroke-width="3" d="M160 84 L158 70"/><path stroke="#16181f" stroke-width="3.6" d="M146 71 C154 65 168 65 175 73"/>'
  '<circle cx="116" cy="136" r="10" stroke="#16181f" stroke-width="2.6"/><path stroke="#16181f" stroke-width="3" d="M116 136 L126 148"/><path stroke="#16181f" stroke-width="4" d="M120 149 L132 147"/></g>'
  '<circle cx="64" cy="134" r="3.6" fill="#16181f"/><circle cx="176" cy="134" r="3.6" fill="#16181f"/>'
  '<path fill="#6b3f22" d="M86 74 C90 68 112 68 116 72 C116 76 108 78 100 78 C94 78 88 78 86 74 Z"/>'
  f'<path fill="{CAM}" d="M164 58 L194 58 L190 82 L168 82 Z"/><path fill="none" stroke="{CAMD}" stroke-width="1.4" d="M166 66 H192 M167 74 H191 M172 58 L174 82 M180 58 V82 M188 58 L186 82"/>')

C('c-laufen', '<circle cx="118" cy="96" r="78" fill="#d9e8f5"/>',
  f'<ellipse cx="124" cy="179" rx="48" ry="5" {SHADOW}/>'
  '<path fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" d="M58 70 H90 M48 88 H84 M58 106 H82"/>'
  '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'
  f'<path stroke="{SKIND}" stroke-width="8" d="M140 64 L124 80 L114 67"/>'
  f'<path stroke="{SKIND}" stroke-width="9" d="M130 106 L106 124 L88 112"/></g>'
  '<path fill="#ffffff" d="M90 107 L73 103 C67 103 66 113 72 114 L88 118 Z"/><path fill="#16181f" d="M72 114 L88 118 L87 121 L71 117 Z"/>'
  '<path fill="#f0784f" d="M136 56 C144 54 154 56 158 60 L150 100 C142 104 130 102 124 98 Z"/><path fill="#d9603a" d="M152 59 C156 59 158 60 158 60 L150 100 C147 101 144 102 141 102 Z"/>'
  f'<path fill="{NAVY}" d="M124 94 L152 98 L155 113 L139 119 L133 110 L120 116 L115 104 Z"/>'
  f'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="{SKINC}" stroke-width="9" d="M145 112 L166 124 L160 150"/>'
  f'<path stroke="{SKINC}" stroke-width="8" d="M153 64 L168 82 L182 72"/><path stroke="{SKINC}" stroke-width="7" d="M147 51 L145 57"/></g>'
  '<path fill="#ffffff" d="M154 148 L173 150 C178 151 177 159 172 159 L154 159 Z"/><path fill="#16181f" d="M154 159 L172 159 C174 159 176 158 176 156 L177 161 L154 162 Z"/>'
  '<circle cx="153" cy="64" r="6" fill="#f0784f"/>'
  f'<circle cx="150" cy="42" r="11" fill="{SKINC}"/><path fill="{HAIR}" d="M139 42 C138 28 160 25 163 37 C158 33 151 33 147 38 C144 36 141 38 139 42 Z"/>')

def cdrop(x, y, s=1.0):
    return f'<path fill="#5f9ccf" d="M{x} {y} C{x+4*s:.1f} {y+6*s:.1f} {x+5*s:.1f} {y+10*s:.1f} {x} {y+12*s:.1f} C{x-5*s:.1f} {y+10*s:.1f} {x-4*s:.1f} {y+6*s:.1f} {x} {y} Z"/>'

def cshoe(dx, dy, up, toe, wet):
    return (f'<g transform="translate({dx} {dy})">'
            f'<path fill="#ffffff" d="{SHOE_SOLE}"/><path fill="#d9dde3" d="M36 153 H147 C146 156 144 158 142 158 H40 C37 158 35 156 36 153 Z"/>'
            f'<path fill="{up}" d="{SHOE_UP}"/>'
            f'<path fill="{toe}" d="M121 128 C130 130 140 136 140 146 H120 C117 140 117 134 121 128 Z"/>'
            f'<path fill="{wet}" fill-opacity="0.5" d="M50 132 C54 124 70 124 74 134 C74 142 56 143 50 132 Z M92 132 C96 128 106 128 108 134 C106 140 94 140 92 132 Z"/>'
            f'<path fill="#16181f" d="M45 116 C51 112 58 117 64 120 C68 121 71 119 73 115 L74 117 C71 123 62 125 55 121 C50 119 47 118 45 119 Z"/>'
            f'<path fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" d="M93 110 L98 118 M101 114 L105 122 M109 118 L113 126"/></g>')

C('c-nass', '<circle cx="120" cy="94" r="78" fill="#d3e1ee"/>' +
  ''.join(f'<path stroke="#ffffff" stroke-opacity="0.85" stroke-width="2" stroke-linecap="round" d="M{x} {y} L{x-6} {y+14}"/>' for x, y in [(70,28),(96,40),(150,24),(178,46),(52,62),(198,80),(126,20),(44,96)]),
  '<ellipse cx="120" cy="170" rx="88" ry="13" fill="#8fbbe0"/><ellipse cx="128" cy="168" rx="58" ry="7" fill="#a9cdea"/><path fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" d="M150 168 C156 165 168 165 174 168 M60 172 C70 175 86 175 94 172"/>'
  + cshoe(62, -10, '#e8744a', '#d45f37', '#a9442a') + cshoe(0, 0, '#ff9466', '#f07a4b', '#c4552f') +
  cdrop(146,160,0.8) + cdrop(206,148,0.8) + cdrop(30,118,0.9) + cdrop(98,86,0.8) + cdrop(176,80,0.7))

C('c-bewerbung', '<circle cx="120" cy="98" r="80" fill="#e9e5d8"/>',
  f'<path {SHADOW} d="M64 58 L184 48 L194 176 L74 186 Z"/>'
  f'<path fill="{KB}" d="M56 50 L176 40 L186 168 L66 178 Z"/><path fill="#22328a" d="M150 41 L152 32 L174 30 L176 40 Z"/>'
  '<path fill="#f7f4ec" d="M80 38 L168 44 L162 170 L74 164 Z"/><path fill="#ffffff" d="M68 34 L160 30 L166 162 L74 166 Z"/>'
  '<path fill="#cfd8e6" d="M130 46 L152 45 L153 72 L131 73 Z"/><circle cx="141" cy="55" r="5.5" fill="#c68a68"/><path fill="#2a211c" d="M135.5 54 C135 47 147 46 146.5 54 C144 51 138 51 135.5 54 Z"/><path fill="#1f2a5c" d="M131.5 73 C132 65 150 64 152.5 72 Z"/>'
  '<g fill="none" stroke-linecap="round"><path stroke="#16181f" stroke-width="5" d="M80 46 L118 44.5"/>'
  + ''.join(f'<path stroke="#b3b7be" stroke-width="3" d="M80 {y} L{w} {y-1.5}"/>' for y, w in [(58,114),(66,106),(98,150),(106,140),(114,148),(124,126),(146,146),(154,134)]) +
  f'<path stroke="{KB}" stroke-width="2" d="M80 84 L156 81 M82 136 L158 133"/>'
  '<path stroke="#9aa0a8" stroke-width="2.6" d="M84 26 V48 C84 54 94 54 94 48 V30 C94 26 88 26 88 30 V46"/>'
  '<path stroke="#16181f" stroke-width="9" d="M154 184 L194 140"/><path stroke="#c9a24a" stroke-width="9" d="M184 151 L189 145.5"/></g>'
  '<path fill="#c9a24a" d="M193 136 L211 119 L201 142 Z"/>')

print('wrote', sorted(os.listdir(OUT)))
