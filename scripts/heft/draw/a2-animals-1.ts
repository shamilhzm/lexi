// A2 animals 1: farm and house animals, the small ones, what a dog does, the places that
// keep animals, and three plants. Every animal is drawn by its silhouette first and the
// one feature that names it (the duck's curled tail, the donkey's ears, the rat's bare
// tail); a single ringed dot is its eye, as in A1.
import {
  P, path, circle, ellipse, rect, pen, pencil, picture, ground, shadow, person, layers3, scaled,
} from '../kit.ts';
import { chunkOf } from '../chunks.ts';

const c = chunkOf('A2');
export const { drawings, skips, notes } = c;
const { draw } = c;

const eye = (x: number, y: number, r = 2.4) => circle(x, y, r, { 'stroke-width': 2.4 });
const thin = { 'stroke-width': 1.6 };
const fine = { 'stroke-width': 1.3 };
/** A tuft of grass: three blades from one root. */
const tuft = (x: number, y = 176, k = 1) => `M${x - 6 * k} ${y - 9 * k} L${x} ${y} L${x} ${y - 13 * k} M${x} ${y} L${x + 7 * k} ${y - 9 * k}`;

// ====================================================================================
// The farm.

{
  // The pig: a round barrel on four short legs, the snout's disc, a curly tail.
  const BODY = 'M56 106 C58 74 92 58 126 62 C142 64 150 66 160 70 C168 62 180 56 188 58 C190 68 188 76 184 80 C194 86 200 94 202 100 L206 100 C214 100 216 124 206 126 L198 126 C192 136 180 140 168 138 C164 142 162 146 160 150 L160 172 L142 172 L140 152 C124 156 108 156 94 152 L94 172 L76 172 L74 146 C62 136 55 122 56 106 Z';
  const FAR = 'M100 148 L104 170 L118 170 L118 150 Z M162 140 L166 170 L180 170 L178 138 Z';
  const EAR = 'M158 72 C152 60 142 54 134 56 C136 68 142 78 152 84 Z';
  const SNOUT = 'M198 100 C206 96 216 100 216 113 C216 126 206 130 198 126 C192 122 192 104 198 100 Z';
  draw('das Schwein', picture(
    pencil(path(FAR, { fill: P.brick })),
    pen(path(FAR), path(BODY, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.coral })),
    pen(path(BODY), path(EAR, { fill: 'paper' }), path(SNOUT, { fill: 'paper' })),
    pencil(path(SNOUT, { fill: P.coral }), path(EAR, { fill: P.brick })),
    pen(path(EAR), path(SNOUT), ellipse(204, 108, 1.8, 3.2, { 'stroke-width': 2.2 }), ellipse(204, 119, 1.8, 3.2, { 'stroke-width': 2.2 }),
      eye(174, 90), path('M184 124 C186 130 192 132 196 128', thin),
      path('M57 100 C46 102 38 94 42 86 C46 79 56 82 54 90 C52 96 42 98 34 92', { 'stroke-width': 2.6 }),
      path('M76 166 H94 M142 166 H160', fine), ground(34, 214)),
  ));
}

{
  // The cow (das Rind): a square-built body with patches, horns, udder and a tufted tail.
  const BODY = 'M50 82 C56 74 70 74 84 76 C108 78 130 76 148 72 C154 62 162 54 172 52 L196 54 C204 58 206 68 208 80 C212 86 216 94 212 102 C208 110 192 110 186 102 C180 98 176 94 172 100 C168 108 166 118 164 128 L164 172 L150 172 L146 132 C130 138 108 138 92 134 L88 172 L74 172 L72 136 C66 128 58 122 54 112 C50 102 48 90 50 82 Z';
  const FAR = 'M92 132 L98 170 L110 170 L108 134 Z M136 134 L134 170 L146 170 L148 132 Z';
  const UDDER = 'M94 134 C96 150 116 152 122 136 Z';
  const PATCH = 'M66 77 C76 84 84 98 74 106 C64 112 54 104 51 96 C50 86 54 76 66 77 Z M108 78 C120 76 134 76 140 76 C146 90 136 102 124 100 C112 98 102 88 108 78 Z M172 53 C182 58 182 70 176 78 C168 82 160 78 156 70 C160 60 166 54 172 53 Z';
  const MUZZLE = 'M186 90 C194 84 210 84 213 94 C214 108 194 112 186 102 Z';
  const HORNS = 'M178 54 C174 44 176 36 184 32 C182 40 184 46 188 53 Z M194 54 C198 44 204 40 210 40 C204 44 202 50 201 57 Z';
  const EAR = 'M172 62 C164 56 152 58 148 66 C156 74 168 72 174 68 Z';
  draw('das Rind', picture(
    pencil(path(FAR, { fill: P.brown })),
    pen(path(FAR), path(UDDER, { fill: 'paper' }), path(BODY, { fill: 'paper' })),
    pencil(path(PATCH, { fill: P.brown }), path(MUZZLE, { fill: P.coral }), path(UDDER, { fill: P.coral })),
    pen(path(BODY), path(PATCH, thin), path(UDDER), path('M102 147 V153 M114 147 V153', { 'stroke-width': 2.6 }), path(HORNS, { fill: 'paper', 'stroke-width': 2.2 }),
      path(EAR, { fill: 'paper' }), path('M168 66 C162 62 156 63 153 66', thin), path(MUZZLE), eye(188, 70), circle(199, 97, 1.4, { 'stroke-width': 2 }), circle(208, 96, 1.4, { 'stroke-width': 2 }),
      path('M51 80 C38 86 36 110 36 128', { 'stroke-width': 2.6 }), path('M36 126 C28 134 30 146 36 150 C42 146 44 134 36 126 Z', { fill: 'paper' }),
      path('M74 165 H88 M150 165 H164', fine), ground(24, 220)),
  ));
}

{
  // The duck: a mallard sitting low on the pond, green head, yellow bill, curled tail.
  const BODY = 'M44 116 C58 122 74 112 96 112 C112 112 126 112 134 108 C142 100 140 90 136 82 C130 66 140 46 160 46 C178 46 186 60 184 70 C194 72 210 76 212 82 C204 90 190 88 180 86 C176 94 176 102 182 112 C192 126 188 144 168 150 C140 160 88 158 66 144 C54 136 46 126 44 116 Z';
  const HEAD = 'M136 82 C130 66 140 46 160 46 C178 46 186 60 184 70 L180 86 C170 92 152 90 136 82 Z';
  const BILL = 'M183 69 C194 71 210 76 212 82 C204 90 190 88 180 86 C184 80 184 74 183 69 Z';
  const CHEST = 'M138 98 C150 106 168 106 179 104 C190 122 190 140 168 150 C164 132 154 112 138 98 Z';
  const WING = 'M78 122 C96 112 130 112 150 126 C136 142 98 144 62 126 C68 126 74 125 78 122 Z';
  const WATER = 'M20 148 C40 142 60 154 80 148 C100 142 120 154 140 148 C160 142 180 154 200 148 C208 146 214 146 222 148 L222 176 C180 188 60 188 20 176 Z';
  draw('die Ente', picture(
    pen(path(BODY, { fill: 'paper' })),
    pencil(path(HEAD, { fill: P.leaf }), path(BILL, { fill: P.ochre })),
    pen(path(BODY), path(HEAD, thin), path(BILL), path(CHEST, thin), path(WING, thin),
      path('M137 86 C150 94 168 95 179 90', fine),
      path('M140 100 C154 108 170 108 180 103 M150 118 C154 122 160 122 164 118 M158 132 C162 136 168 136 172 132', thin),
      path('M46 118 C40 108 44 98 54 100 C60 102 58 110 52 108', { 'stroke-width': 2.2 }), eye(166, 64), path('M192 78 L198 79', fine),
      path('M80 128 C96 136 116 137 134 132 M92 122 C104 127 118 127 130 124', fine),
      path(WATER, { fill: 'paper', stroke: 'none' })),
    pencil(path(WATER, { fill: P.sky })),
    pen(path('M20 148 C40 142 60 154 80 148 C100 142 120 154 140 148 C160 142 180 154 200 148 C208 146 214 146 222 148'),
      path('M42 164 C52 160 62 168 72 164 M108 170 C118 166 128 174 138 170 M164 162 C174 158 184 166 194 162', thin)),
  ));
}

