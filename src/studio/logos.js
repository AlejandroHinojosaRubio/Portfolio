// Closed vector paths in each mark’s native coordinate system.
const marks = {
  profile: {
    view: '0 0 473 300',
    layers: [
      [
        'M0 300L119 14Q125 0 141 0H212L252 300H172L166 244H110L133 182H160L149 94L79 287Q74 300 57 300Z',
        '#6d74bf',
      ],
      [
        'M235 0H303L309 112H381L398 12Q401 0 414 0H473L429 285Q426 300 409 300H350L370 179H315L324 300H275Z',
        '#4498a6',
      ],
    ],
  },
  harbiz: {
    view: '0 0 714 408',
    layers: [
      ['M0 173L44 172V264L72 263V172L116 169V404L72 407V307H44V408H0Z', 'brand'],
      [
        'M136 401L165 161Q193 155 226 142L254 365L210 383L207 344L184 351L181 392ZM187 307L204 302L196 215Z',
        'brand',
      ],
      [
        'M275 121L321 100C369 78 386 99 386 149Q386 201 364 221Q385 221 385 255L386 296L389 307L344 327Q341 322 341 299L341 258Q341 238 319 249V338L275 357ZM319 146V210Q342 201 342 185V155Q342 135 319 146Z',
        'brand',
      ],
      [
        'M410 64L462 41Q518 16 518 80Q518 121 494 139Q521 140 521 179V209Q521 249 476 270L410 299ZM454 90V137Q474 130 474 114V97Q474 82 454 90ZM454 181V239Q477 230 477 215V190Q477 169 454 181Z',
        'brand',
      ],
      ['M545 13L589 5V240L545 248Z', 'brand'],
      ['M612 3L714 0V44L659 192L714 191V235L612 239V194L670 44L612 47Z', 'brand'],
    ],
  },
  rbi: {
    view: '0 0 396 264',
    layers: [
      ['M0 115L56 83V259H0Z', '#dc413a'],
      ['M63 117a34 34 0 1 0 68 0a34 34 0 1 0 -68 0Z', '#dc413a'],
      ['M144 32L199 0V89A90 90 0 1 1 144 173ZM200 173a34 34 0 1 0 68 0a34 34 0 1 0 -68 0Z', '#dc413a'],
      ['M340 115L396 83V259H340Z', '#dc413a'],
      ['M334 50a34 34 0 1 0 68 0a34 34 0 1 0 -68 0Z', '#dc413a'],
    ],
  },
  eisi: {
    view: '0 0 224 224',
    layers: [
      ['M0 116h108v108h-108Z', '#36add1'],
      ['M116 0h108v108h-108Z', '#36add1'],
      ['M116 116h108v108h-108Z', '#8a9cac'],
    ],
  },
  // The early roles share a symbol for wired and wireless networking.
  networks: {
    view: '0 0 360 300',
    layers: [
      ['M76 155H116V185A76 76 0 0 0 268 185V142H308V185A116 116 0 0 1 76 185Z', '#536cba'],
      ['M0 49Q96-36 192 49L170 74Q96 9 22 74Z', '#43adae'],
      ['M35 88Q96 34 157 88L135 113Q96 79 57 113Z', '#43adae'],
      ['M67 146a29 29 0 1 0 58 0a29 29 0 1 0 -58 0Z', '#536cba'],
      ['M230 8Q230 0 238 0H338Q346 0 346 8V107L317 145H259L230 107Z', '#46afbc'],
      ['M230 78H346V107L317 145H259L230 107Z', '#4384bd'],
      [
        'M245 0v42h9V0Z M256 0v42h9V0Z M267 0v42h9V0Z M278 0v42h9V0Z M289 0v42h9V0Z M300 0v42h9V0Z M311 0v42h9V0Z M322 0v42h9V0Z',
        '#ffedb9',
      ],
    ],
  },
  uoc: {
    view: '0 0 486 368',
    layers: [
      ['M0 0H486V368H0Z', '#33dbe7'],
      ['M25 0H75V97Q75 136 106 136Q138 136 138 97V0H189V97Q189 181 106 181Q25 181 25 97Z', '#252b94'],
      [
        'M204 115Q204 31 285 31Q368 31 368 115V167Q368 251 285 251Q204 251 204 167ZM254 115V167Q254 205 285 205Q317 205 317 167V115Q317 76 285 76Q254 76 254 115Z',
        '#252b94',
      ],
      [
        'M486 103V149Q433 139 433 185V237Q433 283 486 274V319Q383 332 383 237V185Q383 91 486 103Z',
        '#252b94',
      ],
    ],
  },
  sjo: {
    view: '0 0 300 300',
    layers: [
      ['M27 145a137 137 0 1 0 274 0a137 137 0 1 0 -274 0Z', '#a22949'],
      ['M1 128Q72 125 107 155Q143 131 210 141L211 271Q148 267 107 295Q65 267 7 276Z', '#fffcf8'],
      ['M157 2H249L226 74L292 48V143L225 120L250 188H154L180 119L112 143V48L180 73Z', '#fffcf8'],
    ],
  },
  sitnal: {
    view: '0 0 300 300',
    layers: [
      [
        'M277 0L249 73H111Q80 73 80 96Q80 117 111 117H189Q293 117 293 207Q293 300 189 300H9L37 227H189Q218 227 218 205Q218 183 189 183H111Q7 183 7 93Q7 0 111 0Z',
        '#518ed8',
      ],
      ['M267 94a15 15 0 1 0 30 0a15 15 0 1 0 -30 0Z', '#6ddab7'],
    ],
  },
  trackmania: {
    view: '0 0 306 300',
    layers: [
      ['M2 122L304 0L186 300L139 170Z', '#59b8bb'],
      ['M2 122L304 0L139 170Z', '#a0e2d3'],
    ],
  },
  sembat: {
    view: '0 0 324 300',
    layers: [
      ['M32 218L201 0Q163 119 189 218Z', '#459cba'],
      ['M206 60L298 218H213Z', '#fff8de'],
      ['M0 242H324L265 298H61Z', '#376689'],
    ],
  },
  paddle: {
    view: '0 0 310 305',
    layers: [
      ['M42 113a113 113 0 1 0 226 0a113 113 0 1 0 -226 0Z', '#ffb56f'],
      ['M0 168Q37 136 98 168T208 168T310 168V212Q260 180 208 212T98 212T0 212Z', '#6acbc5'],
      ['M0 227Q37 195 98 227T208 227T310 227V271Q260 239 208 271T98 271T0 271Z', '#6acbc5'],
    ],
  },
};

