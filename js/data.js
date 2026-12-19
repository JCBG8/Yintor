/* =========================================================
   Yintor · Catálogo de productos
   Fuente: Info_Yintor.txt (precios en COP).
   Los colores marcados con `ref: true` en el producto son
   referenciales (sujetos a inventario); los del iPhone 18 Pro Max
   vienen directamente de la lista de precios.
   ========================================================= */

const COLORS = {
  negro:     { name: 'Negro',            hex: '#1c1c21' },
  medianoche:{ name: 'Medianoche',       hex: '#22283a' },
  grafito:   { name: 'Grafito',          hex: '#3a3b40' },
  gris:      { name: 'Gris',             hex: '#7c7f86' },
  plata:     { name: 'Plata',            hex: '#d4d6da' },
  silver:    { name: 'Silver',           hex: '#dcdde0' },
  blanco:    { name: 'Blanco',           hex: '#f2f2f0' },
  estelar:   { name: 'Blanco estelar',   hex: '#ece5d8' },
  azul:      { name: 'Azul',             hex: '#2f5596' },
  azulCielo: { name: 'Azul cielo',       hex: '#a9c6e3' },
  azulNiebla:{ name: 'Azul niebla',      hex: '#9fb6cc' },
  ultramar:  { name: 'Ultramarino',      hex: '#5466c9' },
  verde:     { name: 'Verde',            hex: '#4f7a5e' },
  salvia:    { name: 'Salvia',           hex: '#b3bfa3' },
  menta:     { name: 'Verde menta',      hex: '#9fd6bf' },
  verdeAz:   { name: 'Verde azulado',    hex: '#6aa6a3' },
  morado:    { name: 'Morado',           hex: '#6d5aa8' },
  lavanda:   { name: 'Lavanda',          hex: '#c7b8e3' },
  violeta:   { name: 'Violeta',          hex: '#8d6fb5' },
  rosa:      { name: 'Rosa',             hex: '#efbfc8' },
  amarillo:  { name: 'Amarillo',         hex: '#f2c92e' },
  borgona:   { name: 'Borgoña',          hex: '#6b1f2e' },
  naranja:   { name: 'Naranja',          hex: '#ff7a00' },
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
  audio:      { name: 'Audio',       icon: 'buds',       desc: 'Audífonos inalámbricos y con cable.' },
  accesorios: { name: 'Accesorios',  icon: 'charger',    desc: 'Cargadores, adaptadores y cables.' },
};

const PAYMENT = 'Transferencia virtual o efectivo';

