# Segunda Mano — Catálogo personal

Sitio estático (HTML + CSS + JS puro, sin frameworks ni backend) para publicar artículos personales en venta.

## Estructura

```
web-seller/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── products.js   → datos de los productos
│   └── script.js     → render, modal y animaciones
├── img/
│   ├── og-image.jpg  → imagen de la vista previa en WhatsApp
│   └── products/     → fotos de los productos
└── tests/
    └── catalog.test.js
```

## Cómo agregar un producto

Edita `js/products.js` y agrega un objeto al array `PRODUCTS`:

```js
{
  id: "id-unico",
  nombre: "Nombre del producto",
  precioQ: 100,
  estado: "Buen estado", // Nuevo | Muy buen estado | Buen estado | Uso normal
  descripcionCorta: "Frase breve para la tarjeta.",
  descripcionCompleta: "Descripción completa para el detalle.",
  especificaciones: ["Dato 1", "Dato 2"],
  accesorios: ["Accesorio 1"],
  observaciones: "Notas importantes para el comprador.",
  images: ["img/products/mi-foto-1.jpg"],
}
```

## Cómo marcar como vendido, editar o quitar un producto

- **Marcar como vendido:** agrega `vendido: true` a su objeto en `js/products.js`. Se muestra en gris, al final del catálogo y sin el botón "Me interesa". Para volver a ponerlo en venta, borra esa línea.
- **Quitar por completo:** borra su objeto del array.
- **Editar precio/estado/descripción:** cambia el valor correspondiente en su objeto.
- **Agregar fotos:** coloca el archivo en `img/products/` y añade su ruta al arreglo `images`.

Si una foto aún no existe, la tarjeta muestra automáticamente un placeholder con el nombre del producto (no rompe el diseño).

## Cómo cambiar los datos de contacto

En `index.html`, dentro de la sección `#contacto`, edita los `href` de cada tarjeta:

- WhatsApp: `https://wa.me/<numero-con-codigo-de-pais>`
- Correo: `mailto:tu-correo@ejemplo.com`
- Instagram: `https://www.instagram.com/tu-usuario/`
- Teléfono: `tel:+<numero-con-codigo-de-pais>`

El número de WhatsApp también se usa para el botón "Me interesa" del modal; está definido una sola vez en `js/script.js` en la constante `WHATSAPP_NUMBER`.

## Vista previa al compartir por WhatsApp

El título, la descripción y la imagen que aparecen al pegar el enlace están en las etiquetas `og:` de `index.html`.

- **Si cambia el dominio:** actualiza `og:url` y `og:image`. Deben llevar la dirección completa, con `https://`. Cambia también `SITE_URL` en `tests/catalog.test.js`.
- **Si cambias la imagen:** reemplaza `img/og-image.jpg` por un JPG de 1200×630 y menos de 300 KB, con lo importante en el centro.
- **Si WhatsApp sigue mostrando la versión anterior:** la tiene guardada. Comparte el enlace con `?v=2` al final para comprobar el cambio.

## Cómo cambiar el color de acento

Todo el color de acento (`#0f4c5c`) está centralizado en `css/style.css`, dentro de `:root`, en las variables `--color-accent`, `--color-accent-light` y `--color-accent-soft`. Cambiarlas ahí actualiza todo el sitio.

## Publicar el sitio

Al ser 100% estático, puedes subirlo tal cual a GitHub Pages, Netlify, Vercel o cualquier hosting. No requiere build ni instalación de dependencias.

## Cómo verlo en local

Abre `index.html` directamente en el navegador, o levanta un servidor simple:

```
python3 -m http.server 8000
```

y visita `http://localhost:8000`.

## Pruebas

Con Node instalado, sin más dependencias:

```
node --test tests/catalog.test.js
```