{
  // The goose: standing tall on orange feet, the long neck stretched up and honking.
  const BODY = 'M40 108 C58 108 74 100 96 98 C114 96 128 96 136 90 C142 76 144 56 146 40 C148 22 168 18 176 30 C178 32 180 34 182 34 L206 40 L182 46 C174 48 168 48 164 46 C160 62 164 80 170 96 C180 118 170 138 148 144 C122 152 88 146 70 132 C58 124 46 118 40 108 Z';
  const BILL = 'M176 30 C182 32 196 36 208 40 C198 44 188 46 176 47 C178 42 179 36 176 30 Z';
  const WING = 'M78 110 C100 100 130 102 148 116 C136 134 104 136 58 116 C66 115 72 113 78 110 Z';
  const FEET = 'M100 170 C106 164 114 166 126 174 L96 174 Z M134 170 C140 164 148 166 160 174 L130 174 Z';
  draw('die Gans', picture(
    pen(path('M108 144 L106 168 M136 144 L140 168', { 'stroke-width': 4 }), path(BODY, { fill: 'paper' })),
    pencil(path(WING, { fill: P.graphite }), path(BILL, { fill: P.coral }), path(FEET, { fill: P.coral })),
    pen(path(BODY), path(WING), path('M84 118 C100 126 118 127 134 122 M96 111 C110 116 124 117 138 113', fine),
      path(BILL), path('M180 40 L198 41', fine), path(FEET, { 'stroke-width': 2.2 }), eye(164, 33), ground(56, 192)),
    pencil(path(`${tuft(56)} ${tuft(188)}`, { fill: 'none', stroke: P.leaf, 'stroke-width': 5 })),
    pen(path(`${tuft(56)} ${tuft(188)}`, thin)),
  ));
}

// ====================================================================================
// The small ones.

{
  // The rabbit: sitting up in profile, two long upright ears, a puff of a tail, a carrot.
  const BODY = 'M62 148 C54 112 82 92 112 98 C118 92 122 86 124 80 C126 66 138 58 152 60 C168 62 180 74 180 86 C180 98 170 106 156 106 C160 116 162 126 160 140 L164 168 C172 168 176 172 176 176 L142 176 L138 152 C136 160 130 168 122 170 C128 170 132 172 132 176 L82 176 C68 172 64 162 62 148 Z';
  const EARS = 'M134 64 C122 46 114 18 124 14 C136 10 146 38 148 60 Z M152 60 C154 38 164 12 174 16 C184 22 172 50 164 66 Z';
  const INNER = 'M136 54 C130 42 124 24 127 22 C132 22 140 40 142 55 Z M158 54 C160 40 168 22 172 23 C175 28 168 44 162 56 Z';
  const CARROT = 'M184 158 C192 152 202 156 200 164 C194 170 182 174 168 176 C172 170 178 162 184 158 Z';
  const GREENS = 'M196 156 C194 144 198 138 204 136 C204 144 202 150 198 157 Z M198 158 C206 148 214 148 218 150 C214 156 206 160 200 162 Z';
  draw('das Kaninchen', picture(
    pen(path(EARS, { fill: 'paper' }), path(BODY, { fill: 'paper' })),
    pencil(path(`${EARS} ${BODY}`, { fill: P.graphite }), path(CARROT, { fill: P.coral }), path(GREENS, { fill: P.leaf })),
    pen(path(EARS), path(BODY), path(INNER, { fill: 'paper', 'stroke-width': 1.6 }),
      circle(62, 148, 14, { fill: 'paper' }), path('M54 144 C58 140 64 140 68 144 M56 154 C60 156 64 155 67 152', fine),
      path('M82 176 C80 150 96 132 116 134 C130 136 136 144 138 152', thin), eye(158, 80, 2.8), path('M176 84 C180 86 180 92 174 92 M175 92 C172 98 166 98 164 96', thin),
      path('M168 92 L196 86 M168 96 L194 100', fine),
      path(CARROT), path(GREENS, thin), path('M180 165 L186 168 M188 160 L192 163', fine), ground(36, 214)),
  ));
}

{
  // The mouse: small and round, two big round ears, a thin curling tail, at its cheese.
  const BODY = 'M58 160 C50 126 76 102 108 106 C118 108 124 112 128 114 C142 108 160 116 170 128 C178 136 188 142 196 146 C192 154 180 158 170 158 C164 166 154 170 142 172 L148 176 L126 176 L122 170 C108 172 96 172 86 170 L92 176 L70 176 C64 172 60 168 58 160 Z';
  const CHEESE = 'M170 176 L218 176 L218 148 Z';
  const HOLES = 'M208 164 C208 160 214 160 214 164 C214 168 208 168 208 164 Z M194 171 C194 168 200 168 200 171 C200 174 194 174 194 171 Z';
  draw('die Maus', picture(
    pen(path('M60 162 C36 168 20 150 30 132 C40 118 58 128 50 140', { 'stroke-width': 3 }), path(BODY, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.graphite })),
    pen(path(BODY), circle(132, 102, 22, { fill: 'paper' })),
    pencil(circle(132, 102, 22, { fill: P.graphite }), circle(133, 103, 13, { fill: P.coral }), circle(196, 146, 4.5, { fill: P.coral }), path(CHEESE, { fill: P.ochre })),
    pen(circle(132, 102, 22), circle(133, 103, 13, thin), eye(164, 134, 3), circle(196, 146, 4.5, { 'stroke-width': 2 }),
      path('M184 146 L204 134 M184 150 L208 154 M178 146 L188 128', fine),
      path(CHEESE, { fill: 'paper', 'stroke-width': 0 + 2.6 })),
    pencil(path(CHEESE, { fill: P.ochre })),
    pen(path(CHEESE), path(HOLES, thin), path('M90 170 C86 150 96 138 112 140 C122 142 126 150 124 158', thin), ground(20, 226)),
  ));
}

