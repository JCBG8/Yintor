/* Yintor — Cotización de precios (estudio de mercado en Colombia, consultado el 19-dic-2026).
   Para cada versión se buscó el precio de contado del mismo equipo NUEVO en las tiendas oficiales y en tiendas
   colombianas reconocidas. No se usaron precios con tarjeta propia de la tienda (Tarjeta Alkosto, CMR), ni equipos
   reacondicionados, combos o accesorios genéricos. En Éxito y Falabella (con vendedores del marketplace) se tomó la
   mediana de las ofertas disponibles. Ktronix y Alkosto son de la misma empresa y tienen el mismo precio: cuentan una vez.

   Regla de precio:
     · Precio base     = promedio de los precios encontrados.
     · Descuento       = la mitad de la diferencia entre el precio base y el precio de Yintor (Info_Yintor.txt).
     · Precio a pagar  = precio base − descuento  (queda justo en la mitad entre el mercado y el precio de Yintor).
   Si no se encontró el equipo nuevo a la venta, o el mercado está por debajo del precio de Yintor, se mantiene el
   precio de Yintor sin descuento. */
(function () {
  const S = {
    mi: 'Xiaomi Colombia (tienda oficial)', moto: 'Motorola Colombia (tienda oficial)', sam: 'Samsung Colombia (tienda oficial)',
    mc: 'Mac Center (Apple Premium Partner)', kt: 'Ktronix / Alkosto', ex: 'Éxito', fa: 'Falabella',
  };
  /* MARKET[id][etiqueta de la versión] = [[tienda, precio], ...] */
  const MARKET = {
    'redmi-note-15-pro-plus': { '12 + 512 GB': [['mi', 2299900], ['ex', 1917900]], '8 + 256 GB': [['ex', 1588890]] },
    'redmi-note-14-pro-plus': { '8 + 256 GB': [['mi', 1499900], ['ex', 1284452]] },
    'redmi-note-17-pro': { '8 + 512 GB': [['mi', 1999900], ['kt', 1999050], ['ex', 1359900], ['fa', 1419900]], '8 + 256 GB': [['ex', 1169900], ['fa', 1239900]] },
    'redmi-note-17': { '8 + 256 GB': [['ex', 889900], ['fa', 967450]], '6 + 256 GB': [['mi', 999900], ['kt', 869050], ['ex', 899900], ['fa', 879900]] },
    'redmi-17': { '6 + 256 GB': [['mi', 849900], ['kt', 799050], ['ex', 748900], ['fa', 830900]] },
    'redmi-a7-pro': { '4 + 128 GB': [['mi', 499900], ['kt', 469050], ['ex', 509900], ['fa', 534900]] },
    'redmi-pad-2-pro': { 'Tablet': [['mi', 1049900], ['fa', 1049900]] },
    'redmi-watch-5-lite': { 'Único': [['mi', 249900], ['ex', 229504], ['fa', 264902]] },
    'mi-band-10': { 'Único': [['mi', 259900], ['kt', 181900], ['ex', 202452], ['fa', 214450]] },
    'redmi-buds-8-lite': { 'Único': [['mi', 129900], ['kt', 121400], ['ex', 119400]] },
    'poco-x8-pro': { '12 + 512 GB': [['mi', 1799900], ['ex', 1761445], ['fa', 2088950]] },
    'poco-m8-pro': { '8 + 256 GB': [['mi', 1149900], ['ex', 1626003], ['fa', 1319900]] },
    'poco-c85': { '8 + 256 GB': [['mi', 699900], ['ex', 727003]] },
    'edge-70-fusion': { '12 + 256 GB': [['moto', 1999900], ['kt', 1152050], ['ex', 1829900], ['fa', 1319900]], '8 + 256 GB': [['ex', 1490000]] },
    'moto-g17-power': { '4 + 256 GB': [['kt', 719050], ['ex', 717900], ['fa', 640172]] },
    'cargador-samsung-45w': { '45W': [['sam', 128487], ['kt', 199900], ['ex', 114003]] },
    'cubo-samsung-25w': { '25W': [['kt', 89900]] },
    'iphone-18-pro-max': { '512 GB': [['mc', 7149000], ['kt', 6849010], ['ex', 6719950], ['fa', 7119900]], '256 GB': [['mc', 6199000], ['kt', 5899010], ['ex', 5991900], ['fa', 6199900]] },
    'iphone-18-pro': { '256 GB': [['mc', 5699000], ['kt', 5399010], ['ex', 5510900], ['fa', 5639900]] },
    'iphone-17': { '256 GB': [['mc', 4289000], ['kt', 4199010], ['ex', 3759900], ['fa', 4099900]] },
    'iphone-16': { '128 GB': [['mc', 3799000], ['kt', 3749010], ['ex', 3099900]] },
    'iphone-15': { '128 GB': [['kt', 3299010], ['ex', 3049898]] },
    'macbook-air-m5': { '16 + 512 GB': [['mc', 6199000], ['kt', 6099010], ['ex', 5448764], ['fa', 6500000]] },
    'adaptador-apple-40w': { '40W (máx. 60W)': [['mc', 249000], ['kt', 229000], ['ex', 223900]] },
    'adaptador-apple-20w': { '20W': [['mc', 129000], ['kt', 120000], ['ex', 117400]] },
    'earpods-lightning': { 'Lightning': [['mc', 119000], ['kt', 120000], ['ex', 99900]] },
    'cable-usb-c': { '1 m': [['mc', 119000], ['kt', 99000], ['ex', 99900]] },
    'cable-lightning': { '1 m': [['mc', 119000], ['kt', 109000]] },
  };
  /* Productos sin precio de mercado (equipo nuevo) en Colombia */
  const NOTE = {
    'galaxy-s24-plus': 'Samsung Colombia ya no lo vende y en las tiendas consultadas solo aparece reacondicionado, así que se mantiene el precio de Yintor.',
    'macbook-pro-m4-pro': 'Ya no se vende nuevo en las tiendas consultadas (fue reemplazado por la generación M5), así que se mantiene el precio de Yintor.',
    'headphones-basic': 'Es un producto genérico sin un modelo equivalente en otras tiendas, así que se mantiene el precio de Yintor.',
  };

  const r900 = (x) => Math.max(900, Math.round(x / 1000) * 1000 - 100);   // redondeo comercial: termina en 900
  const avg = (a) => a.reduce((s, x) => s + x[1], 0) / a.length;

  window.PRICING = { STORES: S, NOTE, MARKET };
  if (typeof PRODUCTS === 'undefined') return;
  for (const p of PRODUCTS) {
    for (const v of p.variants) {
      const m = (MARKET[p.id] || {})[v.label];
      v.yintor = v.price;
      if (!m || !m.length) continue;
      const base = r900(avg(m));
      v.market = { avg: Math.round(avg(m)), base, sources: m.map(([k, pr]) => [S[k], pr]) };
      if (base <= v.price) { v.market.below = true; continue; }       // mercado más barato: sin descuento
      v.base = base;
      v.price = r900((base + v.yintor) / 2);
      if (v.colorPrice) {                                               // p. ej. iPhone 18 Pro Max Borgoña
        v.colorYintor = { ...v.colorPrice };
        for (const c in v.colorPrice) v.colorPrice[c] = r900((base + v.colorPrice[c]) / 2);
      }
    }
  }
})();