/* variant: { label, ram, storage, price, colors:[keys], colorPrice?:{key:price} } */
const PRODUCTS = [
  /* ---------------- XIAOMI ---------------- */
  { id: 'redmi-note-15-pro-plus', name: 'Redmi Note 15 Pro+', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'xiaomi', network: '5G', featured: true, ref: true,
    blurb: 'El tope de la línea Redmi Note: gran memoria, conectividad 5G y la mejor relación potencia/precio de Xiaomi.',
    variants: [
      { label: '12 + 512 GB', ram: 12, storage: 512, price: 1699900, colors: ['negro', 'azul', 'morado'] },
      { label: '8 + 256 GB',  ram: 8,  storage: 256, price: 1399900, colors: ['negro', 'azul', 'morado'] },
    ] },
  { id: 'redmi-note-14-pro-plus', name: 'Redmi Note 14 Pro+', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'xiaomi', network: '5G', ref: true,
    blurb: 'Gama media-alta 5G con excelente desempeño para el día a día y la fotografía.',
    variants: [ { label: '8 + 256 GB', ram: 8, storage: 256, price: 1049900, colors: ['negro', 'azulCielo', 'lavanda'] } ] },
  { id: 'redmi-note-17-pro', name: 'Redmi Note 17 Pro', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'xiaomi', network: '5G', featured: true, ref: true,
    blurb: 'La nueva generación Redmi Note Pro, 5G y hasta 512 GB de almacenamiento.',
    variants: [
      { label: '8 + 512 GB', ram: 8, storage: 512, price: 1349900, colors: ['negro', 'azul', 'menta'] },
      { label: '8 + 256 GB', ram: 8, storage: 256, price: 1149900, colors: ['negro', 'azul', 'menta'] },
    ] },
  { id: 'redmi-note-17', name: 'Redmi Note 17', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'xiaomi', network: '4G', ref: true,
    blurb: 'Equilibrio perfecto entre precio, batería y almacenamiento.',
    variants: [
      { label: '8 + 256 GB', ram: 8, storage: 256, price: 849900, colors: ['negro', 'azul', 'verde'] },
      { label: '6 + 256 GB', ram: 6, storage: 256, price: 799900, colors: ['negro', 'azul', 'verde'] },
    ] },
  { id: 'redmi-17', name: 'Redmi 17', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'xiaomi', network: '4G', ref: true,
    blurb: 'Gama de entrada con 256 GB para guardar todo sin preocuparte.',
    variants: [ { label: '6 + 256 GB', ram: 6, storage: 256, price: 649900, colors: ['negro', 'azul', 'verde'] } ] },
  { id: 'redmi-a7-pro', name: 'Redmi A7 Pro', brand: 'xiaomi', category: 'celulares', device: 'phone', style: 'xiaomi', network: '4G', ref: true,
    blurb: 'El más accesible del catálogo: ideal como primer smartphone.',
    variants: [ { label: '4 + 128 GB', ram: 4, storage: 128, price: 449900, colors: ['negro', 'azul', 'verde'] } ] },
  { id: 'redmi-pad-2-pro', name: 'Redmi Pad 2 Pro', brand: 'xiaomi', category: 'tablets', device: 'tablet', network: 'Wi-Fi', featured: true, ref: true,
    blurb: 'Tablet de pantalla amplia para clases, series y productividad.',
    variants: [ { label: 'Tablet', price: 999900, colors: ['gris', 'azul'] } ] },
  { id: 'redmi-watch-5-lite', name: 'Redmi Watch 5 Lite', brand: 'xiaomi', category: 'wearables', device: 'watch', ref: true,
    blurb: 'Reloj inteligente con pantalla grande, deportes y notificaciones.',
    variants: [ { label: 'Único', price: 179900, colors: ['negro', 'plata'] } ] },
  { id: 'mi-band-10', name: 'Mi Band 10', brand: 'xiaomi', category: 'wearables', device: 'band', ref: true,
    blurb: 'La banda más popular: sueño, actividad y frecuencia cardíaca.',
    variants: [ { label: 'Único', price: 169900, colors: ['negro', 'plata', 'rosa'] } ] },
  { id: 'redmi-buds-8-lite', name: 'Redmi Buds 8 Lite', brand: 'xiaomi', category: 'audio', device: 'buds', ref: true,
    blurb: 'Audífonos true wireless ligeros con estuche de carga.',
    variants: [ { label: 'Único', price: 89900, colors: ['negro', 'blanco'] } ] },
  { id: 'headphones-basic', name: 'HeadPhones Basic', brand: 'xiaomi', category: 'audio', device: 'headphones', ref: true,
    blurb: 'Audífonos básicos, cómodos y económicos.',
    variants: [ { label: 'Único', price: 29900, colors: ['negro', 'blanco'] } ] },

  /* ---------------- POCO ---------------- */
  { id: 'poco-x8-pro', name: 'POCO X8 Pro', brand: 'poco', category: 'celulares', device: 'phone', style: 'poco', network: '5G', featured: true, ref: true,
    blurb: 'Rendimiento de gama alta para juegos, con 12 GB de RAM y 512 GB.',
    variants: [ { label: '12 + 512 GB', ram: 12, storage: 512, price: 1599900, colors: ['negro', 'amarillo', 'verde'] } ] },
  { id: 'poco-m8-pro', name: 'POCO M8 Pro', brand: 'poco', category: 'celulares', device: 'phone', style: 'poco', network: '5G', ref: true,
    blurb: '5G y gran pantalla a un precio competitivo.',
    variants: [ { label: '8 + 256 GB', ram: 8, storage: 256, price: 1099900, colors: ['negro', 'azul', 'plata'] } ] },
  { id: 'poco-c85', name: 'POCO C85', brand: 'poco', category: 'celulares', device: 'phone', style: 'poco', network: '4G', ref: true,
    blurb: 'Batería de larga duración y 256 GB en la gama de entrada.',
    variants: [ { label: '8 + 256 GB', ram: 8, storage: 256, price: 599900, colors: ['negro', 'verde', 'morado'] } ] },

  /* ---------------- MOTOROLA ---------------- */
  { id: 'edge-70-fusion', name: 'Motorola Edge 70 Fusion', brand: 'motorola', category: 'celulares', device: 'phone', style: 'moto', network: '5G', featured: true, ref: true,
    blurb: 'Diseño premium con acabados suaves, pantalla curva y 5G.',
    variants: [
      { label: '12 + 256 GB', ram: 12, storage: 256, price: 1399900, colors: ['azul', 'verdeAz', 'grafito'] },
      { label: '8 + 256 GB',  ram: 8,  storage: 256, price: 1299900, colors: ['azul', 'verdeAz', 'grafito'] },
    ] },
  { id: 'moto-g17-power', name: 'Moto G17 Power', brand: 'motorola', category: 'celulares', device: 'phone', style: 'moto', network: '4G', ref: true,
    blurb: 'Autonomía "Power" para varios días con una sola carga.',
    variants: [ { label: '4 + 256 GB', ram: 4, storage: 256, price: 549900, colors: ['negro', 'azul', 'verde'] } ] },

  /* ---------------- SAMSUNG ---------------- */
  { id: 'galaxy-s24-plus', name: 'Galaxy S24+', brand: 'samsung', category: 'celulares', device: 'phone', style: 'samsung', network: '5G', featured: true, ref: true,
    blurb: 'Flagship Galaxy con Galaxy AI, pantalla QHD+ y cámaras de alto nivel.',
    variants: [ { label: '12 + 256 GB', ram: 12, storage: 256, price: 1999900, colors: ['negro', 'violeta', 'gris', 'amarillo'] } ] },
  { id: 'cargador-samsung-45w', name: 'Cargador Samsung 45W', brand: 'samsung', category: 'accesorios', device: 'charger', watts: 45, ref: true,
    blurb: 'Carga súper rápida 45W para equipos Galaxy compatibles.',
    variants: [ { label: '45W', price: 170000, colors: ['blanco', 'negro'] } ] },
  { id: 'cubo-samsung-25w', name: 'Cubo de carga Samsung 25W', brand: 'samsung', category: 'accesorios', device: 'charger', watts: 25, ref: true,
    blurb: 'Cubo de carga rápida 25W, compacto y seguro.',
    variants: [ { label: '25W', price: 60000, colors: ['blanco', 'negro'] } ] },

  /* ---------------- APPLE ---------------- */
  { id: 'iphone-18-pro-max', name: 'iPhone 18 Pro Max', brand: 'apple', category: 'celulares', device: 'phone', style: 'applePro', network: '5G', sim: 'eSIM', featured: true, ref: false,
    blurb: 'El iPhone más avanzado: pantalla más grande, sistema de cámaras Pro y versión eSIM.',
    variants: [
      { label: '512 GB', storage: 512, price: 5999900, colors: ['negro', 'azul'] },
      { label: '256 GB', storage: 256, price: 5099900, colors: ['silver', 'negro', 'borgona'], colorPrice: { borgona: 5200000 } },
    ] },
  { id: 'iphone-18-pro', name: 'iPhone 18 Pro', brand: 'apple', category: 'celulares', device: 'phone', style: 'applePro', network: '5G', sim: 'eSIM', featured: true, ref: false,
    blurb: 'Potencia Pro en un tamaño más compacto. Versión eSIM.',
    variants: [ { label: '256 GB', storage: 256, price: 4599900, colors: ['negro'] } ] },
  { id: 'iphone-17', name: 'iPhone 17', brand: 'apple', category: 'celulares', device: 'phone', style: 'apple', network: '5G', sim: 'eSIM', ref: true,
    blurb: 'El iPhone de la generación 17 con 256 GB de base. Versión eSIM.',
    variants: [ { label: '256 GB', storage: 256, price: 3299900, colors: ['negro', 'blanco', 'azulNiebla', 'lavanda', 'salvia'] } ] },
  { id: 'iphone-16', name: 'iPhone 16', brand: 'apple', category: 'celulares', device: 'phone', style: 'apple', network: '5G', sim: 'eSIM + SIM física', ref: true,
    blurb: 'Gran equilibrio entre precio y rendimiento. Admite eSIM y SIM física.',
    variants: [ { label: '128 GB', storage: 128, price: 2699900, colors: ['negro', 'blanco', 'rosa', 'verdeAz', 'ultramar'] } ] },
  { id: 'iphone-15', name: 'iPhone 15', brand: 'apple', category: 'celulares', device: 'phone', style: 'apple', network: '5G', sim: 'eSIM + SIM física', ref: true,
    blurb: 'La puerta de entrada al ecosistema iPhone con USB-C. eSIM y SIM física.',
    variants: [ { label: '128 GB', storage: 128, price: 2299900, colors: ['negro', 'azulCielo', 'menta', 'amarillo', 'rosa'] } ] },
  { id: 'macbook-pro-m4-pro', name: 'MacBook Pro 16" M4 Pro', brand: 'apple', category: 'laptops', device: 'laptop', featured: true, ref: true,
    blurb: 'Chip M4 Pro, 24 GB de memoria unificada y pantalla de 16 pulgadas para trabajo profesional.',
    variants: [ { label: '24 + 512 GB', ram: 24, storage: 512, price: 8999900, colors: ['negro', 'plata'] } ] },
  { id: 'macbook-air-m5', name: 'MacBook Air 13" M5', brand: 'apple', category: 'laptops', device: 'laptop', ref: true,
    blurb: 'Delgada, silenciosa y potente con el chip M5 y 16 GB de memoria unificada.',
    variants: [ { label: '16 + 512 GB', ram: 16, storage: 512, price: 4599900, colors: ['medianoche', 'plata', 'azulCielo', 'estelar'] } ] },
  { id: 'adaptador-apple-40w', name: 'Adaptador Apple USB-C 40W', brand: 'apple', category: 'accesorios', device: 'charger', watts: 40, ref: true,
    blurb: 'Adaptador de corriente USB-C de 40W (hasta 60W máx.).',
    variants: [ { label: '40W (máx. 60W)', price: 200000, colors: ['blanco'] } ] },
  { id: 'adaptador-apple-20w', name: 'Adaptador Apple USB-C 20W', brand: 'apple', category: 'accesorios', device: 'charger', watts: 20, ref: true,
    blurb: 'Adaptador USB-C de 20W para carga rápida del iPhone.',
    variants: [ { label: '20W', price: 120000, colors: ['blanco'] } ] },
  { id: 'earpods-lightning', name: 'EarPods Lightning', brand: 'apple', category: 'audio', device: 'earpods', ref: true,
    blurb: 'Audífonos con cable y conector Lightning, con control y micrófono.',
    variants: [ { label: 'Lightning', price: 99900, colors: ['blanco'] } ] },
  { id: 'cable-usb-c', name: 'Cable USB-C 1 m', brand: 'apple', category: 'accesorios', device: 'cable', connector: 'usbc', ref: true,
    blurb: 'Cable de carga y datos USB-C de 1 metro.',
    variants: [ { label: '1 m', price: 119900, colors: ['blanco'] } ] },
  { id: 'cable-lightning', name: 'Cable Lightning 1 m', brand: 'apple', category: 'accesorios', device: 'cable', connector: 'lightning', ref: true,
    blurb: 'Cable USB-C a Lightning de 1 metro.',
    variants: [ { label: '1 m', price: 119900, colors: ['blanco'] } ] },
];

/* ---------- helpers ---------- */
const priceOf = (variant, colorKey) =>
  (variant.colorPrice && variant.colorPrice[colorKey]) || variant.price;

const minPrice = (p) => Math.min(...p.variants.flatMap(v => v.colors.map(c => priceOf(v, c))));
const maxPrice = (p) => Math.max(...p.variants.flatMap(v => v.colors.map(c => priceOf(v, c))));
const allColors = (p) => [...new Set(p.variants.flatMap(v => v.colors))];

const fmtCOP = (n) => '$' + Math.round(n).toLocaleString('es-CO');
const fmtShort = (n) => n >= 950000 ? '$' + (n / 1e6).toLocaleString('es-CO', { maximumFractionDigits: 1 }) + ' M'
                                 : '$' + Math.round(n / 1e3) + ' mil';