{
  // The rat: long, low and hunched, a sharp pointed snout, a small ear, and a bare ringed
  // tail longer than itself trailing over the ground.
  const BODY = 'M92 156 C90 130 108 104 136 104 C152 104 158 116 170 118 C190 118 204 134 232 154 C224 160 208 160 194 160 C188 164 180 164 176 164 L184 176 L166 176 L160 165 C150 170 138 170 130 168 L136 176 L112 176 C100 174 94 168 92 156 Z';
  const TAIL = 'M96 156 C78 154 70 172 50 170 C34 168 36 148 20 142 C14 140 9 142 8 146 C22 144 26 156 32 168 C40 180 62 180 76 174 C86 170 90 166 100 168 Z';
  const EAR = 'M160 119 C154 106 160 99 167 101 C176 104 174 114 170 122 Z';
  draw('die Ratte', picture(
    pen(path(TAIL, { fill: 'paper' }), path(BODY, { fill: 'paper' })),
    pencil(path(TAIL, { fill: P.coral }), path(BODY, { fill: P.brown })),
    pen(path(TAIL, { 'stroke-width': 2 }), path('M24 146 L19 151 M30 157 L24 161 M38 167 L34 174 M49 171 L49 178 M61 169 L64 176 M73 165 L78 173 M84 160 L88 169', fine),
      path(BODY), path(EAR, { fill: 'paper' })),
    pencil(path(EAR, { fill: P.coral }), circle(230, 153, 3, { fill: P.coral })),
    pen(path(EAR), eye(192, 136), path('M182 130 L196 130', thin), circle(230, 153, 3, { 'stroke-width': 2 }),
      path('M214 152 L218 134 M216 154 L232 138 M210 154 L204 172 M214 156 L220 172', fine),
      path('M204 160 L204 165 L210 161', thin),
      path('M112 172 C104 150 116 134 134 136 C146 138 152 148 150 158', thin), ground(8, 232, 178)),
  ));
}

{
  // The hamster, sitting up and facing us: a fat round body, cheeks stuffed wide, small
  // round ears, a seed in its paws, and its wheel standing behind it.
  const BODY = 'M92 62 C104 54 136 54 148 62 C166 70 170 86 168 98 C184 108 188 124 176 134 C182 154 170 174 146 174 L94 174 C70 174 58 154 64 134 C52 124 56 108 72 98 C70 86 74 70 92 62 Z';
  const EARS = 'M88 66 C72 60 72 40 86 38 C100 36 104 50 102 59 Z M152 66 C168 60 168 40 154 38 C140 36 136 50 138 59 Z';
  const INNER = 'M86 58 C79 54 79 46 86 45 C93 44 95 50 94 54 Z M154 58 C161 54 161 46 154 45 C147 44 145 50 146 54 Z';
  const WHITE = 'M120 92 C108 104 90 102 74 108 C64 118 70 130 86 132 C82 154 92 168 120 168 C148 168 158 154 154 132 C170 130 176 118 166 108 C150 102 132 104 120 92 Z';
  const PAWS = 'M92 134 C96 126 108 128 112 134 C112 142 100 144 94 140 Z M148 134 C144 126 132 128 128 134 C128 142 140 144 146 140 Z';
  const SEED = 'M120 118 C132 130 132 146 120 156 C108 146 108 130 120 118 Z';
  const FEET = 'M86 174 C84 166 102 166 104 174 C104 180 86 180 86 174 Z M136 174 C138 166 156 166 154 174 C154 180 136 180 136 174 Z';
  draw('der Hamster', picture(
    pencil(circle(120, 92, 82, { fill: 'none', stroke: P.sky, 'stroke-width': 9 })),
    pen(circle(120, 92, 87), circle(120, 92, 76), path('M44 92 H64 M176 92 H196 M66 38 L80 52 M174 38 L160 52 M120 16 V54', fine),
      path('M56 154 L40 184 M184 154 L200 184 M32 184 H208', { 'stroke-width': 3 }), path(EARS, { fill: 'paper' }), path(BODY, { fill: 'paper' })),
    pencil(path(`${EARS} ${BODY}`, { fill: P.camel }), path(INNER, { fill: P.coral })),
    pen(path(EARS), path(INNER, fine), path(BODY), path(WHITE, { fill: 'paper', 'stroke-width': 1.6 }),
      circle(100, 86, 4, { 'stroke-width': 3.6 }), circle(140, 86, 4, { 'stroke-width': 3.6 }),
      path('M115 98 H125 L120 103 Z M120 103 C118 108 114 108 112 106 M120 103 C122 108 126 108 128 106', { 'stroke-width': 2 }),
      path('M84 104 L58 100 M84 110 L60 114 M156 104 L182 100 M156 110 L180 114', fine),
      path(SEED, { fill: 'paper' }), path('M120 124 V150', thin), path(PAWS, { fill: 'paper', 'stroke-width': 2.2 }), path(FEET, { fill: 'paper', 'stroke-width': 2.2 })),
  ));
}

{
  // The bee: fat, striped, two clear wings, a sting, and the looping line of its flight.
  const BODY = 'M74 122 C74 96 100 82 128 84 C158 86 176 100 176 118 C176 140 152 154 124 154 C96 154 74 142 74 122 Z';
  const STRIPES = 'M98 90 C106 86 112 85 118 84 C110 104 110 134 118 154 C110 153 104 152 98 149 C88 132 88 108 98 90 Z M136 85 C144 86 150 88 156 91 C146 108 146 132 154 147 C148 150 142 152 136 153 C126 134 126 104 136 85 Z';
  const WINGS = 'M122 86 C96 72 84 40 100 32 C118 26 132 54 132 84 Z M136 84 C138 56 158 32 172 42 C184 56 162 80 144 86 Z';
  draw('die Biene', picture(
    pen(path(BODY, { fill: 'paper' })),
    pencil(path(BODY, { fill: P.ochre }), path(STRIPES, { fill: P.brown })),
    pen(path(BODY), path(STRIPES, thin), path('M75 122 L56 126 L77 134', { 'stroke-width': 2.6 }),
      circle(186, 106, 22, { fill: 'paper' })),
    pencil(circle(186, 106, 22, { fill: P.brown }), path(WINGS, { fill: P.sky })),
    pen(circle(186, 106, 22), path(WINGS), path('M120 80 C110 66 104 54 102 42 M142 80 C150 68 158 58 168 48', fine),
      circle(194, 100, 5, { fill: 'paper', 'stroke-width': 2 }), circle(195, 101, 1.3, { 'stroke-width': 2 }), path('M192 116 C196 118 200 116 201 113', thin),
      path('M188 85 C188 70 196 62 206 62 M198 88 C204 78 212 76 220 80', { 'stroke-width': 2.2 }), circle(207, 62, 2, { 'stroke-width': 3 }), circle(221, 81, 2, { 'stroke-width': 3 }),
      path('M108 153 L104 166 M126 155 L126 168 M146 152 L152 164', { 'stroke-width': 2.6 })),
    pen(path('M54 140 C40 152 22 150 24 138 C28 126 44 134 34 148 C28 156 24 164 14 166 M38 164 C50 176 66 172 76 182', { 'stroke-width': 1.6 })),
  ));
}

