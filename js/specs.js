/* Yintor — Información del producto (ficha técnica).
   Datos tomados de las fichas oficiales de cada fabricante (mi.com, apple.com, Samsung Mobile Press / samsung.com,
   Motorola Colombia) y, cuando el fabricante no publica ficha, de tiendas confiables de Colombia (Ktronix) o Notebookcheck.
   Memoria RAM, almacenamiento y colores salen de las versiones que vende Yintor (data.js).
   Estructura: SPECS[id] = { g: { 'Grupo': [[campo, valor], ...] }, src: [[nombre, url], ...] } */
(function () {
  const MI = (slug) => ['Xiaomi (ficha oficial)', `https://www.mi.com/global/product/${slug}/specs/`];
  const KT = (url) => ['Ktronix', url];
  const AP = (url) => ['Apple (ficha oficial)', url];
  const NBC = (url) => ['Notebookcheck', url];
  const boxXiaomi = (cargador) => `Teléfono${cargador ? `, cargador${cargador === true ? '' : ' ' + cargador}` : ''}, cable USB tipo C, herramienta para SIM, funda protectora, guía rápida y tarjeta de garantía`;

  window.SPECS = {
    /* ---------------- XIAOMI / REDMI ---------------- */
    'redmi-note-15-pro-plus': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 2'], ['Procesador', 'Snapdragon® 7s Gen 4 (4 nm, octa-core hasta 2,7 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Dual SIM (nano + nano o nano + eSIM)'], ['Puertos', 'USB tipo C'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP66, IP68, IP69 e IP69K']],
        'Detalles del producto': [['Dimensiones', '163,34 × 78,31 × 8,19 mm (8,47 mm en Marrón moca)'], ['Peso', '207,1 g (208 g en Marrón moca)'], ['Contenido de la caja', boxXiaomi('100W')]],
        'Pantalla': [['Tamaño de la pantalla', '6,83 pulgadas'], ['Tipo de pantalla', 'CrystalRes AMOLED, Gorilla® Glass Victus® 2'], ['Resolución máxima', '2772 × 1280 píxeles (1.5K)'], ['Densidad de píxeles', '447 ppi'], ['Frecuencia de refresco', 'Hasta 120 Hz'], ['Brillo máximo', '3200 nits']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 6/6E, Bluetooth 5.4, NFC']],
        'Cámara': [['Cámara frontal', '32 MP'], ['Cámaras traseras', '200 MP principal con OIS + 8 MP ultra gran angular'], ['Video', '4K a 30 fps']],
        'Batería': [['Capacidad de la batería', '6500 mAh'], ['Carga', '100W HyperCharge']],
      },
      src: [MI('redmi-note-15-pro-plus-5g')],
    },
    'redmi-note-14-pro-plus': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS'], ['Procesador', 'Snapdragon® 7s Gen 3 (4 nm, octa-core hasta 2,5 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Dual SIM (nano + nano o nano + eSIM)'], ['Puertos', 'USB tipo C'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP68']],
        'Detalles del producto': [['Dimensiones', '162,53 × 74,67 × 8,75 mm'], ['Peso', '210,14 g'], ['Contenido de la caja', boxXiaomi(true)]],
        'Pantalla': [['Tamaño de la pantalla', '6,67 pulgadas'], ['Tipo de pantalla', 'CrystalRes AMOLED, Gorilla® Glass Victus® 2'], ['Resolución máxima', '2712 × 1220 píxeles (1.5K)'], ['Frecuencia de refresco', 'Hasta 120 Hz'], ['Brillo máximo', '3000 nits']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 6/6E, Bluetooth 5.4, NFC']],
        'Cámara': [['Cámara frontal', '20 MP'], ['Cámaras traseras', '200 MP principal con OIS + 8 MP ultra gran angular + 2 MP macro'], ['Video', '4K a 24/30 fps']],
        'Batería': [['Capacidad de la batería', '5110 mAh'], ['Carga', '120W HyperCharge']],
      },
      src: [MI('redmi-note-14-pro-plus-5g')],
    },
    'redmi-note-17-pro': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 3'], ['Procesador', 'Snapdragon® 6s Gen 4 (4 nm, octa-core hasta 2,4 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Dual SIM (nano + nano o nano + eSIM)'], ['Puertos', 'USB tipo C'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP66, IP68, IP69 e IP69K']],
        'Detalles del producto': [['Dimensiones', '163,45 × 78,27 × 8,6 mm'], ['Peso', '223 g'], ['Contenido de la caja', boxXiaomi(true)]],
        'Pantalla': [['Tamaño de la pantalla', '6,83 pulgadas'], ['Tipo de pantalla', 'AMOLED'], ['Resolución máxima', '2772 × 1280 píxeles (1.5K)'], ['Frecuencia de refresco', 'Hasta 120 Hz']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 5 (802.11ac), Bluetooth 5.1, NFC']],
        'Cámara': [['Cámara frontal', '16 MP'], ['Cámaras traseras', '50 MP principal con OIS + 8 MP ultra gran angular']],
        'Batería': [['Capacidad de la batería', '8340 mAh (silicio-carbono)'], ['Carga', '67W HyperCharge; carga inversa por cable de 22,5W']],
      },
      src: [MI('redmi-note-17-pro-5g')],
    },
    'redmi-note-17': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 3'], ['Procesador', 'Snapdragon® 6s 4G Gen 2 (6 nm, octa-core hasta 2,9 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'SIM 1 + ranura híbrida (SIM o microSD)'], ['Almacenamiento expandible', 'microSD hasta 2 TB'], ['Puertos', 'USB tipo C'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP65']],
        'Detalles del producto': [['Dimensiones', '169,70 × 79,14 × 8,45 mm'], ['Peso', '224 g'], ['Contenido de la caja', boxXiaomi('45W')]],
        'Pantalla': [['Tamaño de la pantalla', '6,99 pulgadas'], ['Tipo de pantalla', 'FHD+ AMOLED'], ['Resolución máxima', '2396 × 1080 píxeles'], ['Frecuencia de refresco', 'Hasta 120 Hz'], ['Brillo máximo', '1800 nits']],
        'Conectividad': [['Tecnología móvil', '4G'], ['Tecnología de conexión', 'Wi-Fi 5 (802.11ac), Bluetooth 5.0, NFC']],
        'Cámara': [['Cámara frontal', '16 MP'], ['Cámaras traseras', '50 MP principal']],
        'Batería': [['Capacidad de la batería', '7700 mAh'], ['Carga', '45W turbo']],
      },
      src: [MI('redmi-note-17')],
    },
    'redmi-17': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 3'], ['Procesador', 'MediaTek Helio G91-Ultra (12 nm, octa-core hasta 2,0 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Híbrida 3 en 2 (2 SIM + microSD)'], ['Puertos', 'USB tipo C y jack de audífonos de 3,5 mm'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP64']],
        'Detalles del producto': [['Dimensiones', '170,12 × 78,42 × 8,8 mm'], ['Peso', '232 g'], ['Contenido de la caja', 'Teléfono, cable USB tipo C, herramienta para SIM, información de seguridad, guía rápida y tarjeta de garantía (sin cargador)']],
        'Pantalla': [['Tamaño de la pantalla', '6,9 pulgadas'], ['Tipo de pantalla', 'Corning® Gorilla® Glass 7i'], ['Resolución máxima', '1600 × 720 píxeles'], ['Frecuencia de refresco', 'Hasta 120 Hz']],
        'Conectividad': [['Tecnología móvil', '4G'], ['Tecnología de conexión', 'Wi-Fi (2,4 y 5 GHz), Bluetooth 5.4, NFC']],
        'Cámara': [['Cámara frontal', '8 MP'], ['Cámaras traseras', '50 MP principal + lente auxiliar']],
        'Batería': [['Capacidad de la batería', '7500 mAh'], ['Carga', '45W turbo (cargador no incluido)']],
      },
      src: [MI('redmi-17')],
    },
    'redmi-a7-pro': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 3'], ['Procesador', 'UNISOC T7250 (12 nm, octa-core hasta 1,8 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Dual SIM + microSD'], ['Puertos', 'USB tipo C y jack de audífonos de 3,5 mm'], ['Factor de forma', 'Barra']],
        'Detalles del producto': [['Dimensiones', '171,56 × 79,47 × 8,15 mm'], ['Peso', '208 g'], ['Contenido de la caja', boxXiaomi(true)]],
        'Pantalla': [['Tamaño de la pantalla', '6,9 pulgadas'], ['Tipo de pantalla', 'LCD'], ['Resolución máxima', '1600 × 720 píxeles'], ['Densidad de píxeles', '254 ppi'], ['Frecuencia de refresco', 'Hasta 120 Hz']],
        'Conectividad': [['Tecnología móvil', '4G'], ['Tecnología de conexión', 'Wi-Fi 5 (802.11ac), Bluetooth 5.2']],
        'Cámara': [['Cámara frontal', '8 MP'], ['Cámaras traseras', '13 MP principal + lente auxiliar']],
        'Batería': [['Capacidad de la batería', '6000 mAh'], ['Carga', '15W']],
      },
      src: [MI('redmi-a7-pro')],
    },
    'redmi-pad-2-pro': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 2'], ['Procesador', 'Snapdragon® 7s Gen 4 (4 nm, hasta 2,7 GHz)'], ['Almacenamiento expandible', 'Hasta 2 TB'], ['Puertos', 'USB tipo C (USB 2.0)'], ['Factor de forma', 'Tableta']],
        'Detalles del producto': [['Dimensiones', '279,80 × 181,65 × 7,5 mm'], ['Peso', '610 g'], ['Contenido de la caja', 'Tablet, cable USB tipo C, guía rápida y tarjeta de garantía']],
        'Pantalla': [['Tamaño de la pantalla', '12,1 pulgadas (16:10)'], ['Tipo de pantalla', '2.5K, Dolby Vision®'], ['Resolución máxima', '2560 × 1600 píxeles'], ['Densidad de píxeles', '249 ppi'], ['Frecuencia de refresco', 'Hasta 120 Hz'], ['Brillo', '500 nits (típico), 600 nits (HBM)']],
        'Conectividad': [['Tecnología de conexión', 'Wi-Fi 6, Bluetooth 5.4']],
        'Cámara': [['Cámara frontal', '8 MP'], ['Cámara trasera', '8 MP']],
        'Batería': [['Capacidad de la batería', '12 000 mAh'], ['Carga', '33W rápida']],
      },
      src: [MI('redmi-pad-2-pro')],
    },
    'redmi-watch-5-lite': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS'], ['Compatibilidad', 'Android 8.0 o superior, iOS 12.0 o superior'], ['Materiales', 'Marco plástico (NCVM), correa TPU de 135–205 mm'], ['Sensores', 'Frecuencia cardíaca y oxígeno en sangre, acelerómetro, giroscopio'], ['GPS integrado', 'GPS, Galileo, GLONASS, BeiDou y QZSS']],
        'Detalles del producto': [['Dimensiones', '48,1 × 39,2 × 10,6 mm'], ['Peso', '29,2 g (sin correa)'], ['Contenido de la caja', 'Reloj, cable de carga magnético y manual de usuario']],
        'Pantalla': [['Tamaño de la pantalla', '1,96 pulgadas'], ['Tipo de pantalla', 'AMOLED cuadrada'], ['Resolución máxima', '410 × 502 píxeles'], ['Densidad de píxeles', '332 ppi']],
        'Conectividad': [['Tecnología de conexión', 'Bluetooth® 5.3'], ['Llamadas', 'Llamadas por Bluetooth con altavoz integrado']],
        'Batería': [['Capacidad de la batería', '470 mAh'], ['Autonomía', 'Hasta 18 días de uso típico']],
      },
      src: [MI('redmi-watch-5-lite')],
    },
    'mi-band-10': {
      g: {
        'Detalles adicionales': [['Compatibilidad', 'Android 8.0 o iOS 14.0 en adelante, app Mi Fitness'], ['Materiales', 'Marco de aleación de aluminio, correa TPU de 135–210 mm'], ['Sensores', 'Frecuencia cardíaca y oxímetro ópticos, acelerómetro, giroscopio, brújula, luz ambiental'], ['Nivel de resistencia al agua', '5 ATM']],
        'Detalles del producto': [['Dimensiones', '46,57 × 22,54 × 10,95 mm'], ['Peso', '15,95 g (sin correa)'], ['Contenido de la caja', 'Módulo, correa, cable de carga y manual de usuario']],
        'Pantalla': [['Tamaño de la pantalla', '1,72 pulgadas'], ['Tipo de pantalla', 'AMOLED táctil'], ['Resolución máxima', '212 × 520 píxeles'], ['Brillo máximo', '1500 nits (HBM)']],
        'Conectividad': [['Tecnología de conexión', 'Bluetooth® 5.4']],
        'Batería': [['Capacidad de la batería', '233 mAh (Li-Po)'], ['Carga', 'Magnética, aprox. 1 hora']],
      },
      src: [MI('xiaomi-smart-band-10')],
    },
    'redmi-buds-8-lite': {
      g: {
        'Detalles adicionales': [['Modelo', 'M2539E1'], ['Cancelación de ruido', 'ANC híbrida de hasta 42 dB'], ['Micrófonos', 'Doble micrófono con reducción de ruido por IA para llamadas'], ['Controlador', '12,4 mm con diafragma de titanio'], ['Respuesta de frecuencia', '20 Hz – 20 kHz'], ['Impedancia', '32 Ω']],
        'Detalles del producto': [['Peso', '4,5 g por auricular; estuche 35,2 g; total 45,3 g'], ['Contenido de la caja', 'Auriculares, estuche de carga, manual y almohadillas de repuesto (tallas S y L)']],
        'Conectividad': [['Tecnología de conexión', 'Bluetooth® 5.4 (BLE, HFP, A2DP, AVRCP)'], ['Alcance', '10 m sin obstáculos'], ['Puerto de carga', 'USB tipo C']],
        'Batería': [['Capacidad de la batería', 'Auriculares 45 mAh; estuche 475 mAh'], ['Autonomía', '8 h por carga; 36 h con el estuche']],
      },
      src: [MI('redmi-buds-8-lite'), ['Xiaomi (página del producto)', 'https://www.mi.com/global/product/redmi-buds-8-lite/']],
    },

    /* ---------------- POCO ---------------- */
    'poco-x8-pro': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 3'], ['Procesador', 'MediaTek Dimensity 8500-Ultra (4 nm, octa-core hasta 3,4 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Dual SIM (nano + nano)'], ['Puertos', 'USB tipo C'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP68']],
        'Detalles del producto': [['Dimensiones', '157,53 × 75,19 × 8,38 mm'], ['Peso', '201,47 g'], ['Contenido de la caja', boxXiaomi(true)]],
        'Pantalla': [['Tamaño de la pantalla', '6,59 pulgadas'], ['Tipo de pantalla', 'AMOLED 1.5K'], ['Resolución máxima', '2756 × 1268 píxeles'], ['Frecuencia de refresco', 'Hasta 120 Hz'], ['Brillo máximo', '3500 nits']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 6, Bluetooth 6.0, NFC (según mercado)']],
        'Cámara': [['Cámara frontal', '20 MP'], ['Cámaras traseras', '50 MP Sony IMX882 con OIS + 8 MP ultra gran angular'], ['Video', '4K a 30/60 fps']],
        'Batería': [['Capacidad de la batería', '6500 mAh'], ['Carga', '100W HyperCharge; carga inversa de hasta 27W']],
      },
      src: [MI('poco-x8-pro')],
    },
    'poco-m8-pro': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 2'], ['Procesador', 'Snapdragon® 7s Gen 4 (4 nm, octa-core hasta 2,7 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Dual SIM (nano + nano)'], ['Puertos', 'USB tipo C'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP66, IP68, IP69 e IP69K']],
        'Detalles del producto': [['Dimensiones', '163,34 × 78,31 × 8,31 mm'], ['Peso', '205,9 g'], ['Contenido de la caja', boxXiaomi(true)]],
        'Pantalla': [['Tamaño de la pantalla', '6,83 pulgadas'], ['Tipo de pantalla', 'CrystalRes AMOLED'], ['Resolución máxima', '2772 × 1280 píxeles (1.5K)'], ['Densidad de píxeles', '447 ppi'], ['Frecuencia de refresco', 'Hasta 120 Hz']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 6/6E, Bluetooth 5.4, NFC']],
        'Cámara': [['Cámara frontal', '32 MP'], ['Cámaras traseras', '50 MP Light Fusion 800 con OIS + 8 MP ultra gran angular'], ['Video', '4K a 30 fps']],
        'Batería': [['Capacidad de la batería', '6500 mAh'], ['Carga', '100W HyperCharge; carga inversa de hasta 22,5W']],
      },
      src: [MI('poco-m8-pro-5g')],
    },
    'poco-c85': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Xiaomi HyperOS 2'], ['Procesador', 'MediaTek Helio G81-Ultra (octa-core hasta 2,0 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Dual SIM + microSD'], ['Puertos', 'USB tipo C y jack de audífonos de 3,5 mm'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP64']],
        'Detalles del producto': [['Dimensiones', '171,56 × 79,47 × 7,99 mm'], ['Peso', '205 g'], ['Contenido de la caja', 'Teléfono, cable USB tipo C, herramienta para SIM, funda protectora, información de seguridad, guía rápida y tarjeta de garantía']],
        'Pantalla': [['Tamaño de la pantalla', '6,9 pulgadas'], ['Tipo de pantalla', 'Dot Drop'], ['Resolución máxima', '1600 × 720 píxeles'], ['Frecuencia de refresco', 'Hasta 120 Hz']],
        'Conectividad': [['Tecnología móvil', '4G'], ['Tecnología de conexión', 'Wi-Fi (2,4 y 5 GHz), Bluetooth 5.4, NFC']],
        'Cámara': [['Cámara frontal', '8 MP'], ['Cámaras traseras', '50 MP principal + lente auxiliar']],
        'Batería': [['Capacidad de la batería', '6000 mAh'], ['Carga', '33W rápida']],
      },
      src: [MI('poco-c85')],
    },

    /* ---------------- MOTOROLA ---------------- */
    'edge-70-fusion': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Android 16'], ['Procesador', 'Snapdragon® 7s Gen 3 (octa-core, 2,5 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'SIM física + eSIM'], ['Puertos', 'USB tipo C'], ['Factor de forma', 'Barra, diseño quad-curvo'], ['Nivel de resistencia al agua', 'IP68 e IP69, certificación militar MIL-STD-810H']],
        'Detalles del producto': [['Año modelo', '2026'], ['Contenido de la caja', 'Teléfono, cargador de viaje TurboPower™ 68W, cable y funda']],
        'Pantalla': [['Tamaño de la pantalla', '6,78 pulgadas, quad-curva'], ['Tipo de pantalla', 'Extreme AMOLED (pOLED), Gorilla® Glass 7i, color validado por Pantone™'], ['Resolución máxima', '2772 × 1272 píxeles (1.5K)'], ['Frecuencia de refresco', '144 Hz'], ['Brillo máximo', '5200 nits']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi, Bluetooth, NFC'], ['Navegación', 'GPS, GLONASS, Galileo y QZSS']],
        'Cámara': [['Cámara frontal', '32 MP con video 4K'], ['Cámaras traseras', '50 MP Sony LYTIA™ 710 con OIS + 13 MP ultra gran angular y macro (122°)']],
        'Batería': [['Capacidad de la batería', '5200 mAh'], ['Carga', 'TurboPower™ 68W']],
      },
      src: [['Motorola Colombia (comunicado oficial)', 'https://motorolanews.com/co/motorola-edge-70-fusion-colombia-lanzamiento/'], KT('https://www.ktronix.com/celular-motorola-edge-70-fusion-256gb-5g-azul-ram-12gb/p/840493628424')],
    },
    'moto-g17-power': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Android 16'], ['Procesador', 'MediaTek Helio G81 Extreme (octa-core, 2,0 GHz)'], ['Recuento de ranuras para tarjeta SIM', 'Dual SIM + eSIM'], ['Almacenamiento expandible', 'microSD hasta 1 TB'], ['Puertos', 'USB tipo C, microSD y salida de audífonos de 3,5 mm'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP64']],
        'Detalles del producto': [['Dimensiones', '165,7 × 76 × 8,8 mm'], ['Peso', '190 g'], ['Contenido de la caja', 'Teléfono, cargador, cable de sincronización y funda protectora']],
        'Pantalla': [['Tamaño de la pantalla', '6,72 pulgadas'], ['Tipo de pantalla', 'IPS LCD'], ['Resolución máxima', '2400 × 1080 píxeles (FHD+)'], ['Densidad de píxeles', '392 ppi']],
        'Conectividad': [['Tecnología móvil', '4G'], ['Tecnología de conexión', 'Wi-Fi 5, Bluetooth 5.4, NFC'], ['Navegación', 'GPS, GLONASS, Galileo y QZSS']],
        'Cámara': [['Cámara frontal', '32 MP'], ['Cámaras traseras', '50 MP principal + 5 MP']],
        'Batería': [['Capacidad de la batería', '6000 mAh'], ['Carga', 'Carga rápida por cable']],
      },
      src: [KT('https://www.ktronix.com/celular-motorola-g17-power-256gb-4g-celeste-ram-4gb/p/840493616766'), NBC('https://www.notebookcheck.net/Motorola-Moto-G17-Power-Reviews-and-Specs.1341070.0.html')],
    },

    /* ---------------- SAMSUNG ---------------- */
    'galaxy-s24-plus': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'Android 14 con One UI 6.1'], ['Procesador', 'Snapdragon® 8 Gen 3 for Galaxy o Exynos 2400 for Galaxy (4 nm), según el mercado'], ['Puertos', 'USB tipo C'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP68']],
        'Detalles del producto': [['Año modelo', '2024'], ['Dimensiones', '158,5 × 75,9 × 7,7 mm'], ['Peso', '196 g']],
        'Pantalla': [['Tamaño de la pantalla', '6,7 pulgadas'], ['Tipo de pantalla', 'Dynamic AMOLED 2X, Vision Booster'], ['Resolución máxima', '3120 × 1440 píxeles (QHD+)'], ['Frecuencia de refresco', '1–120 Hz']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 6E, Wi-Fi Direct, Bluetooth 5.3']],
        'Cámara': [['Cámara frontal', '12 MP'], ['Cámaras traseras', '50 MP principal con OIS + 12 MP ultra gran angular + 10 MP teleobjetivo (zoom óptico 3x)']],
        'Batería': [['Capacidad de la batería', '4900 mAh'], ['Carga', 'Por cable (se recomienda el adaptador Samsung de 45W), inalámbrica rápida 2.0 y Wireless PowerShare']],
      },
      src: [['Samsung Mobile Press (ficha oficial)', 'https://www.samsungmobilepress.com/media-assets/galaxy-s24-plus?tab=specs'], ['Samsung (comparativa oficial S24)', 'https://www.samsung.com/ie/support/mobile-devices/comparison-between-the-galaxy-s24-ultra-s24-plus-and-s24/']],
    },
    'cargador-samsung-45w': {
      g: {
        'Detalles adicionales': [['Modelo', 'EP-T4510'], ['Potencia máxima', '45W (Super Fast Charging 2.0)'], ['Protocolos', 'USB PD 3.0 (PDO/PPS)'], ['Puerto', 'USB tipo C']],
        'Detalles del producto': [['Dimensiones', '43,5 × 84,8 × 28 mm'], ['Peso', '115,4 g'], ['Contenido de la caja', 'Adaptador, cable USB-C a USB-C de 5 A (1,8 m) y guía rápida']],
        'Energía': [['Voltaje de entrada', '100–240 V'], ['Salida (carga rápida)', 'PDO: 3 A a 9 V y 15 V, 2,25 A a 20 V · PPS: hasta 4,05 A']],
      },
      src: [['Samsung (ficha oficial)', 'https://www.samsung.com/lb/mobile-accessories/45w-power-adapter-black-ep-t4510xbegww/']],
    },
    'cubo-samsung-25w': {
      g: {
        'Detalles adicionales': [['Modelo', 'EP-T2510'], ['Potencia máxima', '25W (Super Fast Charging)'], ['Protocolos', 'USB PD 3.0 PPS'], ['Puerto', 'USB tipo C'], ['Consumo en espera', 'Menos de 5 mW']],
        'Detalles del producto': [['Dimensiones', '38 × 22 × 66,94 mm'], ['Peso', '51,6 g'], ['Cable', 'Según la versión: la versión con cable incluye USB-C a USB-C de 1 m']],
        'Energía': [['Voltaje de entrada', '100–240 V'], ['Salida (carga rápida)', 'PDO: 2,77 A a 9 V · PPS: hasta 3 A']],
      },
      src: [['Samsung (ficha oficial)', 'https://www.samsung.com/cl/mobile-accessories/25w-power-adapter-black-ep-t2510xbegch/']],
    },

    /* ---------------- APPLE ---------------- */
    'iphone-18-pro-max': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'iOS 27'], ['Procesador', 'Chip A20 Pro (CPU de 6 núcleos, GPU de 7 núcleos)'], ['Recuento de ranuras para tarjeta SIM', 'Dual eSIM (sin SIM física)'], ['Puertos', 'USB tipo C (USB 3, hasta 10 Gb/s)'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP68 (hasta 6 m durante 30 min)']],
        'Detalles del producto': [['Año modelo', '2026'], ['Dimensiones', '163,4 × 78,0 × 8,75 mm'], ['Peso', '249 g'], ['Contenido de la caja', 'iPhone con iOS 27 y cable de carga USB-C (1 m)']],
        'Pantalla': [['Tamaño de la pantalla', '6,9 pulgadas'], ['Tipo de pantalla', 'Super Retina XDR (OLED)'], ['Resolución máxima', '2868 × 1320 píxeles'], ['Densidad de píxeles', '460 ppi'], ['Frecuencia de refresco', 'ProMotion hasta 120 Hz']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 7, Bluetooth 6, NFC']],
        'Cámara': [['Cámara frontal', '18 MP'], ['Cámaras traseras', '48 MP Fusion principal + 48 MP Fusion ultra gran angular + 48 MP Fusion teleobjetivo 4x']],
        'Batería': [['Autonomía', 'Hasta 45 horas de reproducción de video'], ['Carga', 'MagSafe y Qi2 hasta 25W; 50% en unos 15 min con adaptador de 60W']],
      },
      src: [AP('https://www.apple.com/iphone-18-pro/specs/')],
    },
    'iphone-18-pro': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'iOS 27'], ['Procesador', 'Chip A20 Pro (CPU de 6 núcleos, GPU de 7 núcleos)'], ['Recuento de ranuras para tarjeta SIM', 'Dual eSIM (sin SIM física)'], ['Puertos', 'USB tipo C (USB 3, hasta 10 Gb/s)'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP68 (hasta 6 m durante 30 min)']],
        'Detalles del producto': [['Año modelo', '2026'], ['Dimensiones', '150,0 × 71,9 × 8,75 mm'], ['Peso', '211 g'], ['Contenido de la caja', 'iPhone con iOS 27 y cable de carga USB-C (1 m)']],
        'Pantalla': [['Tamaño de la pantalla', '6,3 pulgadas'], ['Tipo de pantalla', 'Super Retina XDR (OLED)'], ['Resolución máxima', '2622 × 1206 píxeles'], ['Densidad de píxeles', '460 ppi'], ['Frecuencia de refresco', 'ProMotion hasta 120 Hz']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 7, Bluetooth 6, NFC']],
        'Cámara': [['Cámara frontal', '18 MP'], ['Cámaras traseras', '48 MP Fusion principal + 48 MP Fusion ultra gran angular + 48 MP Fusion teleobjetivo 4x']],
        'Batería': [['Autonomía', 'Hasta 36 horas de reproducción de video'], ['Carga', 'MagSafe y Qi2 hasta 25W; 50% en unos 15 min con adaptador de 60W']],
      },
      src: [AP('https://www.apple.com/iphone-18-pro/specs/')],
    },
    'iphone-17': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'iOS 27'], ['Procesador', 'Chip A19 (CPU de 6 núcleos, GPU de 5 núcleos)'], ['Recuento de ranuras para tarjeta SIM', 'Dual eSIM (sin SIM física)'], ['Puertos', 'USB tipo C (USB 2)'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP68 (hasta 6 m durante 30 min)']],
        'Detalles del producto': [['Año modelo', '2025'], ['Dimensiones', '149,6 × 71,5 × 7,95 mm'], ['Peso', '177 g'], ['Contenido de la caja', 'iPhone, cable de carga USB-C (1 m) y documentación']],
        'Pantalla': [['Tamaño de la pantalla', '6,3 pulgadas'], ['Tipo de pantalla', 'Super Retina XDR (OLED)'], ['Resolución máxima', '2622 × 1206 píxeles'], ['Densidad de píxeles', '460 ppi'], ['Frecuencia de refresco', 'ProMotion hasta 120 Hz']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 7, Bluetooth 6, NFC']],
        'Cámara': [['Cámara frontal', '18 MP'], ['Cámaras traseras', '48 MP Fusion principal + 48 MP Fusion ultra gran angular']],
        'Batería': [['Autonomía', 'Hasta 30 horas de reproducción de video'], ['Carga', 'MagSafe y Qi2 hasta 25W; 50% en 20 min con adaptador de 40W o más']],
      },
      src: [AP('https://www.apple.com/iphone-17/specs/')],
    },
    'iphone-16': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'iOS'], ['Procesador', 'Chip A18 (CPU de 6 núcleos, GPU de 5 núcleos)'], ['Recuento de ranuras para tarjeta SIM', 'nano-SIM y eSIM (modelos fuera de EE. UU.)'], ['Puertos', 'USB tipo C (USB 2)'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP68 (hasta 6 m durante 30 min)']],
        'Detalles del producto': [['Año modelo', '2024'], ['Dimensiones', '147,6 × 71,6 × 7,80 mm'], ['Peso', '170 g'], ['Contenido de la caja', 'iPhone, cable de carga USB-C (1 m) y documentación']],
        'Pantalla': [['Tamaño de la pantalla', '6,1 pulgadas'], ['Tipo de pantalla', 'Super Retina XDR (OLED)'], ['Resolución máxima', '2556 × 1179 píxeles'], ['Densidad de píxeles', '460 ppi']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 7, Bluetooth 5.3, NFC']],
        'Cámara': [['Cámara frontal', '12 MP'], ['Cámaras traseras', '48 MP Fusion principal + 12 MP ultra gran angular']],
        'Batería': [['Autonomía', 'Hasta 22 horas de reproducción de video'], ['Carga', 'MagSafe y Qi2 hasta 25W; 50% en 30 min con adaptador de 20W o más']],
      },
      src: [AP('https://support.apple.com/en-us/121029')],
    },
    'iphone-15': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'iOS'], ['Procesador', 'Chip A16 Bionic (CPU de 6 núcleos, GPU de 5 núcleos)'], ['Recuento de ranuras para tarjeta SIM', 'nano-SIM y eSIM (modelos fuera de EE. UU.)'], ['Puertos', 'USB tipo C (USB 2)'], ['Factor de forma', 'Barra'], ['Nivel de resistencia al agua', 'IP68 (hasta 6 m durante 30 min)']],
        'Detalles del producto': [['Año modelo', '2023'], ['Dimensiones', '147,6 × 71,6 × 7,80 mm'], ['Peso', '171 g'], ['Contenido de la caja', 'iPhone, cable de carga USB-C (1 m) y documentación']],
        'Pantalla': [['Tamaño de la pantalla', '6,1 pulgadas'], ['Tipo de pantalla', 'Super Retina XDR (OLED)'], ['Resolución máxima', '2556 × 1179 píxeles'], ['Densidad de píxeles', '460 ppi']],
        'Conectividad': [['Tecnología móvil', '5G'], ['Tecnología de conexión', 'Wi-Fi 6, Bluetooth 5.3, NFC']],
        'Cámara': [['Cámara frontal', '12 MP'], ['Cámaras traseras', '48 MP principal + 12 MP ultra gran angular']],
        'Batería': [['Autonomía', 'Hasta 20 horas de reproducción de video'], ['Carga', 'MagSafe y Qi2 hasta 15W; 50% en unos 30 min con adaptador de 20W o más']],
      },
      src: [AP('https://support.apple.com/en-us/111831')],
    },
    'macbook-pro-m4-pro': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'macOS'], ['Procesador', 'Chip M4 Pro: CPU de 14 núcleos, GPU de 20 núcleos, Neural Engine de 16 núcleos'], ['Puertos', '3 Thunderbolt 5 (USB-C), HDMI, lector de tarjetas SDXC, MagSafe 3 y jack de audífonos de 3,5 mm'], ['Factor de forma', 'Portátil']],
        'Detalles del producto': [['Año modelo', '2024'], ['Dimensiones', '35,57 × 24,81 × 1,68 cm'], ['Peso', '2,14 kg'], ['Contenido de la caja', 'MacBook Pro de 16 pulgadas, adaptador de corriente USB-C de 140W y cable USB-C a MagSafe 3 (2 m)']],
        'Pantalla': [['Tamaño de la pantalla', '16,2 pulgadas'], ['Tipo de pantalla', 'Liquid Retina XDR'], ['Resolución máxima', '3456 × 2234 píxeles'], ['Densidad de píxeles', '254 ppi'], ['Frecuencia de refresco', 'ProMotion hasta 120 Hz'], ['Brillo', '1000 nits sostenido; 1600 nits pico (HDR)']],
        'Conectividad': [['Tecnología de conexión', 'Wi-Fi 6E, Bluetooth 5.3']],
        'Cámara': [['Cámara', '12 MP Center Stage con Desk View (video 1080p)']],
        'Batería': [['Capacidad de la batería', '100 Wh'], ['Autonomía', 'Hasta 24 horas de streaming de video'], ['Carga', 'Adaptador USB-C de 140W']],
      },
      src: [AP('https://support.apple.com/en-us/121554')],
    },
    'macbook-air-m5': {
      g: {
        'Detalles adicionales': [['Sistema operativo', 'macOS'], ['Procesador', 'Chip M5: CPU de 10 núcleos, GPU de 8 núcleos, Neural Engine de 16 núcleos'], ['Puertos', 'MagSafe 3, 2 Thunderbolt 4 (USB-C) y jack de audífonos de 3,5 mm'], ['Factor de forma', 'Portátil']],
        'Detalles del producto': [['Dimensiones', '30,41 × 21,5 × 1,13 cm'], ['Peso', '1,23 kg'], ['Contenido de la caja', 'MacBook Air de 13 pulgadas, adaptador dinámico de 40W (60W máx.) y cable USB-C a MagSafe 3 (2 m)']],
        'Pantalla': [['Tamaño de la pantalla', '13,6 pulgadas'], ['Tipo de pantalla', 'Liquid Retina (IPS con retroiluminación LED)'], ['Resolución máxima', '2560 × 1664 píxeles'], ['Densidad de píxeles', '224 ppi'], ['Brillo', '500 nits']],
        'Conectividad': [['Tecnología de conexión', 'Wi-Fi 7, Bluetooth 6']],
        'Cámara': [['Cámara', '12 MP Center Stage con Desk View (video 1080p)']],
        'Batería': [['Capacidad de la batería', '53,8 Wh'], ['Autonomía', 'Hasta 18 horas de streaming de video'], ['Carga', 'Adaptador dinámico de 40W (60W máx.)']],
      },
      src: [AP('https://www.apple.com/macbook-air/specs/')],
    },
    'adaptador-apple-40w': {
      g: {
        'Detalles adicionales': [['Potencia', '40W, entrega dinámica de hasta 60W'], ['Tecnología', 'Adjustable Voltage Supply (AVS)'], ['Puerto', 'USB tipo C'], ['Compatibilidad', 'Dispositivos con USB-C; carga rápida del iPhone 18 Pro (50% en unos 15 min) y del iPhone 17 (50% en 20 min)']],
        'Detalles del producto': [['Contenido de la caja', 'Adaptador de corriente dinámico de 40W con 60W máx. (cable de carga se vende por separado)']],
      },
      src: [AP('https://www.apple.com/shop/product/mgkn4am/a/40w-dynamic-power-adapter-with-60w-max')],
    },
    'adaptador-apple-20w': {
      g: {
        'Detalles adicionales': [['Potencia', '20W'], ['Puerto', 'USB tipo C'], ['Compatibilidad', 'iPhone 8 o posterior (carga rápida: 50% en unos 35 min), iPad Pro e iPad Air']],
        'Detalles del producto': [['Contenido de la caja', 'Adaptador de corriente USB-C de 20W (cable de carga se vende por separado)']],
      },
      src: [AP('https://www.apple.com/shop/product/mwvv3am/a/20w-usb-c-power-adapter')],
    },
    'earpods-lightning': {
      g: {
        'Detalles adicionales': [['Conector', 'Lightning'], ['Controles', 'Control remoto integrado: volumen, reproducción y llamadas, con micrófono'], ['Resistencia', 'Protección contra sudor y agua'], ['Compatibilidad', 'Dispositivos con conector Lightning y iOS 10 o posterior (iPhone, iPad, iPod touch)']],
        'Detalles del producto': [['Contenido de la caja', 'EarPods con conector Lightning']],
      },
      src: [AP('https://www.apple.com/shop/product/mwty3am/a/earpods-lightning-connector')],
    },
    'cable-usb-c': {
      g: {
        'Detalles adicionales': [['Conectores', 'USB-C a USB-C'], ['Longitud', '1 m, diseño trenzado'], ['Potencia de carga', 'Hasta 60W'], ['Transferencia de datos', 'Velocidad USB 2']],
        'Detalles del producto': [['Contenido de la caja', 'Cable de carga USB-C de 60W (1 m)']],
      },
      src: [AP('https://www.apple.com/shop/product/mw493am/a/60w-usb-c-charge-cable-1-m')],
    },
    'cable-lightning': {
      g: {
        'Detalles adicionales': [['Conectores', 'USB-C a Lightning'], ['Longitud', '1 m'], ['Uso', 'Carga y sincronización; carga rápida en iPhone y iPad compatibles con adaptadores USB-C de Apple']],
        'Detalles del producto': [['Contenido de la caja', 'Cable USB-C a Lightning (1 m)']],
      },
      src: [AP('https://www.apple.com/shop/product/muq93am/a/usb-c-to-lightning-cable-1-m')],
    },
  };
})();
