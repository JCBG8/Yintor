/* =========================================================
   Yintor · Catálogo de productos
   Fuente de precios: Info_Yintor.txt (COP).
   Colores y diseño (módulo de cámaras) consultados en las páginas
   oficiales (mi.com, apple.com, motorola, samsung) y reseñas (dic. 2026).
   `ref: true` = colores no confirmados oficialmente (referenciales).
   `style` = diseño real del módulo de cámaras usado por la ilustración.
   ========================================================= */

const COLORS = {
  /* genéricos */
  negro:       { name: 'Negro',              hex: '#1c1c21' },
  blanco:      { name: 'Blanco',             hex: '#f2f2f0' },
  azul:        { name: 'Azul',               hex: '#2f5596' },
  verde:       { name: 'Verde',              hex: '#4f7a5e' },
  morado:      { name: 'Morado',             hex: '#6d5aa8' },
  naranja:     { name: 'Naranja',            hex: '#f07a2a' },
  plata:       { name: 'Plata',              hex: '#d4d6da' },
  /* Xiaomi / Redmi */
  azulGlaciar: { name: 'Azul glaciar',       hex: '#a8c4dc' },
  mocha:       { name: 'Marrón moca',        hex: '#7a5a46' },
  aurora:      { name: 'Morado aurora',      hex: '#8a74c0' },
  azulEscarcha:{ name: 'Azul escarcha',      hex: '#b7cde0' },
  naranjaSat:  { name: 'Naranja satinado',   hex: '#e8823f' },
  azulCielo:   { name: 'Azul cielo',         hex: '#9fc4e6' },
  verdeCielo:  { name: 'Verde azulado',      hex: '#6fb3ad' },
  moradoCel:   { name: 'Morado celeste',     hex: '#9b8ccf' },
  grisGrafito: { name: 'Gris grafito',       hex: '#55585e' },
  lavanda:     { name: 'Morado lavanda',     hex: '#c4b6e0' },
  doradoClaro: { name: 'Dorado claro',       hex: '#d9c3a0' },
  plataGlaciar:{ name: 'Plata glaciar',      hex: '#cfd5da' },
  rosaMistico: { name: 'Rosa místico',       hex: '#e8b9c3' },
  /* POCO */
  verdeMenta:  { name: 'Verde menta',        hex: '#a6d8c2' },
  amarillo:    { name: 'Amarillo',           hex: '#f4cf2e' },
  /* Motorola (Pantone) */
  orientBlue:  { name: 'Pantone Orient Blue',     hex: '#433f90' },
  sportGreen:  { name: 'Pantone Sporting Green',  hex: '#138374' },
  blueSurf:    { name: 'Pantone Blue Surf',       hex: '#8ca8a4' },
  countryAir:  { name: 'Pantone Country Air',     hex: '#b9c8d3' },
  silhouette:  { name: 'Pantone Silhouette',      hex: '#3a3f4d' },
  alaskanBlue: { name: 'Pantone Alaskan Blue',    hex: '#a2bccd' },
  eveningBlue: { name: 'Pantone Evening Blue',    hex: '#2b3552' },
  /* Samsung */
  onyx:        { name: 'Onyx Black',         hex: '#26272b' },
  marbleGrey:  { name: 'Marble Grey',        hex: '#d6d5d1' },
  cobaltViolet:{ name: 'Cobalt Violet',      hex: '#574b7d' },
  amberYellow: { name: 'Amber Yellow',       hex: '#e8d79c' },
  /* Apple */
  ipNegro18:   { name: 'Negro',              hex: '#2c2e33' },
  ipAzul18:    { name: 'Azul (Glaciar)',     hex: '#b8cedc' },
  ipSilver18:  { name: 'Silver',             hex: '#e2e3e4' },
  ipBorgona18: { name: 'Borgoña (Cherry)',   hex: '#5b1b26' },
  ip17Negro:   { name: 'Negro',              hex: '#2b2b2e' },
  ip17Blanco:  { name: 'Blanco',             hex: '#f3f3ef' },
  ip17Niebla:  { name: 'Azul niebla',        hex: '#a8bccd' },
  ip17Lavanda: { name: 'Lavanda',            hex: '#cbbfe2' },
  ip17Salvia:  { name: 'Salvia',             hex: '#b9c3a7' },
  ip16Negro:   { name: 'Negro',              hex: '#3a3b3e' },
  ip16Blanco:  { name: 'Blanco',             hex: '#f5f5f1' },
  ip16Rosa:    { name: 'Rosa',               hex: '#f1c3cf' },
  ip16Verde:   { name: 'Verde azulado',      hex: '#9fcdc6' },
  ip16Ultra:   { name: 'Ultramarino',        hex: '#6a76d8' },
  ip15Negro:   { name: 'Negro',              hex: '#3c3f42' },
  ip15Azul:    { name: 'Azul',               hex: '#d3dfe7' },
  ip15Verde:   { name: 'Verde',              hex: '#cdd8c6' },
  ip15Amarillo:{ name: 'Amarillo',           hex: '#f2e5a6' },
  ip15Rosa:    { name: 'Rosa',               hex: '#ebcbd0' },
  spaceBlack:  { name: 'Negro espacial',     hex: '#2e2f32' },
  macPlata:    { name: 'Plata',              hex: '#d9dadc' },
  medianoche:  { name: 'Medianoche',         hex: '#2a3040' },
  estelar:     { name: 'Blanco estelar',     hex: '#ece4d6' },
  macCielo:    { name: 'Azul cielo',         hex: '#aac4dc' },
};