{
  // The donkey, facing left: very long ears, a big head with a pale muzzle, an upright
  // mane, a tufted tail.
  const DONKEY = 'M188 100 C166 92 128 100 112 96 C104 88 98 76 90 66 C84 58 70 58 64 66 C58 76 46 88 36 98 C28 108 34 122 46 122 C58 122 70 112 78 102 C82 112 84 122 86 132 L86 170 L80 176 L98 176 L100 140 C120 148 142 148 158 142 C162 148 166 158 164 166 L160 176 L178 176 L178 168 C180 154 182 146 188 134 C194 122 194 108 188 100 Z';
  const FAR = 'M104 140 L106 172 L102 176 L118 176 L116 142 Z M146 142 L146 172 L142 176 L158 176 L158 142 Z';
  const EARS = 'M72 62 C58 46 50 22 56 14 C68 14 80 40 82 60 Z M82 62 C86 40 100 16 112 18 C116 30 100 54 92 68 Z';
  const INNER = 'M72 52 C64 40 58 26 59 21 C66 22 74 40 76 52 Z M87 56 C92 42 101 25 108 24 C108 32 98 48 91 60 Z';
  const MUZZLE = 'M52 84 C62 90 72 100 76 104 C68 114 58 122 46 122 C34 122 28 108 36 98 C40 92 46 88 52 84 Z';
  const MANE = 'M86 62 L98 62 L100 72 L108 72 L108 82 L116 84 L114 96 C106 90 98 78 90 66 Z';
  draw('der Esel', picture(
    pencil(path(FAR, { fill: P.graphite })),
    pen(path(FAR), path(EARS, { fill: 'paper' }), path(DONKEY, { fill: 'paper' })),
    pencil(path(`${EARS} ${DONKEY}`, { fill: P.graphite }), path(MANE, { fill: P.brown })),
    pen(path(EARS), path(DONKEY), path(MANE), path(INNER, { fill: 'paper', 'stroke-width': 1.6 }), path(MUZZLE, { fill: 'paper' }),
      eye(72, 80), path('M66 74 C70 71 76 72 79 75', thin), circle(42, 104, 2, { 'stroke-width': 2.6 }), path('M38 115 C44 117 50 116 55 112', thin),
      path('M100 140 C116 146 140 146 158 142', fine),
      path('M189 102 C202 108 206 124 204 140', { 'stroke-width': 3 }), path('M204 136 C196 144 198 158 204 164 C212 158 212 144 204 136 Z', { fill: 'paper' }),
      path('M84 170 H98 M164 170 H178', fine), ground(28, 218)),
  ));
}

{
  // The insects: a page of a field guide, four small ones seen from above, heads up: a
  // beetle, an ant, a fly and a dragonfly. One alone was named by its species.
  const SHELL = 'M64 40 C80 40 88 54 88 68 C88 84 78 94 64 94 C50 94 40 84 40 68 C40 54 48 40 64 40 Z';
  const BHEAD = 'M54 42 C52 30 58 24 64 24 C70 24 76 30 74 42 C68 39 60 39 54 42 Z';
  const ANT = 'M176 22 C184 22 187 28 187 33 C187 39 182 43 176 43 C170 43 165 39 165 33 C165 28 168 22 176 22 Z M176 45 C182 45 184 51 184 55 C184 61 180 64 176 64 C172 64 168 61 168 55 C168 51 170 45 176 45 Z M176 66 C186 66 191 75 191 82 C191 91 184 96 176 96 C168 96 161 91 161 82 C161 75 166 66 176 66 Z';
  const FWINGS = 'M56 134 C36 132 14 148 16 164 C22 176 46 162 60 142 Z M72 134 C92 132 114 148 112 164 C106 176 82 162 68 142 Z';
  const FBODY = 'M64 130 C74 130 78 140 76 154 C74 168 70 176 64 176 C58 176 54 168 52 154 C50 140 54 130 64 130 Z';
  const EYES = 'M54 112 C46 112 42 122 48 128 C55 133 63 128 62 121 C62 116 59 112 54 112 Z M74 112 C82 112 86 122 80 128 C73 133 65 128 66 121 C66 116 69 112 74 112 Z';
  const DWINGS = 'M172 128 C154 112 126 108 122 118 C122 128 148 134 172 134 Z M180 128 C198 112 226 108 230 118 C230 128 204 134 180 134 Z M172 138 C152 138 128 148 128 156 C132 166 156 154 173 143 Z M180 138 C200 138 224 148 224 156 C220 166 196 154 179 143 Z';
  const DBODY = 'M171 134 C171 126 181 126 181 134 C181 148 179 168 176 186 C173 168 171 148 171 134 Z';
  draw('das Insekt', picture(
    pen(path('M46 52 L32 46 L26 34 M42 68 L26 68 L16 76 M46 82 L32 90 L30 102 M82 52 L96 46 L102 34 M86 68 L102 68 L112 76 M82 82 L96 90 L98 102', { 'stroke-width': 3.5 }),
      path('M169 50 L154 42 L148 28 M168 55 L150 58 L142 70 M170 60 L156 76 L154 94 M183 50 L198 42 L204 28 M184 55 L202 58 L210 70 M182 60 L196 76 L198 94', { 'stroke-width': 3 }),
      path('M60 26 C56 16 48 12 42 16 M68 26 C72 16 80 12 86 16 M171 23 L164 14 L152 14 M181 23 L188 14 L200 14', { 'stroke-width': 2.2 }),
      path('M54 136 L40 130 L34 118 M52 148 L36 148 L24 140 M55 160 L44 168 L42 182 M74 136 L88 130 L94 118 M76 148 L92 148 L104 140 M73 160 L84 168 L86 182', { 'stroke-width': 2.6 }),
      path(SHELL, { fill: 'paper' }), path(BHEAD, { fill: 'paper' }), path(FBODY, { fill: 'paper' })),
    pencil(path(SHELL, { fill: P.leaf }), path(`${BHEAD} ${ANT} ${FBODY}`, { fill: P.brown }), path(`${DWINGS} ${FWINGS}`, { fill: P.sky }), path(`${DBODY} ${EYES}`, { fill: P.leaf })),
    pen(path(SHELL), path('M64 40 V94', { 'stroke-width': 2 }), path(BHEAD), path(ANT), path(FBODY), path(FWINGS, { 'stroke-width': 2 }),
      path('M55 152 C60 155 68 155 73 152 M56 163 C60 165 68 165 72 163', fine),       path(EYES, { 'stroke-width': 2 })),
    pen(path(DWINGS, { 'stroke-width': 2 }), path('M168 131 C154 124 140 120 128 120 M184 131 C198 124 212 120 224 120 M168 142 L136 156 M184 142 L216 156', fine),
      path(DBODY, { 'stroke-width': 2.2 }), path('M172 148 H180 M173 158 H179 M174 168 H178', fine), circle(176, 123, 8, { fill: 'paper', 'stroke-width': 2.2 }),
      circle(172, 120, 2, { 'stroke-width': 2.4 }), circle(180, 120, 2, { 'stroke-width': 2.4 })),
  ));
}

