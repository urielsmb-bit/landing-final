# Landing Huellitas Clean

Página de venta del kit **Lavaplatos Antibacterial 500 ml + 2 esponjas para mascotas**. Promoción: **$19.900 + costo de envío**, con pago contra entrega. Los pedidos llegan por WhatsApp.

## Configuración

- **Número de WhatsApp del negocio:** `573193433905` (en `script.js`, constante `WHATSAPP_NUMBER`). Es el número que recibe los pedidos del formulario. Para cambiarlo, edita esa línea con formato: código de país + número, sin espacios.
- Al publicar en un dominio propio, actualizar `og:image` en `index.html` con la URL completa, para que se vea la vista previa al compartir el link por WhatsApp.

## Cómo funciona la página

- **Formulario de pedido:** el cliente elige un combo (1, 2 o 3 kits), llena sus datos y el pedido se abre en WhatsApp listo para enviar, en texto limpio sin símbolos.
- **Combos y precios:** se definen en la constante `COMBOS` de `script.js`. Si cambias un precio ahí, actualízalo también en el HTML del formulario (`index.html`), donde se muestra al cliente.
- **Foto real del producto:** sección con una foto real ampliable (lightbox) y explicación de lo que recibe el cliente.
- **FAQ:** acordeón con preguntas frecuentes, incluye la aclaración de que el envío se cobra aparte.

## Archivos

| Archivo | Descripción |
|---|---|
| `index.html` | Estructura de la página |
| `styles.css` | Estilos |
| `script.js` | WhatsApp, formulario, foto ampliable y FAQ |
| `assets/` | Fotos del producto |
| `assets/_sin-usar/` | Imágenes anteriores de plantilla (no se usan) |

## Publicar

Es una página estática: se puede subir tal cual a Netlify, Vercel, GitHub Pages o cualquier hosting.