const BRANDS = {
  xiaomi:   { name: 'Xiaomi',   tagline: 'Redmi · Mi · Ecosistema AIoT', icon: '🚀' },
  poco:     { name: 'POCO',     tagline: 'Potencia para gamers',          icon: '⚡' },
  motorola: { name: 'Motorola', tagline: 'Diseño y autonomía',            icon: '🔥' },
  samsung:  { name: 'Samsung',  tagline: 'Galaxy y accesorios',           icon: '💎' },
  apple:    { name: 'Apple',    tagline: 'iPhone · Mac · Accesorios',     icon: '📱' },
};

const CATEGORIES = {
  celulares:  { name: 'Celulares',   icon: 'phone',      desc: 'Gama de entrada a premium, 4G y 5G.' },
  tablets:    { name: 'Tablets',     icon: 'tablet',     desc: 'Pantallas grandes para estudiar y crear.' },
  laptops:    { name: 'Portátiles',  icon: 'laptop',     desc: 'Rendimiento profesional y portabilidad.' },
  wearables:  { name: 'Wearables',   icon: 'watch',      desc: 'Relojes y bandas para tu día a día.' },
  audio:      { name: 'Audífonos',   icon: 'buds',       desc: 'Audífonos inalámbricos y con cable.' },
  accesorios: { name: 'Accesorios',  icon: 'charger',    desc: 'Cargadores, adaptadores y cables.' },
};

const PAYMENT = 'Transferencia virtual o efectivo';