{
  // The nest: a shaggy bowl of twigs, their ends poking out, three blue eggs, on a branch.
  const BOWL = 'M42 104 L52 112 C56 140 80 164 120 164 C160 164 184 140 188 112 L200 102 L184 104 C168 120 72 120 56 104 L48 96 Z';
  const BACK = 'M52 108 C50 82 190 82 188 108 C170 124 70 124 52 108 Z';
  const EGGS = 'M70 108 C70 86 80 72 92 72 C104 72 112 88 110 106 C106 120 74 120 70 108 Z M130 106 C128 88 136 72 148 72 C160 72 170 86 170 108 C166 120 134 120 130 106 Z M98 110 C98 84 108 68 120 68 C132 68 142 84 142 110 C138 126 102 126 98 110 Z';
  const BRANCH = 'M12 174 C60 162 150 170 228 156 L228 166 C160 182 72 174 14 188 Z';
  draw('das Nest', picture(
    pencil(path(BRANCH, { fill: P.camel }), path(BACK, { fill: P.camel })),
    pen(path(BRANCH), path(BACK), path('M58 100 L40 84 M70 92 L58 76 M180 100 L202 86 M168 92 L184 74', { 'stroke-width': 2 }), path(EGGS, { fill: 'paper' })),
    pencil(path(EGGS, { fill: P.sky })),
    pen(path(EGGS), path('M80 88 L81 90 M90 100 L91 102 M110 84 L111 86 M122 98 L123 100 M148 86 L149 88 M156 100 L157 102', { 'stroke-width': 2.2 }),
      path(BOWL, { fill: 'paper' })),
    pencil(path(BOWL, { fill: P.camel })),
    pen(path(BOWL, { 'stroke-width': 2.2 }),
      path('M44 118 C80 138 140 140 196 116 M38 134 C76 130 130 158 172 152 M62 158 C100 140 160 134 202 130 M56 124 L96 140 M80 118 L148 154 M122 124 L176 142 M184 120 L130 158 M160 120 L86 152 M96 118 L60 150 M140 160 L188 170 M100 162 L62 170', thin)),
    pencil(path('M198 160 C204 138 222 138 228 142 C224 156 210 164 198 160 Z M36 178 C30 160 16 158 12 160 C14 174 26 182 36 178 Z', { fill: P.leaf })),
    pen(path('M198 160 C204 138 222 138 228 142 C224 156 210 164 198 160 Z M36 178 C30 160 16 158 12 160 C14 174 26 182 36 178 Z M198 160 L218 148 M36 178 L20 166', thin)),
  ));
}

{
  // The kitten: tiny beside its mother, who is left as plain ink and looks down at it. All
  // head, short legs, a thin tail straight up.
  const MUM = 'M46 176 C24 164 22 126 38 106 C50 90 62 80 66 66 C58 56 58 42 62 34 L62 10 L80 24 C88 22 96 24 102 28 L122 18 L118 40 C124 52 120 66 108 72 C106 76 108 80 110 86 C118 100 118 116 116 130 L116 166 C122 168 126 172 126 176 L102 176 L100 134 C96 144 90 152 84 158 C92 162 100 168 100 176 Z';
  const MTAIL = 'M46 176 C30 182 10 176 10 162 C10 152 20 150 24 156 C24 164 32 168 42 168';
  const BODY = 'M160 140 C152 148 150 162 152 170 C150 174 150 178 154 178 L168 178 C170 174 170 170 170 166 L184 166 C184 170 184 176 186 178 L200 178 C204 178 204 174 202 170 C204 160 202 148 194 140 Z';
  const HEAD = 'M147 116 C146 106 150 100 152 96 L148 70 L168 86 C174 84 182 84 188 86 L208 70 L204 96 C208 102 212 110 210 120 C206 138 194 144 178 144 C162 144 149 134 147 116 Z';
  const TAIL = 'M198 160 C212 158 214 142 212 124 C211 114 210 108 214 102 C220 98 224 104 221 110 C220 124 226 150 214 164 C210 170 204 170 200 170 Z';
  const EARS = 'M153 93 L152 79 L163 89 Z M193 89 L204 79 L202 94 Z';
  const small = (m: string) => scaled(0.8, [190, 179], m);
  draw('das Kätzchen', picture(
    pen(path(MTAIL), path(MUM, { fill: 'paper' }), path('M67 17 L68 30 L77 26 M115 24 L108 30 L116 36', thin),
      path('M84 46 C87 49 91 49 94 47 M104 50 C107 52 110 51 112 48', { 'stroke-width': 2.4 }), path('M102 57 H108 L105 61 Z M105 61 C103 65 99 65 97 63 M105 61 C107 65 110 64 111 62', thin),
      path('M90 58 L70 56 M90 63 L72 68 M116 58 L132 54 M115 63 L130 68', fine), path('M46 160 C46 138 64 130 80 138 C88 144 90 152 84 158', thin),
      small(`${path(TAIL, { fill: 'paper' })}${path(BODY, { fill: 'paper' })}${path(HEAD, { fill: 'paper' })}`)),
    pencil(small(path(`${TAIL} ${BODY} ${HEAD}`, { fill: P.graphite }) + path(EARS, { fill: P.coral }))),
    pen(small([path(TAIL), path(BODY), path(HEAD), path(EARS, fine),
      circle(166, 112, 7, { fill: 'paper', 'stroke-width': 2 }), circle(192, 112, 7, { fill: 'paper', 'stroke-width': 2 }), circle(167, 111, 3, { 'stroke-width': 3.4 }), circle(191, 111, 3, { 'stroke-width': 3.4 }),
      path('M175 124 H183 L179 128 Z M179 128 C178 133 173 133 171 131 M179 128 C180 133 185 133 187 131', thin),
      path('M158 124 L134 120 M158 129 L136 136 M200 124 L224 120 M200 129 L222 136 M175 88 L176 96 M183 88 L182 96', fine),
      path('M172 152 V166 M182 152 V166', thin)].join('')), ground(8, 232, 179)),
  ));
}

{
  // The snake: coiled twice, the head raised, the forked tongue out, diamonds down its back.
  const LOW = 'M44 154 C44 134 80 126 120 126 C164 126 198 136 198 154 C198 170 164 178 118 178 C78 178 44 172 44 154 Z';
  const TAIL = 'M47 144 C34 146 22 140 12 126 C15 148 28 164 48 164 Z';
  const MID = 'M64 134 C64 116 90 110 120 110 C152 110 176 118 176 134 C176 148 150 154 118 154 C88 154 64 148 64 134 Z';
  const NECK = 'M108 140 C132 120 136 100 124 84 C112 68 112 48 130 38 C146 28 178 34 188 48 C194 58 184 66 172 66 C160 68 144 62 142 68 C140 76 158 90 160 106 C162 122 156 132 146 142 Z';
  const LOWD = 'M56 156 L66 148 L76 158 L66 166 Z M92 167 L102 159 L112 169 L102 175 Z M132 170 L142 161 L154 169 L142 176 Z M172 164 L180 153 L190 157 L182 167 Z';
  const NECKD = 'M142 96 L152 90 L154 102 L146 108 Z M122 58 L130 48 L136 58 L130 68 Z';
  draw('die Schlange', picture(
    pen(path(TAIL, { fill: 'paper' }), path(LOW, { fill: 'paper' })),
    pencil(path(`${TAIL} ${LOW}`, { fill: P.leaf }), path(LOWD, { fill: P.ochre })),
    pen(path(TAIL), path(LOW), path(LOWD, thin), path(NECK, { fill: 'paper' })),
    pencil(path(NECK, { fill: P.leaf }), path(NECKD, { fill: P.ochre })),
    pen(path(NECK), path(NECKD, thin), eye(166, 46, 3), circle(183, 52, 1.2, { 'stroke-width': 2 }), path('M188 56 C180 58 170 58 162 56', thin), path(MID, { fill: 'paper' })),
    pencil(path(MID, { fill: P.leaf }), path('M84 134 L94 126 L104 136 L94 144 Z', { fill: P.ochre })),
    pen(path(MID), path('M84 134 L94 126 L104 136 L94 144 Z', thin), path('M188 54 C198 56 204 62 208 66 L218 64 M208 66 L212 76', { 'stroke-width': 2.2 })),
  ));
}

