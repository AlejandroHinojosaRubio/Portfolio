// Each layer is a closed outline in the mark's own coordinates. The SVG is
// also the lightweight preview and the fallback if WebGL isn't available.
const layer = (d, color, side = color, lift = 0) => ({ d, color, side, lift });
const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const square = (x, y, s) => `M${x} ${y}h${s}v${s}h-${s}Z`;

export const marks = {
  profile: {
    view: '0 0 473 300',
    depth: 54,
    bevel: 7,
    layers: [
      layer(
        'M0 300L119 14Q125 0 141 0H212L252 300H172L166 244H110L133 182H160L149 94L79 287Q74 300 57 300Z',
        '#9097eb',
        '#6468ba',
      ),
      layer(
        'M235 0H303L309 112H381L398 12Q401 0 414 0H473L429 285Q426 300 409 300H350L370 179H315L324 300H275Z',
        '#69bac7',
        '#437bb0',
      ),
    ],
  },
  harbiz: {
    view: '0 0 714 408',
    depth: 67,
    bevel: 4,
    layers: [
      'M0 173L44 172V264L72 263V172L116 169V404L72 407V307H44V408H0Z',
      'M136 401L165 161Q193 155 226 142L254 365L210 383L207 344L184 351L181 392ZM187 307L204 302L196 215Z',
      'M275 121L321 100C369 78 386 99 386 149Q386 201 364 221Q385 221 385 255L386 296L389 307L344 327Q341 322 341 299L341 258Q341 238 319 249V338L275 357ZM319 146V210Q342 201 342 185V155Q342 135 319 146Z',
      'M410 64L462 41Q518 16 518 80Q518 121 494 139Q521 140 521 179V209Q521 249 476 270L410 299ZM454 90V137Q474 130 474 114V97Q474 82 454 90ZM454 181V239Q477 230 477 215V190Q477 169 454 181Z',
      'M545 13L589 5V240L545 248Z',
      'M612 3L714 0V44L659 192L714 191V235L612 239V194L670 44L612 47Z',
    ].map((d, i) =>
      layer(d, '#fff8ff', ['#5544b8', '#7d4bac', '#a7508d', '#be5371', '#cc5658', '#d5614a'][i]),
    ),
  },
  rbi: {
    view: '0 0 396 264',
    depth: 53,
    bevel: 3,
    layers: [
      'M0 115L56 83V259H0Z',
      circle(97, 117, 34),
      'M144 32L199 0V89A90 90 0 1 1 144 173Z' + circle(234, 173, 34),
      'M340 115L396 83V259H340Z',
      circle(368, 50, 34),
    ].map((d) => layer(d, '#ee5149', '#b73335')),
  },
  eisi: {
    view: '0 0 224 224',
    depth: 39,
    bevel: 4,
    layers: [
      layer(square(0, 116, 108), '#36add1', '#3279ab'),
      layer(square(116, 0, 108), '#36add1', '#3279ab'),
      layer(square(116, 116, 108), '#bec8ce', '#8296ad'),
    ],
  },
  uoc: {
    view: '0 0 486 368',
    depth: 43,
    bevel: 3,
    layers: [
      layer('M0 0H486V368H0Z', '#3ce2ea', '#20b9d1'),
      layer(
        'M25 0H75V97Q75 136 106 136Q138 136 138 97V0H189V97Q189 181 106 181Q25 181 25 97Z',
        '#252b94',
        '#10197c',
        17,
      ),
      layer(
        'M204 115Q204 31 285 31Q368 31 368 115V167Q368 251 285 251Q204 251 204 167ZM254 115V167Q254 205 285 205Q317 205 317 167V115Q317 76 285 76Q254 76 254 115Z',
        '#252b94',
        '#10197c',
        17,
      ),
      layer(
        'M486 103V149Q433 139 433 185V237Q433 283 486 274V319Q383 332 383 237V185Q383 91 486 103Z',
        '#252b94',
        '#10197c',
        17,
      ),
    ],
  },
  sjo: {
    view: '0 0 300 300',
    depth: 28,
    bevel: 2,
    layers: [
      layer(circle(164, 145, 137), '#a22949', '#762040'),
      layer(
        'M1 128Q72 125 107 155Q143 131 210 141L211 271Q148 267 107 295Q65 267 7 276Z',
        '#fffaf2',
        '#525668',
        17,
      ),
      layer(
        'M157 2H249L226 74L292 48V143L225 120L250 188H154L180 119L112 143V48L180 73Z',
        '#fffaf2',
        '#525668',
        27,
      ),
    ],
  },
  sitnal: {
    view: '0 0 300 300',
    depth: 43,
    bevel: 5,
    layers: [
      layer(
        'M277 0L249 73H111Q80 73 80 96Q80 117 111 117H189Q293 117 293 207Q293 300 189 300H9L37 227H189Q218 227 218 205Q218 183 189 183H111Q7 183 7 93Q7 0 111 0Z',
        '#518ed8',
        '#3854ac',
      ),
      layer(circle(282, 94, 15), '#6ddab7', '#35a998'),
    ],
  },
  trackmania: {
    view: '0 0 306 300',
    depth: 39,
    bevel: 4,
    layers: [
      layer('M2 122L304 0L186 300L139 170Z', '#59b8bb', '#297990'),
      layer('M2 122L304 0L139 170Z', '#a0e2d3', '#59b8bb', 5),
    ],
  },
  sembat: {
    view: '0 0 324 300',
    depth: 36,
    bevel: 3,
    layers: [
      layer('M32 218L201 0Q163 119 189 218Z', '#459cba', '#2d647d'),
      layer('M206 60L298 218H213Z', '#fff8de', '#d8be89'),
      layer('M0 242H324L265 298H61Z', '#376689', '#284d6b'),
    ],
  },
  paddle: {
    view: '0 0 310 305',
    depth: 30,
    bevel: 4,
    layers: [
      layer(circle(155, 113, 113), '#ffb56f', '#e18553'),
      ...[168, 227].map((y) =>
        layer(
          `M0 ${y}Q37 ${y - 32} 98 ${y}T208 ${y}T310 ${y}V${y + 44}Q260 ${y + 12} 208 ${y + 44}T98 ${y + 44}T0 ${y + 44}Z`,
          '#6acbc5',
          '#328e9b',
          26,
        ),
      ),
    ],
  },
};

export function svgMark(id) {
  const { view, layers } = marks[id];
  return `<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${layers.map((l) => `<path d="${l.d}" fill="${l.color}" fill-rule="evenodd"/>`).join('')}</svg>`;
}
