/* =========================================================
   Ilustraciones SVG de los productos, coloreadas por variante.
   Se generan en vivo: al cambiar de color se repinta el equipo.
   ========================================================= */

let __uid = 0;

function shade(hex, amt) {
  // amt: -1..1  (negativo oscurece, positivo aclara)
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
const isLight = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 165;
};

function defs(id, hex) {
  return `
  <defs>
    <linearGradient id="body${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${shade(hex, 0.22)}"/>
      <stop offset=".55" stop-color="${hex}"/>
      <stop offset="1" stop-color="${shade(hex, -0.35)}"/>
    </linearGradient>
    <linearGradient id="gloss${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity=".22"/>
      <stop offset=".35" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="screen${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${__wall[0]}"/>
      <stop offset=".5" stop-color="${__wall[1]}"/>
      <stop offset="1" stop-color="${__wall[2]}"/>
    </linearGradient>
    <radialGradient id="lens${id}" cx=".35" cy=".35" r=".7">
      <stop offset="0" stop-color="#4a5568"/>
      <stop offset=".45" stop-color="#11131a"/>
      <stop offset="1" stop-color="#000"/>
    </radialGradient>
    <linearGradient id="prism${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffd1a1"/><stop offset=".35" stop-color="#b8f0ff"/>
      <stop offset=".65" stop-color="#e4c2ff"/><stop offset="1" stop-color="#fff2b3"/>
    </linearGradient>
    <pattern id="tex${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="5" height="5" fill="none"/><line x1="0" y1="0" x2="0" y2="5" stroke="#fff" stroke-opacity=".07" stroke-width="1.6"/>
    </pattern>
    <filter id="sh${id}" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".45"/>
    </filter>
  </defs>`;
}

/* Lente con anillo metálico, vidrio oscuro, anillos internos y reflejos */
const lens = (id, x, y, r, ring) => `
  <circle cx="${x}" cy="${y}" r="${r + 4.5}" fill="${ring}"/>
  <circle cx="${x}" cy="${y}" r="${r + 4.5}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1"/>
  <circle cx="${x}" cy="${y}" r="${r}" fill="#050507"/>
  <circle cx="${x}" cy="${y}" r="${r * .78}" fill="url(#lens${id})"/>
  <circle cx="${x}" cy="${y}" r="${r * .78}" fill="none" stroke="#3a3d48" stroke-width="1.2"/>
  <circle cx="${x}" cy="${y}" r="${r * .42}" fill="#07080c" stroke="#262a36" stroke-width="1"/>
  <circle cx="${x + r * .18}" cy="${y + r * .2}" r="${r * .16}" fill="#5b4bd1" opacity=".35"/>
  <circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .2}" fill="#fff" opacity=".45"/>`;

/* Logos de marca en la posición real del respaldo (relieve en el tono del equipo) */
const APPLE_LOGO = 'M20 14 C14 10 4 12 4 25 C4 36 11 46 16 46 C18 46 19 45 20 45 C21 45 22 46 24 46 C29 46 36 36 36 30 C31 28 29 24 29 21 C29 17 31 15 33 14 C30 10 26 10 20 14 Z M20 12 C20 7 24 3 28 3 C28 8 24 12 20 12 Z';

