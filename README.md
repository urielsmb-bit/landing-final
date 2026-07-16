# Landing Huellitas Clean

Página de venta del kit **Lavaplatos Antibacterial 500 ml + 2 esponjas para mascotas**. Promoción: **$19.900 + costo de envío**, con pago contra entrega. Los pedidos llegan por WhatsApp.

## Configuración

- **Número de WhatsApp del negocio:** `573193433905` (en `script.js`, constante `WHATSAPP_NUMBER`). Recibe los pedidos del formulario y los mensajes del botón flotante. Para cambiarlo, edita esa línea con formato: código de país + número, sin espacios.
- Al publicar en un dominio propio, actualizar `og:image` en `index.html` con la URL completa, para que se vea la vista previa al compartir el link por WhatsApp.

## Cómo funciona la página

- **Formulario de pedido:** arma el pedido (nombre, teléfono, ciudad, dirección, cantidad, total calculado) y lo abre en WhatsApp listo para enviar, en texto limpio sin símbolos.
- **Botón flotante de WhatsApp:** chat directo con un saludo predefinido.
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