/* variant: { label, ram, storage, price, colors:[keys], colorPrice?:{key:price} } */
const PRODUCTS = [
  /* ---------------- XIAOMI ---------------- */
  { id: 'redmi-note-15-pro-plus', name: 'Redmi Note 15 Pro+', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'squircle4', network: '5G', featured: true,
    blurb: 'Cámara principal de 200 MP, respaldo resistente y certificación IP68/IP69K. Isla de cámara "squircle" característica de la serie Pro+.',
    variants: [
      { label: '12 + 512 GB', ram: 12, storage: 512, price: 1699900, colors: ['negro', 'azulGlaciar', 'mocha'] },
      { label: '8 + 256 GB',  ram: 8,  storage: 256, price: 1399900, colors: ['negro', 'azulGlaciar', 'mocha'] },
    ] },
  { id: 'redmi-note-14-pro-plus', name: 'Redmi Note 14 Pro+', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'squircle3', network: '5G',
    blurb: 'Gama media-alta 5G con cámara de 200 MP y gran isla de cámara "squircle".',
    variants: [ { label: '8 + 256 GB', ram: 8, storage: 256, price: 1049900, colors: ['negro', 'aurora', 'azulEscarcha'] } ] },
  { id: 'redmi-note-17-pro', name: 'Redmi Note 17 Pro', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'note17', network: '5G', featured: true,
    blurb: 'Nuevo diseño con isla de cámara compacta de metal, batería de 8.340 mAh y carga de 67W.',
    variants: [
      { label: '8 + 512 GB', ram: 8, storage: 512, price: 1349900, colors: ['negro', 'naranjaSat', 'morado', 'azulCielo'] },
      { label: '8 + 256 GB', ram: 8, storage: 256, price: 1149900, colors: ['negro', 'naranjaSat', 'morado', 'azulCielo'] },
    ] },
  { id: 'redmi-note-17', name: 'Redmi Note 17', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'note17', network: '4G',
    blurb: 'Equilibrio perfecto entre precio, batería y almacenamiento, con el nuevo diseño de la serie 17.',
    variants: [
      { label: '8 + 256 GB', ram: 8, storage: 256, price: 849900, colors: ['negro', 'verdeCielo', 'moradoCel'] },
      { label: '6 + 256 GB', ram: 6, storage: 256, price: 799900, colors: ['negro', 'verdeCielo', 'moradoCel'] },
    ] },
  { id: 'redmi-17', name: 'Redmi 17', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'note17', network: '4G', ref: true,
    blurb: 'Gama de entrada con 256 GB, NFC y lector de huellas lateral.',
    variants: [ { label: '6 + 256 GB', ram: 6, storage: 256, price: 649900, colors: ['negro', 'azul', 'verde'] } ] },
  { id: 'redmi-a7-pro', name: 'Redmi A7 Pro', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'ring', network: '4G',
    blurb: 'El más accesible del catálogo, con anillo prismático alrededor de la cámara y colores inspirados en la naturaleza.',
    variants: [ { label: '4 + 128 GB', ram: 4, storage: 128, price: 449900, colors: ['negro', 'azul', 'verde', 'naranja'] } ] },
  { id: 'redmi-pad-2-pro', name: 'Redmi Pad 2 Pro', brand: 'xiaomi', category: 'tablets', device: 'tablet', network: 'Wi-Fi', featured: true,
    blurb: 'Pantalla de 12,1" a 120 Hz, cuerpo unibody de metal y batería de 12.000 mAh.',
    variants: [ { label: 'Tablet', price: 999900, colors: ['grisGrafito', 'plata', 'lavanda'] } ] },
  { id: 'redmi-watch-5-lite', name: 'Redmi Watch 5 Lite', brand: 'xiaomi', category: 'wearables', device: 'watch',
    blurb: 'Reloj inteligente con pantalla grande, deportes y notificaciones.',
    variants: [ { label: 'Único', price: 179900, colors: ['negro', 'doradoClaro'] } ] },
  { id: 'mi-band-10', name: 'Mi Band 10', brand: 'xiaomi', category: 'wearables', device: 'band',
    blurb: 'Xiaomi Smart Band 10: sueño, actividad y frecuencia cardíaca en una banda ligera.',
    variants: [ { label: 'Único', price: 169900, colors: ['negro', 'plataGlaciar', 'rosaMistico'] } ] },
  { id: 'redmi-buds-8-lite', name: 'Redmi Buds 8 Lite', brand: 'xiaomi', category: 'audio', device: 'buds', ref: true,
    blurb: 'Audífonos true wireless con cancelación de ruido de hasta 42 dB y doble micrófono.',
    variants: [ { label: 'Único', price: 89900, colors: ['negro', 'blanco'] } ] },
  { id: 'headphones-basic', name: 'HeadPhones Basic', brand: 'xiaomi', category: 'audio', device: 'headphones', ref: true,
    blurb: 'Audífonos básicos, cómodos y económicos.',
    variants: [ { label: 'Único', price: 34900, colors: ['negro', 'blanco'] } ] },

  /* ---------------- POCO ---------------- */
  { id: 'poco-x8-pro', name: 'POCO X8 Pro', brand: 'poco', category: 'celulares', device: 'phone', style: 'pocoX8', network: '5G', featured: true,
    blurb: 'Marco de aluminio y respaldo de vidrio, cámara de 50 MP con OIS y 12 GB de RAM.',
    variants: [ { label: '12 + 512 GB', ram: 12, storage: 512, price: 1599900, colors: ['negro', 'verdeMenta', 'blanco', 'amarillo'] } ] },
  { id: 'poco-m8-pro', name: 'POCO M8 Pro', brand: 'poco', category: 'celulares', device: 'phone', style: 'pocoM8', network: '5G',
    blurb: 'Diseño curvo en pantalla y respaldo, cámara de 50 MP con OIS y 5G.',
    variants: [ { label: '8 + 256 GB', ram: 8, storage: 256, price: 1099900, colors: ['negro', 'plata', 'verde'] } ] },
  { id: 'poco-c85', name: 'POCO C85', brand: 'poco', category: 'celulares', device: 'phone', style: 'square', network: '4G',
    blurb: 'Batería de 6.000 mAh, pantalla de 6,9" a 120 Hz y acabado inspirado en la aurora boreal.',
    variants: [ { label: '8 + 256 GB', ram: 8, storage: 256, price: 599900, colors: ['negro', 'morado', 'verde'] } ] },

  /* ---------------- MOTOROLA ---------------- */
  { id: 'edge-70-fusion', name: 'Motorola Edge 70 Fusion', brand: 'motorola', category: 'celulares', device: 'phone', style: 'moto', network: '5G', featured: true,
    blurb: 'Pantalla curva de 144 Hz, batería de 5.200 mAh, IP69 y acabados Pantone con textura inspirada en nylon y lino.',
    variants: [
      { label: '12 + 256 GB', ram: 12, storage: 256, price: 1399900, colors: ['orientBlue', 'sportGreen', 'blueSurf', 'countryAir', 'silhouette'] },
      { label: '8 + 256 GB',  ram: 8,  storage: 256, price: 1299900, colors: ['orientBlue', 'sportGreen', 'blueSurf', 'countryAir', 'silhouette'] },
    ] },
  { id: 'moto-g17-power', name: 'Moto G17 Power', brand: 'motorola', category: 'celulares', device: 'phone', style: 'motoG', network: '4G',
    blurb: 'Autonomía "Power" para varios días, respaldo en cuero vegano y cámara de 50 MP.',
    variants: [ { label: '4 + 256 GB', ram: 4, storage: 256, price: 549900, colors: ['alaskanBlue', 'eveningBlue'] } ] },

  /* ---------------- SAMSUNG ---------------- */
  { id: 'galaxy-s24-plus', name: 'Galaxy S24+', brand: 'samsung', category: 'celulares', device: 'phone', style: 'samsung', network: '5G', featured: true,
    blurb: 'Flagship Galaxy con Galaxy AI, pantalla QHD+ y tres cámaras traseras alineadas.',
    variants: [ { label: '12 + 256 GB', ram: 12, storage: 256, price: 2199900, colors: ['onyx', 'marbleGrey', 'cobaltViolet', 'amberYellow'] } ] },
  { id: 'cargador-samsung-45w', name: 'Cargador Samsung 45W', brand: 'samsung', category: 'accesorios', device: 'charger', watts: 45,
    blurb: 'Carga súper rápida 45W para equipos Galaxy compatibles.',
    variants: [ { label: '45W', price: 185000, colors: ['blanco', 'negro'] } ] },
  { id: 'cubo-samsung-25w', name: 'Cubo de carga Samsung 25W', brand: 'samsung', category: 'accesorios', device: 'charger', watts: 25,
    blurb: 'Cubo de carga rápida 25W, compacto y seguro.',
    variants: [ { label: '25W', price: 60000, colors: ['blanco', 'negro'] } ] },

  /* ---------------- APPLE ---------------- */
  { id: 'iphone-18-pro-max', name: 'iPhone 18 Pro Max', brand: 'apple', category: 'celulares', device: 'phone', style: 'applePro', network: '5G', sim: 'eSIM', featured: true,
    blurb: 'El iPhone más avanzado: meseta de cámaras Pro de lado a lado, pantalla más grande y versión eSIM.',
    variants: [
      { label: '512 GB', storage: 512, price: 5999900, colors: ['ipNegro18', 'ipAzul18'] },
      { label: '256 GB', storage: 256, price: 5099900, colors: ['ipSilver18', 'ipNegro18', 'ipBorgona18'], colorPrice: { ipBorgona18: 5200000 } },
    ] },
  { id: 'iphone-18-pro', name: 'iPhone 18 Pro', brand: 'apple', category: 'celulares', device: 'phone', style: 'applePro', network: '5G', sim: 'eSIM', featured: true,
    blurb: 'Potencia Pro en un tamaño más compacto. Versión eSIM.',
    variants: [ { label: '256 GB', storage: 256, price: 4599900, colors: ['ipNegro18'] } ] },
  { id: 'iphone-17', name: 'iPhone 17', brand: 'apple', category: 'celulares', device: 'phone', style: 'applePill', network: '5G', sim: 'eSIM',
    blurb: 'El iPhone de la generación 17 con 256 GB de base y cámaras en isla vertical. Versión eSIM.',
    variants: [ { label: '256 GB', storage: 256, price: 3299900, colors: ['ip17Negro', 'ip17Blanco', 'ip17Niebla', 'ip17Lavanda', 'ip17Salvia'] } ] },
  { id: 'iphone-16', name: 'iPhone 16', brand: 'apple', category: 'celulares', device: 'phone', style: 'applePill', network: '5G', sim: 'eSIM + SIM física',
    blurb: 'Gran equilibrio entre precio y rendimiento, con cámaras en isla vertical. Admite eSIM y SIM física.',
    variants: [ { label: '128 GB', storage: 128, price: 2699900, colors: ['ip16Negro', 'ip16Blanco', 'ip16Rosa', 'ip16Verde', 'ip16Ultra'] } ] },
  { id: 'iphone-15', name: 'iPhone 15', brand: 'apple', category: 'celulares', device: 'phone', style: 'appleDiag', network: '5G', sim: 'eSIM + SIM física',
    blurb: 'La puerta de entrada al ecosistema iPhone con USB-C y vidrio esmerilado. eSIM y SIM física.',
    variants: [ { label: '128 GB', storage: 128, price: 2299900, colors: ['ip15Negro', 'ip15Azul', 'ip15Verde', 'ip15Amarillo', 'ip15Rosa'] } ] },
  { id: 'macbook-pro-m4-pro', name: 'MacBook Pro 16" M4 Pro', brand: 'apple', category: 'laptops', device: 'laptop', featured: true,
    blurb: 'Chip M4 Pro, 24 GB de memoria unificada y pantalla Liquid Retina XDR de 16 pulgadas.',
    variants: [ { label: '24 + 512 GB', ram: 24, storage: 512, price: 9299900, colors: ['spaceBlack', 'macPlata'] } ] },
  { id: 'macbook-air-m5', name: 'MacBook Air 13" M5', brand: 'apple', category: 'laptops', device: 'laptop',
    blurb: 'Delgada, silenciosa y potente con el chip M5 y 16 GB de memoria unificada.',
    variants: [ { label: '16 + 512 GB', ram: 16, storage: 512, price: 4599900, colors: ['macCielo', 'plata', 'estelar', 'medianoche'] } ] },
  { id: 'adaptador-apple-40w', name: 'Adaptador Apple USB-C 40W', brand: 'apple', category: 'accesorios', device: 'charger', watts: 40,
    blurb: 'Adaptador de corriente USB-C de 40W (hasta 60W máx.).',
    variants: [ { label: '40W (máx. 60W)', price: 200000, colors: ['blanco'] } ] },
  { id: 'adaptador-apple-20w', name: 'Adaptador Apple USB-C 20W', brand: 'apple', category: 'accesorios', device: 'charger', watts: 20,
    blurb: 'Adaptador USB-C de 20W para carga rápida del iPhone.',
    variants: [ { label: '20W', price: 120000, colors: ['blanco'] } ] },
  { id: 'earpods-lightning', name: 'EarPods Lightning', brand: 'apple', category: 'audio', device: 'earpods',
    blurb: 'Audífonos con cable y conector Lightning, con control y micrófono.',
    variants: [ { label: 'Lightning', price: 99900, colors: ['blanco'] } ] },
  { id: 'cable-usb-c', name: 'Cable USB-C 1 m', brand: 'apple', category: 'accesorios', device: 'cable', connector: 'usbc',
    blurb: 'Cable de carga y datos USB-C de 1 metro.',
    variants: [ { label: '1 m', price: 129900, colors: ['blanco'] } ] },
  { id: 'cable-lightning', name: 'Cable Lightning 1 m', brand: 'apple', category: 'accesorios', device: 'cable', connector: 'lightning',
    blurb: 'Cable USB-C a Lightning de 1 metro.',
    variants: [ { label: '1 m', price: 129900, colors: ['blanco'] } ] },
];

/* ---------- helpers ---------- */
const priceOf = (variant, colorKey) =>
  (variant.colorPrice && variant.colorPrice[colorKey]) || variant.price;

/* Precio base (promedio del mercado) de una versión, si tiene descuento — ver js/pricing.js */
const baseOf = (variant) => variant.base || 0;
const discOf = (variant, colorKey) => { const b = baseOf(variant); return b ? Math.round((1 - priceOf(variant, colorKey) / b) * 100) : 0; };

const minPrice = (p) => Math.min(...p.variants.flatMap(v => v.colors.map(c => priceOf(v, c))));
const maxPrice = (p) => Math.max(...p.variants.flatMap(v => v.colors.map(c => priceOf(v, c))));
const allColors = (p) => [...new Set(p.variants.flatMap(v => v.colors))];

const fmtCOP = (n) => '$' + Math.round(n).toLocaleString('es-CO');
const fmtShort = (n) => n >= 950000 ? '$' + (n / 1e6).toLocaleString('es-CO', { maximumFractionDigits: 1 }) + ' M'
                                 : '$' + Math.round(n / 1e3) + ' mil';