// Full marks and small navigation symbols share the same outlines.
export function svgMark(id, small = false) {
  const { view, layers } = marks[id];
  const gradientId = small ? 'harbiz-icon' : 'harbiz-wordmark';
  const gradient =
    id === 'harbiz'
      ? `
    <defs>
      <linearGradient id="${gradientId}" gradientUnits="userSpaceOnUse" x1="25" y1="115" x2="670" y2="290">
        <stop stop-color="#635bcc" />
        <stop offset=".48" stop-color="#aa568e" />
        <stop offset="1" stop-color="#eb6846" />
      </linearGradient>
    </defs>`
      : '';
  const paths = layers
    .map(([path, fill], i) => {
      const outline =
        id === 'sjo' && i ? 'stroke="#513947" stroke-width="4" stroke-linejoin="round"' : '';
      return `<path d="${path}" fill="${fill === 'brand' ? `url(#${gradientId})` : fill}" fill-rule="evenodd" ${outline}/>`;
    })
    .join('');
  const wordmark = id === 'eisi' && !small;
  const content = wordmark
    ? `<g transform="scale(.48)">${paths}</g><text x="121" y="106" font-size="134" font-weight="800" letter-spacing="-5" textLength="671" lengthAdjust="spacingAndGlyphs" fill="#229ec7">EISI <tspan fill="#7b8998">SOFT</tspan></text>`
    : paths;
  return `<svg viewBox="${wordmark ? '0 0 800 113' : view}" aria-hidden="true" focusable="false">${gradient}${content}</svg>`;
}