{
  // The dinosaur: a long-necked giant with a long tail, beside a fern that only reaches
  // its knee.
  const DINO = 'M14 150 C40 152 56 122 74 104 C92 84 130 80 148 94 C158 84 160 60 166 42 C170 24 188 18 204 24 C218 30 220 44 208 46 C200 48 192 44 188 48 C182 66 188 92 180 112 C174 126 168 132 160 136 L162 176 L142 176 L138 144 C126 148 112 148 100 144 L96 176 L76 176 L78 134 C60 146 40 160 14 150 Z';
  const FAR = 'M100 142 L106 174 L122 174 L116 144 Z M156 136 L166 174 L180 174 L174 122 Z';
  const PLATES = 'M94 100 C94 94 104 92 106 98 C108 106 96 108 94 100 Z M118 96 C118 90 130 90 130 96 C130 104 118 104 118 96 Z M108 114 C108 110 116 110 116 114 C116 120 108 120 108 114 Z M70 122 C70 116 80 116 80 120 C80 128 70 128 70 122 Z M172 76 C172 72 178 72 178 76 C178 82 172 82 172 76 Z';
  const FERN = 'M214 176 C212 160 206 150 194 146 C204 144 212 150 214 158 C214 146 218 136 226 132 C224 144 220 150 218 162 C222 156 228 152 234 154 C228 160 222 166 220 176 Z';
  draw('der Dinosaurier', picture(
    pencil(path(FAR, { fill: P.leaf })),
    pen(path(FAR), path(DINO, { fill: 'paper' })),
    pencil(path(DINO, { fill: P.leaf }), path(PLATES, { fill: P.ochre })),
    pen(path(DINO), path(PLATES, thin), eye(204, 32), path('M218 40 C212 40 206 40 202 38', thin), path('M80 168 L80 176 M86 169 L86 176 M146 168 L146 176 M153 169 L153 176', fine)),
    pencil(path(FERN, { fill: P.brick })),
    pen(path(FERN, thin), ground(20, 232)),
  ));
}

// ====================================================================================
// What a dog does, and where animals are.

{
  // Barking: a dog up on its forelegs, muzzle raised, jaws wide, the sound going out.
  const DOG = 'M40 150 C36 120 56 104 76 98 C80 84 82 68 92 56 C100 46 114 46 122 52 L156 34 C164 32 166 42 160 46 L134 66 L158 74 C164 78 160 88 152 86 L124 82 C122 92 120 98 118 104 C122 122 120 146 118 168 C124 168 130 172 130 176 L104 176 L100 134 C98 148 92 160 84 166 C92 166 96 170 96 176 L56 176 C46 172 41 162 40 150 Z';
  const EAR = 'M96 56 C82 56 72 74 74 90 C80 98 90 92 94 82 C98 72 102 62 96 56 Z';
  const MOUTH = 'M160 46 L134 66 L158 74 C150 66 152 56 160 46 Z';
  draw('bellen', picture(
    pen(path('M46 156 C28 152 18 138 20 120 C26 118 32 134 48 142', { fill: 'paper' }), path(DOG, { fill: 'paper' })),
    pencil(path(DOG, { fill: P.camel })),
    pen(path(DOG), path(EAR, { fill: 'paper' }), path(MOUTH, { fill: 'paper' })),
    pencil(path(EAR, { fill: P.brown }), path('M136 66 C144 61 156 64 156 72 C150 74 142 70 136 66 Z', { fill: P.coral })),
    pen(path(EAR), path(MOUTH), circle(161, 39, 3, { 'stroke-width': 5 }), path('M108 56 C110 52 114 52 116 56', { 'stroke-width': 2.4 }),
      path('M56 176 C52 152 68 138 84 142 C92 144 98 150 98 156', thin), ground(20, 160)),
    pen(path('M176 42 C186 52 186 68 176 78 M190 32 C206 48 206 74 190 90 M204 22 C226 44 226 80 204 102', { 'stroke-width': 3 })),
  ));
}

{
  // Feeding (of an animal): a dog head down, muzzle in its bowl, crumbs flying.
  const DOG = 'M42 114 C50 100 80 94 110 98 C126 90 144 92 156 104 C172 112 184 126 190 140 C194 150 188 158 178 156 C168 156 158 152 150 146 C144 148 138 148 134 146 L132 170 C138 170 142 172 142 176 L118 176 L116 142 C102 146 90 144 78 140 C76 150 74 160 76 168 C82 168 86 172 86 176 L60 176 L58 146 C46 138 40 126 42 114 Z';
  const EAR = 'M146 102 C130 106 124 128 130 142 C138 150 148 142 152 130 C156 118 156 106 146 102 Z';
  const BOWL = 'M152 152 L214 152 L222 176 L144 176 Z';
  const RIM = 'M152 152 C152 144 214 144 214 152 C214 160 152 160 152 152 Z';
  draw('fressen', picture(
    pen(path('M46 114 C30 108 24 94 28 76 C36 76 36 94 52 102', { fill: 'paper' }), path(DOG, { fill: 'paper' })),
    pencil(path(DOG, { fill: P.camel })),
    pen(path(DOG), path(EAR, { fill: 'paper' }), eye(166, 128), path(RIM, { fill: 'paper' })),
    pencil(path(EAR, { fill: P.brown }), path(BOWL, { fill: P.sky }), path('M156 152 C158 142 168 140 172 146 C178 138 190 138 192 147 C200 142 208 146 210 152 C190 158 170 158 156 152 Z', { fill: P.brown })),
    pen(path(EAR), path(RIM), path(BOWL), path('M156 152 C158 142 168 140 172 146 C178 138 190 138 192 147 C200 142 208 146 210 152', { 'stroke-width': 2 }),
      path('M170 140 C172 150 184 152 190 142', { fill: 'paper', 'stroke-width': 2.6 }), ground(30, 230)),
    pencil(path('M198 130 L206 126 L208 134 L200 136 Z M214 144 L221 141 L222 148 L216 149 Z M210 114 L216 112 L217 119 L211 120 Z', { fill: P.brown })),
    pen(path('M198 130 L206 126 L208 134 L200 136 Z M214 144 L221 141 L222 148 L216 149 Z M210 114 L216 112 L217 119 L211 120 Z', thin)),
  ));
}

{
  // The animal shelter: a house of kennels, a dog looking out of one, a cat of the other,
  // both behind bars, a heart over the door.
  const HOUSE = 'M28 70 H212 V176 H28 Z';
  const ROOF = 'M16 72 L120 16 L224 72 Z';
  const HEART = 'M120 66 C100 54 100 38 110 36 C116 35 120 40 120 43 C120 40 124 35 130 36 C140 38 140 54 120 66 Z';
  const CAGES = 'M40 90 H112 V166 H40 Z M128 90 H200 V166 H128 Z';
  const DOG = 'M58 166 C58 146 62 138 66 134 C58 128 58 104 76 102 C94 104 94 128 86 134 C90 138 94 146 94 166 Z';
  const DEARS = 'M63 108 C50 108 48 128 56 134 C64 132 64 120 66 110 Z M89 108 C102 108 104 128 96 134 C88 132 88 120 86 110 Z';
  const CAT = 'M146 166 C146 150 148 142 154 136 C148 128 148 118 150 114 L148 100 L158 108 C162 107 166 107 170 108 L180 100 L178 114 C180 118 180 128 174 136 C180 142 182 150 182 166 Z';
  draw('das Tierheim', picture(
    pencil(path(ROOF, { fill: P.brick }), path(CAGES, { fill: P.graphite })),
    pen(path(HOUSE), path(ROOF), path(HEART, { fill: 'paper' }), path(CAGES), path(DOG, { fill: 'paper' }), path(DEARS, { fill: 'paper' }), path(CAT, { fill: 'paper' })),
    pencil(path(`${DOG} ${CAT} ${DEARS}`, { fill: P.camel }), path(HEART, { fill: P.brick })),
    pen(path(DOG), path(DEARS), path(CAT), path(HEART), eye(71, 116, 1.8), eye(82, 116, 1.8), ellipse(76, 124, 3, 2.2, { 'stroke-width': 2.4 }), eye(158, 118, 1.8), eye(170, 118, 1.8), path('M162 125 H166 L164 128 Z M152 126 L140 124 M176 126 L188 124', fine),
      path('M52 90 V166 M64 90 V166 M89 90 V166 M101 90 V166 M139 90 V166 M151 90 V166 M178 90 V166 M189 90 V166', { 'stroke-width': 2.2 }),
      path('M40 100 H112 M128 100 H200', thin), ground(10, 230)),
  ));
}