function brandMark(p, hex, x = 100) {
  const ink = shade(hex, isLight(hex) ? -0.22 : 0.3);
  const word = (t, y, size, ls) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="700" font-size="${size}" letter-spacing="${ls}" fill="${ink}" opacity=".9">${t}</text>`;
  switch (p.brand) {
    case 'apple':   // manzana centrada, brillante sobre el acabado
      return `<path d="${APPLE_LOGO}" transform="translate(${x - 20} 176) scale(1)" fill="${shade(hex, isLight(hex) ? -0.12 : 0.22)}" stroke="#fff" stroke-opacity=".25" stroke-width=".8"/>`;
    case 'samsung': // wordmark SAMSUNG abajo
      return word('SAMSUNG', 352, 11, 2.4);
    case 'poco':    // POCO abajo
      return word('POCO', 356, 13, 3);
    case 'motorola':// emblema "batwing" centrado
      return `<g transform="translate(${x} 212)" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round" opacity=".9">
        <circle r="15"/><path d="M-10 7 L-5.5 -8 L0 3 L5.5 -8 L10 7"/></g>`;
    default:        // Redmi / Xiaomi
      return word(p.name.startsWith('Mi ') ? 'Xiaomi' : 'REDMI', 356, 12, 2.6);
  }
}

function phoneBack(id, hex, style, p = {}) {
  const ring = shade(hex, isLight(hex) ? -0.18 : 0.18);
  const mod = shade(hex, isLight(hex) ? -0.06 : 0.1);
  let cam = '';
  const flash = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff6d6" opacity=".85"/>`;
  const dark = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0b0b0e" stroke="${ring}" stroke-width="2"/>`;
  let texture = false;
  /* Diseños reales del módulo de cámaras (ver `style` en data.js) */
  switch (style) {
    case 'applePro': // iPhone 17/18 Pro: meseta de aluminio de lado a lado, 3 lentes en triángulo, flash y LiDAR a la derecha
      cam = `<path d="M10 43 A33 33 0 0 1 43 10 H157 A33 33 0 0 1 190 43 V124 Q190 134 180 134 H20 Q10 134 10 124 Z" fill="${mod}" stroke="${ring}" stroke-width="2"/>
        <rect x="20" y="20" width="104" height="104" rx="30" fill="${shade(hex, -0.12)}" opacity=".55"/>
        ${lens(id, 46, 46, 17, ring)}${lens(id, 46, 98, 17, ring)}${lens(id, 94, 72, 17, ring)}
        ${flash(160, 46, 7)}${dark(160, 96, 8)}<circle cx="138" cy="72" r="2.5" fill="#0b0b0e"/>`; break;
    case 'applePill': // iPhone 16/17: isla vertical tipo píldora con 2 lentes, flash por fuera
      cam = `<rect x="22" y="22" width="56" height="116" rx="28" fill="${mod}" stroke="${ring}" stroke-width="2"/>
        ${lens(id, 50, 52, 16, ring)}${lens(id, 50, 108, 16, ring)}
        ${flash(96, 48, 6)}<circle cx="96" cy="80" r="2.5" fill="#0b0b0e"/>`; break;
    case 'appleDiag': // iPhone 15: módulo cuadrado con 2 lentes en diagonal
      cam = `<rect x="22" y="22" width="100" height="100" rx="28" fill="${mod}" stroke="${ring}" stroke-width="2"/>
        ${lens(id, 50, 50, 17, ring)}${lens(id, 94, 94, 17, ring)}
        ${flash(96, 46, 6)}<circle cx="50" cy="96" r="2.5" fill="#0b0b0e"/>`; break;
    case 'samsung': // Galaxy S24+: 3 lentes alineadas verticalmente sin isla, flash al lado
      cam = `${lens(id, 42, 48, 15, ring)}${lens(id, 42, 94, 15, ring)}${lens(id, 42, 140, 15, ring)}
        ${flash(76, 48, 5)}`; break;
    case 'squircle4': // Redmi Note 15 Pro+: isla "squircle" con 4 elementos (2 cámaras, flash y láser)
      cam = `<rect x="20" y="20" width="116" height="116" rx="42" fill="${mod}" stroke="${ring}" stroke-width="3"/>
        <rect x="27" y="27" width="102" height="102" rx="36" fill="none" stroke="${ring}" stroke-width="1" opacity=".6"/>
        ${lens(id, 56, 56, 21, ring)}${lens(id, 56, 102, 15, ring)}
        ${dark(102, 56, 10)}${flash(102, 56, 4)}${dark(102, 102, 10)}`; break;
    case 'squircle3': // Redmi Note 14 Pro+: isla "squircle" con 3 cámaras y flash
      cam = `<rect x="20" y="20" width="116" height="116" rx="42" fill="${mod}" stroke="${ring}" stroke-width="3"/>
        ${lens(id, 56, 56, 21, ring)}${lens(id, 102, 56, 14, ring)}${lens(id, 56, 102, 14, ring)}
        ${flash(102, 102, 6)}`; break;
    case 'note17': // Redmi Note 17 / 17 Pro: isla compacta de metal en la esquina
      cam = `<rect x="22" y="22" width="68" height="122" rx="30" fill="${shade(hex, isLight(hex) ? -0.1 : 0.16)}" stroke="${shade(hex, 0.35)}" stroke-width="3"/>
        ${lens(id, 56, 56, 18, ring)}${lens(id, 56, 110, 15, ring)}
        ${flash(110, 44, 6)}`; break;
    case 'ring': // Redmi A7 Pro: anillo prismático alrededor de la cámara
      cam = `<circle cx="66" cy="68" r="46" fill="${mod}"/>
        <circle cx="66" cy="68" r="40" fill="none" stroke="url(#prism${id})" stroke-width="6"/>
        ${lens(id, 66, 68, 20, ring)}
        ${flash(132, 40, 6)}`; break;
    case 'pocoX8': // POCO X8 Pro: sin isla, solo un contorno alrededor de 2 cámaras y flash; anillos con acento rojo
      cam = `<rect x="22" y="22" width="60" height="160" rx="30" fill="none" stroke="${ring}" stroke-width="2.5"/>
        ${lens(id, 52, 56, 18, '#d8372b')}${lens(id, 52, 112, 15, '#d8372b')}
        ${flash(52, 158, 6)}`; break;
    case 'pocoM8': // POCO M8 Pro: deco tipo "cráter flotante"
      cam = `<rect x="20" y="20" width="108" height="108" rx="40" fill="${mod}" stroke="${ring}" stroke-width="2"/>
        <circle cx="56" cy="56" r="30" fill="${shade(hex, isLight(hex) ? -0.12 : 0.08)}" stroke="${ring}" stroke-width="2"/>
        ${lens(id, 56, 56, 20, ring)}${lens(id, 56, 104, 12, ring)}
        ${flash(102, 52, 6)}`; break;
    case 'square': // POCO C85: módulo cuadrado de vidrio en la esquina superior izquierda
      cam = `<rect x="22" y="22" width="88" height="88" rx="22" fill="#0e0e12" opacity=".88" stroke="${ring}" stroke-width="2"/>
        ${lens(id, 50, 50, 18, '#2a2a30')}${lens(id, 50, 88, 9, '#2a2a30')}
        ${flash(86, 50, 6)}`; break;
    case 'moto': // Edge 70 Fusion: isla cuadrada de otro material + 3 cámaras, respaldo con textura
      texture = true;
      cam = `<rect x="20" y="20" width="104" height="104" rx="30" fill="${shade(hex, isLight(hex) ? -0.14 : -0.2)}" stroke="${ring}" stroke-width="2"/>
        ${lens(id, 50, 50, 18, ring)}${lens(id, 96, 50, 14, ring)}${lens(id, 50, 96, 14, ring)}
        ${flash(96, 96, 6)}`; break;
    case 'motoG': // Moto G17 Power: isla vertical con 2 cámaras y flash, cuero vegano
      texture = true;
      cam = `<rect x="22" y="22" width="60" height="146" rx="22" fill="${mod}" stroke="${ring}" stroke-width="2"/>
        ${lens(id, 52, 54, 18, ring)}${lens(id, 52, 106, 14, ring)}
        ${flash(52, 146, 6)}`; break;
    default:
      cam = `<rect x="22" y="22" width="100" height="100" rx="24" fill="${mod}" stroke="${ring}" stroke-width="2"/>
        ${lens(id, 50, 50, 15, ring)}${lens(id, 94, 50, 15, ring)}${lens(id, 50, 94, 12, ring)}
        ${flash(94, 94)}`;
  }
  return `
  <g filter="url(#sh${id})">
    <rect x="6" y="6" width="188" height="388" rx="36" fill="${shade(hex, -0.25)}"/>
    <rect x="10" y="10" width="180" height="380" rx="33" fill="url(#body${id})"/>
    ${texture ? `<rect x="10" y="10" width="180" height="380" rx="33" fill="url(#tex${id})"/>` : ''}
    <rect x="10" y="10" width="180" height="380" rx="33" fill="url(#gloss${id})"/>
    <rect x="7.5" y="7.5" width="185" height="385" rx="35" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/>
    <rect x="194" y="104" width="4" height="46" rx="2" fill="${shade(hex, -0.3)}"/>
    <rect x="194" y="164" width="4" height="30" rx="2" fill="${shade(hex, -0.3)}"/>
    ${p.brand === 'apple' ? `<rect x="194" y="236" width="4" height="26" rx="2" fill="${shade(hex, -0.4)}"/>` : ''}
    ${cam}
    ${brandMark(p, hex)}
  </g>`;
}

