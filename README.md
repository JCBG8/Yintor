# Yintor · Catálogo de tecnología

Single Page Application (SPA) para presentar **Yintor**, tienda de celulares y tecnología, con paleta negro + naranja.

## Funciones
- **Inicio**: hero, carrusel de destacados, contadores, categorías y productos destacados.
- **Catálogo**: búsqueda, filtros por marca, categoría, red (4G/5G) y precio máximo, y orden. Cambia el color de cada equipo en la propia tarjeta.
- **Ficha de producto**: el visor principal muestra fotos reales del color elegido, con miniaturas a la izquierda y zoom al pasar el mouse (si un color no tiene fotos oficiales, se muestra la ilustración que se repinta con ese color); versiones (RAM/almacenamiento), precio por versión y color, especificaciones y productos relacionados. Galería de **fotos reales** (frente, reverso, laterales y otros ángulos) con fondo transparente que se adapta al tema claro/oscuro; se navega con flechas, miniaturas, teclado o deslizando en móvil, y al pasar el mouse sobre la foto se amplía con zoom en alta resolución (en móvil, tocando la foto).
- **Comparador** de hasta 3 productos con gráfico de precios.
- **Cotización**: lista con cantidades y total, y botón para copiar el resumen.
- Búsqueda rápida (`Ctrl + K` o `/`), tema claro/oscuro y diseño responsive.

## Estructura
```
index.html        Estructura base, navegación y paleta de búsqueda
css/styles.css    Sistema visual (negro + naranja, claro/oscuro)
js/data.js        Productos, variantes, colores y precios (COP)
js/devices.js     Ilustraciones SVG de cada equipo, coloreadas por variante
js/gallery.js     Fotos por ángulo de cada producto (assets/products/<id>/)
js/color-photos.js Fotos por color de cada producto (assets/products/<id>/<color>/)
js/spin3d.js      Caras reales (frente y reverso) para el giro 3D del inicio
js/app.js         Enrutador por hash (#/inicio, #/catalogo, #/producto/:id, …) y vistas
```

## Actualizar precios
Edita `js/data.js`. Cada producto tiene `variants` con `label`, `price` y `colors`; si un color cambia el precio, usa `colorPrice` (ejemplo: iPhone 18 Pro Max Borgoña).

## Ejecutar
Sitio estático, sin dependencias ni compilación. Abre `index.html` o sírvelo con cualquier servidor estático:
```
python -m http.server 5510
```
Para publicarlo, activa GitHub Pages en la rama `main` (carpeta raíz).

## Créditos de imágenes

Las fotos de `assets/products/` son imágenes oficiales de producto publicadas por Xiaomi, Motorola, Samsung y Apple, usadas solo para mostrar los equipos a la venta. Todos los derechos pertenecen a sus respectivos fabricantes.

Los logos de `assets/brands/` (Xiaomi, POCO, Motorola, Samsung y Apple) se tomaron de Wikimedia Commons y son marcas registradas de sus respectivos dueños.