{
  // The zoo: an elephant and a giraffe behind the railing, a child in front of it with a
  // balloon, its back to us.
  const GIRAFFE = 'M118 176 L120 112 C122 98 130 90 136 88 L150 34 C152 22 164 18 176 26 L196 38 C198 46 190 50 182 46 L170 44 L160 94 C168 100 172 110 172 122 L172 176 Z';
  const SPOTS = 'M142 76 L152 74 L150 86 L142 86 Z M148 52 L156 54 L154 66 L146 64 Z M128 104 L140 102 L144 114 L132 118 Z M152 108 L164 112 L160 126 L150 122 Z M134 130 L148 128 L148 142 L136 142 Z M156 136 L166 138 L164 154 L156 150 Z';
  // the elephant faces us: two great ears, a domed head, the trunk hanging between
  const ELE = 'M46 92 C46 70 56 62 68 62 C80 62 90 70 90 92 L90 112 C90 128 78 138 78 154 C78 162 88 164 88 156 L96 156 C96 174 66 176 66 156 C66 142 58 134 54 126 C48 116 46 106 46 92 Z';
  const EARS = 'M50 80 C30 62 6 76 12 104 C16 130 38 138 52 118 Z M86 80 C106 62 130 76 124 104 C120 130 98 138 84 118 Z';
  const RAIL = 'M10 140 H230 M10 160 H230';
  const BARS = 'M16 132 V182 M40 132 V182 M64 132 V182 M88 132 V182 M112 132 V182 M136 132 V182 M160 132 V182 M184 132 V182 M228 132 V182';
  const SHIRT = 'M188 184 C186 158 192 146 204 146 C216 146 222 158 220 184 Z';
  draw('der Zoo', picture(
    pen(path(GIRAFFE, { fill: 'paper' }), path(EARS, { fill: 'paper' }), path(ELE, { fill: 'paper' })),
    pencil(path(GIRAFFE, { fill: P.ochre }), path(SPOTS, { fill: P.brown }), path(`${EARS} ${ELE}`, { fill: P.graphite })),
    pen(path(GIRAFFE), path(SPOTS, fine), eye(170, 32, 2.2), path('M154 22 L152 10 M166 21 L168 9', { 'stroke-width': 2.2 }), circle(152, 9, 2.4, { 'stroke-width': 2.4 }), circle(168, 9, 2.4, { 'stroke-width': 2.4 }), path('M152 28 L138 24 L150 37', thin), path('M190 45 L194 40', thin),
      path(ELE), eye(58, 96, 2.6), eye(78, 96, 2.6), path('M62 124 H72 M64 134 L74 133 M67 144 L77 142', thin),
      path('M54 118 C50 126 46 130 40 130 M82 118 C86 126 90 130 96 130', { 'stroke-width': 3 }),
      path(`${RAIL} ${BARS}`, { 'stroke-width': 3 }), path(SHIRT, { fill: 'paper' }), circle(204, 133, 13, { fill: 'paper' }), ellipse(216, 66, 14, 18, { fill: 'paper' })),
    pencil(path(SHIRT, { fill: P.ochre }), circle(204, 133, 13, { fill: P.brown }), ellipse(216, 66, 14, 18, { fill: P.ochre })),
    pen(path(SHIRT), circle(204, 133, 13), path('M198 128 C202 132 204 136 204 144 M210 126 C214 132 214 138 212 143', fine), ellipse(216, 66, 14, 18), path('M216 84 L213 88 H219 Z', thin),
      path('M216 88 C210 106 228 122 221 140 L220 152', thin), path('M218 156 C224 150 226 142 221 138', { 'stroke-width': 4 })),
  ));
}

{
  // The vet: white coat, the stethoscope's end held to a dog's chest, the dog sitting on
  // the steel table with a bandaged paw.
  const F = person(66, { skin: P.skin2, hair: 'bun', hairPencil: P.camel, garment: 'coat' },
    { right: [[100, 100], [138, 108]], hands: { right: true } });
  const DOG = 'M130 130 C126 112 134 98 148 92 C142 78 148 64 160 58 C174 52 190 62 192 74 L208 78 C216 84 212 96 202 96 L188 94 C186 100 182 104 178 106 C182 112 182 120 180 124 L196 122 C204 122 204 132 196 132 Z';
  const EAR = 'M162 62 C148 60 142 82 150 90 C160 92 166 76 168 68 Z';
  const BAND = 'M186 120 C196 118 206 122 204 128 C204 134 194 134 186 132 Z';
  draw('der Tierarzt', picture(
    ...layers3(F, { front: path('M59 62 L66 78 L73 62', fine) }),
    pen(rect(108, 132, 122, 9, { fill: 'paper' }), path('M118 141 V176 M220 141 V176 M118 162 H220', { 'stroke-width': 3 }), path(DOG, { fill: 'paper' })),
    pencil(rect(108, 132, 122, 9, { fill: P.sky }), path(DOG, { fill: P.camel }), path(EAR, { fill: P.camel }), circle(139, 109, 5, { fill: P.skin2 })),
    pen(path(DOG), path(EAR), eye(176, 70), circle(211, 80, 2.8, { 'stroke-width': 3 }), path('M204 90 C200 90 196 89 192 87', thin), path('M146 132 C144 118 154 110 164 116', thin),
      path(BAND, { fill: 'paper', 'stroke-width': 2.2 }), path('M190 121 L194 132 M196 121 L200 130', fine), rect(108, 132, 122, 9),
      path('M58 62 C46 92 78 106 96 98 C114 90 128 92 148 108', { 'stroke-width': 2 }), circle(151, 110, 6, { fill: 'paper', 'stroke-width': 2.4 }), circle(139, 109, 5, { 'stroke-width': 2.2 }),
      ground(30, 232)),
  ));
}