function phoneFront(id, hex, p = {}) {
  const apple = p.brand === 'apple';
  return `
  <g filter="url(#sh${id})">
    <rect x="6" y="6" width="188" height="388" rx="36" fill="${shade(hex, -0.2)}"/>
    <rect x="12" y="12" width="176" height="376" rx="30" fill="#050505"/>
    <rect x="18" y="18" width="164" height="364" rx="25" fill="url(#screen${id})"/>
    ${apple ? '<rect x="74" y="27" width="52" height="16" rx="8" fill="#050505"/>' : '<circle cx="100" cy="34" r="6" fill="#050505"/>'}
    <text x="100" y="118" text-anchor="middle" font-family="Inter,Arial" font-weight="300" font-size="54" fill="#fff">9:41</text>
    <text x="100" y="142" text-anchor="middle" font-family="Inter,Arial" font-size="12" fill="#fff" opacity=".8">sábado, 19 de diciembre</text>
    <text x="100" y="320" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="20" letter-spacing="4" fill="#fff" opacity=".9">YINTOR</text>
    <rect x="70" y="364" width="60" height="4" rx="2" fill="#fff" opacity=".7"/>
  </g>`;
}

const RENDER = {
  phone(id, hex, p) {
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g transform="translate(180 10) rotate(6 100 200) scale(.96)">${phoneFront(id, hex, p)}</g>
      <g transform="translate(30 30) rotate(-6 100 200)">${phoneBack(id, hex, p.style, p)}</g>
    </svg>`;
  },
  tablet(id, hex) {
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})" transform="translate(70 60) rotate(-8 150 160)">
        <rect x="0" y="0" width="300" height="210" rx="22" fill="url(#body${id})"/>
        <rect x="0" y="0" width="300" height="210" rx="22" fill="url(#gloss${id})"/>
        <rect x="18" y="18" width="70" height="70" rx="20" fill="${shade(hex, 0.1)}"/>
        ${lens(id, 53, 53, 16, shade(hex, -0.2))}
      </g>
      <g filter="url(#sh${id})" transform="translate(30 150) rotate(4 160 120)">
        <rect x="0" y="0" width="320" height="220" rx="22" fill="${shade(hex, -0.25)}"/>
        <rect x="9" y="9" width="302" height="202" rx="16" fill="#050505"/>
        <rect x="15" y="15" width="290" height="190" rx="12" fill="url(#screen${id})"/>
        <text x="160" y="105" text-anchor="middle" font-family="Inter,Arial" font-weight="300" font-size="44" fill="#fff">9:41</text>
        <text x="160" y="170" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="16" letter-spacing="4" fill="#fff" opacity=".9">YINTOR</text>
      </g>
    </svg>`;
  },
  laptop(id, hex) {
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})" transform="translate(20 80)">
        <rect x="40" y="0" width="280" height="190" rx="14" fill="url(#body${id})"/>
        <rect x="48" y="8" width="264" height="174" rx="8" fill="#050505"/>
        <rect x="54" y="14" width="252" height="162" rx="4" fill="url(#screen${id})"/>
        <rect x="165" y="8" width="30" height="8" rx="4" fill="#050505"/>
        <text x="180" y="105" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="22" letter-spacing="6" fill="#fff" opacity=".95">YINTOR</text>
        <path d="M0 196 H360 L348 222 Q346 228 338 228 H22 Q14 228 12 222 Z" fill="url(#body${id})"/>
        <rect x="0" y="190" width="360" height="8" rx="4" fill="${shade(hex, 0.25)}"/>
        <rect x="150" y="190" width="60" height="6" rx="3" fill="${shade(hex, -0.25)}"/>
      </g>
    </svg>`;
  },
  watch(id, hex) {
    const strap = shade(hex, -0.1);
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})">
        <rect x="140" y="20" width="120" height="130" rx="30" fill="${strap}"/>
        <rect x="140" y="290" width="120" height="130" rx="30" fill="${strap}"/>
        ${[50, 80, 110].map(y => `<rect x="190" y="${y + 270}" width="20" height="8" rx="4" fill="${shade(strap, -0.3)}"/>`).join('')}
        <rect x="100" y="110" width="200" height="220" rx="56" fill="url(#body${id})"/>
        <rect x="100" y="110" width="200" height="220" rx="56" fill="url(#gloss${id})"/>
        <rect x="114" y="124" width="172" height="192" rx="46" fill="#050505"/>
        <rect x="122" y="132" width="156" height="176" rx="40" fill="url(#screen${id})"/>
        <text x="200" y="215" text-anchor="middle" font-family="Inter,Arial" font-weight="300" font-size="46" fill="#fff">9:41</text>
        <text x="200" y="250" text-anchor="middle" font-family="Inter,Arial" font-size="13" fill="#fff" opacity=".85">♥ 72 · 8.412 pasos</text>
        <rect x="298" y="190" width="10" height="40" rx="5" fill="${shade(hex, -0.3)}"/>
      </g>
    </svg>`;
  },
  band(id, hex) {
    const strap = hex;
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})">
        <path d="M200 40 C 320 40 330 160 330 220 C 330 280 320 400 200 400 C 80 400 70 280 70 220 C 70 160 80 40 200 40 Z"
              fill="none" stroke="${shade(strap, -0.05)}" stroke-width="46"/>
        <path d="M200 40 C 320 40 330 160 330 220" fill="none" stroke="${shade(strap, 0.2)}" stroke-width="8" opacity=".5"/>
        <rect x="150" y="120" width="100" height="200" rx="50" fill="#0c0c0e" stroke="${shade('#888888', -0.2)}" stroke-width="4"/>
        <rect x="160" y="132" width="80" height="176" rx="40" fill="url(#screen${id})"/>
        <text x="200" y="210" text-anchor="middle" font-family="Inter,Arial" font-weight="300" font-size="30" fill="#fff">9:41</text>
        <text x="200" y="240" text-anchor="middle" font-family="Inter,Arial" font-size="12" fill="#fff" opacity=".85">♥ 72</text>
      </g>
    </svg>`;
  },
  buds(id, hex) {
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})">
        <rect x="80" y="180" width="240" height="170" rx="70" fill="url(#body${id})"/>
        <rect x="80" y="180" width="240" height="170" rx="70" fill="url(#gloss${id})"/>
        <line x1="86" y1="240" x2="314" y2="240" stroke="${shade(hex, -0.25)}" stroke-width="3"/>
        <circle cx="200" cy="290" r="5" fill="#ff7a00"/>
        <g transform="translate(110 60) rotate(-18)">
          <ellipse cx="40" cy="40" rx="38" ry="34" fill="url(#body${id})"/>
          <rect x="30" y="60" width="22" height="80" rx="11" fill="url(#body${id})"/>
          <circle cx="26" cy="34" r="12" fill="${shade(hex, -0.4)}"/>
        </g>
        <g transform="translate(210 50) rotate(18)">
          <ellipse cx="40" cy="40" rx="38" ry="34" fill="url(#body${id})"/>
          <rect x="30" y="60" width="22" height="80" rx="11" fill="url(#body${id})"/>
          <circle cx="54" cy="34" r="12" fill="${shade(hex, -0.4)}"/>
        </g>
      </g>
    </svg>`;
  },
  headphones(id, hex) {
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})">
        <path d="M80 260 C 80 90 320 90 320 260" fill="none" stroke="${shade(hex, -0.15)}" stroke-width="26" stroke-linecap="round"/>
        <path d="M90 250 C 90 110 310 110 310 250" fill="none" stroke="${shade(hex, 0.25)}" stroke-width="6" opacity=".5"/>
        <rect x="50" y="230" width="80" height="130" rx="40" fill="url(#body${id})"/>
        <rect x="270" y="230" width="80" height="130" rx="40" fill="url(#body${id})"/>
        <rect x="112" y="250" width="26" height="90" rx="13" fill="${shade(hex, -0.45)}"/>
        <rect x="262" y="250" width="26" height="90" rx="13" fill="${shade(hex, -0.45)}"/>
        <circle cx="90" cy="295" r="8" fill="#ff7a00"/>
      </g>
    </svg>`;
  },
  earpods(id, hex) {
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})">
        <path d="M130 150 C 130 260 200 250 200 300 C 200 250 270 260 270 150" fill="none" stroke="${shade(hex, -0.08)}" stroke-width="7"/>
        <path d="M200 300 C 200 350 160 360 200 410" fill="none" stroke="${shade(hex, -0.08)}" stroke-width="7"/>
        <rect x="186" y="230" width="28" height="56" rx="10" fill="url(#body${id})"/>
        <rect x="190" y="404" width="20" height="30" rx="5" fill="url(#body${id})"/>
        <rect x="195" y="425" width="10" height="14" rx="2" fill="#c9c9c9"/>
        <g transform="translate(90 50) rotate(-12)">
          <ellipse cx="40" cy="40" rx="40" ry="34" fill="url(#body${id})"/>
          <rect x="30" y="60" width="20" height="70" rx="10" fill="url(#body${id})"/>
          <ellipse cx="30" cy="36" rx="12" ry="6" fill="${shade(hex, -0.35)}"/>
        </g>
        <g transform="translate(230 50) rotate(12)">
          <ellipse cx="40" cy="40" rx="40" ry="34" fill="url(#body${id})"/>
          <rect x="30" y="60" width="20" height="70" rx="10" fill="url(#body${id})"/>
          <ellipse cx="50" cy="36" rx="12" ry="6" fill="${shade(hex, -0.35)}"/>
        </g>
      </g>
    </svg>`;
  },
  charger(id, hex, p) {
    const big = (p.watts || 20) >= 40;
    const s = big ? 1.12 : 0.92;
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})" transform="translate(200 230) scale(${s}) translate(-110 -120)">
        <rect x="70" y="-30" width="14" height="60" rx="4" fill="#bfc3c9"/>
        <rect x="136" y="-30" width="14" height="60" rx="4" fill="#bfc3c9"/>
        <rect x="0" y="20" width="220" height="220" rx="44" fill="url(#body${id})"/>
        <rect x="0" y="20" width="220" height="220" rx="44" fill="url(#gloss${id})"/>
        <rect x="80" y="110" width="60" height="22" rx="11" fill="${shade(hex, -0.55)}"/>
        <rect x="90" y="117" width="40" height="8" rx="4" fill="${shade(hex, -0.2)}"/>
        <text x="110" y="200" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="28" fill="${isLight(hex) ? '#555' : '#ddd'}">${p.watts || ''}W</text>
      </g>
    </svg>`;
  },
  cable(id, hex, p) {
    const tip = p.connector === 'lightning'
      ? `<rect x="-8" y="-40" width="16" height="34" rx="4" fill="#d6d6d6"/>`
      : `<rect x="-12" y="-36" width="24" height="30" rx="8" fill="#c9cdd3"/><rect x="-7" y="-30" width="14" height="5" rx="2" fill="#666"/>`;
    return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${defs(id, hex)}
      <g filter="url(#sh${id})">
        <path d="M110 90 C 110 200 330 160 300 250 C 270 340 90 260 110 340 C 120 380 200 380 290 360"
              fill="none" stroke="${shade(hex, -0.06)}" stroke-width="12" stroke-linecap="round"/>
        <path d="M110 90 C 110 200 330 160 300 250" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>
        <g transform="translate(110 90)"><rect x="-16" y="-10" width="32" height="44" rx="10" fill="url(#body${id})"/>${tip}</g>
        <g transform="translate(290 360) rotate(90)"><rect x="-16" y="-10" width="32" height="44" rx="10" fill="url(#body${id})"/>
          <rect x="-12" y="-36" width="24" height="30" rx="8" fill="#c9cdd3"/><rect x="-7" y="-30" width="14" height="5" rx="2" fill="#666"/></g>
      </g>
    </svg>`;
  },
};

