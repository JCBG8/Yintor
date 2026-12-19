# Yintor · Catálogo de tecnología

Single Page Application (SPA) para presentar **Yintor**, tienda de celulares y tecnología, con paleta negro + naranja.

## Funciones
- **Inicio**: hero, carrusel de destacados, contadores, categorías y un *mapa de precios* interactivo (marca × precio, escala logarítmica).
- **Catálogo**: búsqueda, filtros por marca, categoría, red (4G/5G) y precio máximo, y orden. Cambia el color de cada equipo en la propia tarjeta.
- **Ficha de producto**: ilustración que se repinta con el color elegido, versiones (RAM/almacenamiento), precio por versión y color, especificaciones y productos relacionados.
- **Comparador** de hasta 3 productos con gráfico de precios.
- **Cotización**: lista con cantidades y total, y botón para copiar el resumen.
- Búsqueda rápida (`Ctrl + K` o `/`), tema claro/oscuro y diseño responsive.

## Estructura
```
index.html        Estructura base, navegación y paleta de búsqueda
css/styles.css    Sistema visual (negro + naranja, claro/oscuro)
js/data.js        Productos, variantes, colores y precios (COP)
js/devices.js     Ilustraciones SVG de cada equipo, coloreadas por variante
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