{
  // The farm: a red barn and its silo, the farmhouse, and in the yard before them a cow
  // and a hen.
  const BARN = 'M18 122 V62 L34 40 L60 28 L86 40 L102 62 V122 Z';
  const DOOR = 'M40 122 V80 H80 V122 Z';
  const SILO = 'M110 122 V42 C110 24 136 24 136 42 V122 Z';
  const HOUSE = 'M156 122 V80 H218 V122 Z';
  const ROOF = 'M148 82 L170 50 H204 L228 82 Z';
  const COW = 'M46 144 C58 136 90 140 108 138 C112 128 122 122 132 126 C140 130 146 142 142 150 C136 156 124 154 120 148 C116 154 114 160 112 164 L112 184 L102 184 L98 168 C86 172 72 172 62 168 L60 184 L50 184 L48 164 C40 158 40 148 46 144 Z';
  const PATCH = 'M58 142 C70 140 78 146 72 156 C64 162 54 154 58 142 Z M88 141 C98 140 104 150 96 156 C88 160 80 148 88 141 Z';
  const HEN = 'M170 172 C166 160 176 156 184 164 C190 162 190 150 198 148 C206 148 208 156 205 160 L212 163 L205 166 C204 178 196 182 186 182 C178 182 172 178 170 172 Z';
  draw('der Bauernhof', picture(
    pencil(path(BARN, { fill: P.brick }), path(SILO, { fill: P.graphite }), path(ROOF, { fill: P.brick })),
    pen(path(BARN), path('M14 66 L32 38 L60 24 L88 38 L106 66', { 'stroke-width': 3 }), path(DOOR, { fill: 'paper' }), path('M40 80 L80 122 M80 80 L40 122 M60 80 V122', thin), circle(60, 54, 9, { fill: 'paper', 'stroke-width': 2.2 }),
      path(SILO), path('M110 44 H136 M110 70 H136 M110 96 H136', fine), path(HOUSE), path(ROOF),
      path('M166 92 H182 V108 H166 Z M192 92 H208 V108 H192 Z M174 92 V108 M200 92 V108', thin), path('M192 50 V38 H202 V50', { 'stroke-width': 2.2 }),
      ground(8, 232, 122), path(COW, { fill: 'paper' }), path(HEN, { fill: 'paper' })),
    pencil(path(PATCH, { fill: P.brown }), path('M194 149 C192 140 202 140 202 149 Z', { fill: P.brick })),
    pen(path(COW), path(PATCH, fine), eye(128, 136, 2), path('M119 127 C114 122 114 116 118 114 M134 126 C138 120 144 118 146 119', { 'stroke-width': 2.2 }), circle(138, 148, 1.3, { 'stroke-width': 2 }),
      path('M46 146 C36 150 36 162 36 170', { 'stroke-width': 2.4 }), path('M36 170 C32 176 36 180 38 180 C42 176 40 172 36 170 Z', thin),
      path(HEN), eye(198, 156, 1.4), path('M194 149 C192 140 202 140 202 149', thin), path('M182 182 V188 M192 182 V188', { 'stroke-width': 2 }), ground(24, 224, 186)),
  ));
}

// ====================================================================================
// Plants.

{
  // The plant: broad leaves on their stalks out of a clay pot on its saucer, no flower.
  const POT = 'M84 128 H156 L146 176 H94 Z';
  const RIM = 'M78 118 H162 V130 H78 Z';
  const LEAVES = 'M112 92 C84 98 52 86 46 58 C74 52 104 66 112 92 Z M118 70 C100 52 100 24 120 12 C140 26 138 54 118 70 Z M128 94 C136 68 164 52 194 56 C190 84 160 100 128 94 Z M106 112 C86 120 62 116 52 100 C72 90 98 96 106 112 Z M134 114 C148 96 174 94 190 104 C178 122 154 124 134 114 Z';
  draw('die Pflanze', picture(
    pencil(shadow(120, 46, 176)),
    pen(path('M118 118 C118 98 118 84 118 68 M116 118 C116 106 114 98 110 90 M122 118 C122 108 124 100 130 92 M112 118 C112 114 108 112 104 111 M126 118 C128 114 130 113 136 113', { 'stroke-width': 3 })),
    pencil(path(LEAVES, { fill: P.leaf }), path(`${POT} ${RIM}`, { fill: P.brick })),
    pen(path(LEAVES), path('M112 92 C94 80 76 68 58 63 M118 70 C121 54 121 36 120 22 M128 94 C146 80 166 68 184 63 M106 112 C90 106 74 101 62 101 M134 114 C150 108 166 104 180 106', thin),
      path(POT), path(RIM)),
  ));
}

{
  // Grass: a thick clump of long blades, a meadow's edge, a snail going past.
  const BLADES = 'M30 176 C34 140 30 112 14 92 C40 104 50 132 52 154 C54 116 52 80 40 50 C68 74 76 116 74 148 C78 106 92 62 118 24 C114 70 104 116 100 150 C112 112 132 78 164 56 C146 92 130 126 126 156 C140 128 164 108 196 102 C174 122 162 148 158 176 Z';
  const SHELL = 'M178 164 C176 146 194 140 204 148 C214 158 208 172 194 172 C184 172 179 170 178 164 Z';
  draw('das Gras', picture(
    pencil(path(BLADES, { fill: P.leaf })),
    pen(path(BLADES), path('M10 176 C14 160 10 148 6 142 M24 176 C24 162 20 154 16 150 M164 176 C166 162 170 154 176 150', thin), path('M52 154 C50 164 50 170 52 176 M74 148 C72 160 72 168 74 176 M100 150 C98 162 96 170 96 176 M126 156 C124 164 122 170 122 176 M38 130 C42 146 42 160 42 170 M62 100 C66 126 64 150 64 170 M106 70 C100 100 88 134 86 170 M142 90 C130 116 114 146 110 170 M172 116 C158 132 144 154 140 172', thin)),
    pen(path('M168 176 C180 170 200 174 214 170 C216 162 216 154 220 150 C228 150 230 162 226 170 C222 176 214 178 204 178 H170 Z', { fill: 'paper' }), path(SHELL, { fill: 'paper' })),
    pencil(path(SHELL, { fill: P.camel })),
    pen(path(SHELL), path('M194 164 C188 164 186 156 192 154 C200 152 204 160 198 166', thin), path('M219 151 L214 138 M224 151 L230 139', { 'stroke-width': 2 }), circle(214, 137, 1.6, { 'stroke-width': 2.4 }), circle(230, 138, 1.6, { 'stroke-width': 2.4 }),
      ground(10, 232, 178)),
  ));
}

{
  // The sunflower: a great face of seeds ringed with petals, tall, with heart-shaped leaves.
  const cx = 120; const cy = 68;
  const at = (a: number, r: number) => `${Math.round((cx + r * Math.cos(a)) * 10) / 10} ${Math.round((cy + r * Math.sin(a)) * 10) / 10}`;
  let PETALS = '';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2; const w = 0.2;
    PETALS += `M${at(a - w, 31)} C${at(a - w * 1.15, 47)} ${at(a - w * 0.5, 55)} ${at(a, 61)} C${at(a + w * 0.5, 55)} ${at(a + w * 1.15, 47)} ${at(a + w, 31)} Z `;
  }
  const LEAVES = 'M119 154 C100 162 72 156 66 130 C88 122 112 132 119 154 Z M121 140 C132 116 156 112 176 120 C168 144 144 154 121 140 Z';
  draw('die Sonnenblume', picture(
    pen(path('M120 98 C118 126 122 150 120 180', { 'stroke-width': 5 })),
    pencil(path(LEAVES, { fill: P.leaf }), path(PETALS.trim(), { fill: P.ochre })),
    pen(path(LEAVES), path('M119 154 C104 146 90 138 76 134 M121 140 C136 134 150 128 166 124', thin), path(PETALS.trim(), { 'stroke-width': 2.2 }), circle(cx, cy, 32, { fill: 'paper' })),
    pencil(circle(cx, cy, 32, { fill: P.brown })),
    pen(circle(cx, cy, 32), path('M104 56 L136 88 M102 72 L122 92 M116 46 L142 72 M136 56 L104 88 M138 72 L118 92 M124 46 L98 72', fine), ground(72, 168, 180)),
  ));
}