/* Fondos de pantalla neutros: cada celular, tablet o portátil tiene uno distinto */
const WALLS = [
  ['#8a9bb0', '#4b5a6e', '#151b24'], // pizarra
  ['#d8cbb6', '#9c8b72', '#2a241c'], // arena
  ['#a9b8a2', '#6a7a66', '#1a2119'], // salvia
  ['#b9a8b8', '#7b6a7c', '#211a22'], // malva
  ['#9a9a9e', '#5c5c62', '#141416'], // grafito
  ['#9fb4b3', '#5f7675', '#152020'], // gris verdoso
  ['#bfb2a8', '#85776c', '#231d19'], // topo
  ['#aeb0c9', '#6f7290', '#191a26'], // lavanda gris
  ['#c9c6bf', '#8e8a82', '#22211e'], // piedra
  ['#b9c6cf', '#7a8b97', '#1b2329'], // niebla
  ['#c8aeaa', '#8b6f6b', '#241a19'], // rosa empolvado
  ['#b3b49a', '#76775e', '#1f2018'], // oliva gris
  ['#8c97b5', '#4d5775', '#121622'], // azul noche
  ['#b5aca0', '#7a7166', '#1e1b17'], // gris cálido
  ['#a3b6c2', '#657b88', '#141c22'], // azul salvia
  ['#a7a2b5', '#6b6679', '#1a1820'], // humo
];
let __wall = WALLS[0];
const __wallIdx = {};
function wallFor(product) {
  if (!(product.id in __wallIdx)) {
    const list = (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []).filter(x => ['phone', 'tablet', 'laptop'].includes(x.device));
    list.forEach((x, i) => { __wallIdx[x.id] = i % WALLS.length; });
    if (!(product.id in __wallIdx)) __wallIdx[product.id] = 0;
  }
  return WALLS[__wallIdx[product.id]];
}

function deviceSVG(product, colorKey) {
  const id = 'd' + (++__uid);
  __wall = wallFor(product);
  const hex = (COLORS[colorKey] || COLORS.negro).hex;
  return RENDER[product.device](id, hex, product);
}

/* Íconos lineales para categorías y UI */
const ICONS = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  tablet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M11 17h2"/></svg>',
  laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>',
  watch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="3.5"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 10v2l1.5 1"/></svg>',
  buds: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/></svg>',
  charger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 14H5z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v18M16 3v18M3 8h5M16 16h5"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>',
  transfer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/></svg>',
};
