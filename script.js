// ============================================================
//  CONFIGURACIÓN DEL NEGOCIO
//  👉 Cambia aquí el número de WhatsApp que recibe los pedidos.
//     Formato: código de país + número, sin espacios ni símbolos.
//     Ejemplo Colombia: "573001234567"
// ============================================================
const WHATSAPP_NUMBER = "573193433905"; // Número de WhatsApp del negocio

// Combos que se ofrecen en el formulario (precios sin envío).
// Si cambias un precio aquí, actualízalo también en el HTML del formulario.
const COMBOS = {
    '1': { kits: 1, precio: 19900 },
    '2': { kits: 2, precio: 34900 },
    '3': { kits: 3, precio: 49900 }
};

document.addEventListener('DOMContentLoaded', () => {
    // --- Acordeón de Preguntas Frecuentes ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Cierra cualquier otro item abierto
            const currentActive = document.querySelector('.faq-item.active');
            if (currentActive && currentActive !== item) {
                currentActive.classList.remove('active');
            }

            item.classList.toggle('active');
        });
    });

    // --- Formulario de pedido → abre WhatsApp con el pedido armado ---
    const checkoutForm = document.getElementById('checkoutForm');

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('whatsapp').value.trim();
            const ciudad = document.getElementById('ciudad').value.trim();
            const direccion = document.getElementById('direccion').value.trim();
            const mascota = document.getElementById('mascota').value;
            const observaciones = document.getElementById('observaciones').value.trim();

            const combo = COMBOS[document.querySelector('input[name="combo"]:checked').value];
            const total = combo.precio.toLocaleString('es-CO');
            const esponjas = combo.kits * 2;

            let message = `Hola, quiero hacer un pedido de Huellitas Clean.\n\n`;
            message += `Nombre: ${nombre}\n`;
            message += `WhatsApp: ${telefono}\n`;
            message += `Ciudad: ${ciudad}\n`;
            message += `Dirección: ${direccion}\n`;
            message += `Combo: ${combo.kits} kit${combo.kits > 1 ? 's' : ''}\n`;
            message += `Mascota: ${mascota}\n`;

            if (observaciones !== '') {
                message += `Observaciones: ${observaciones}\n`;
            }

            message += `\nTotal del pedido: $${total} más envío.\n`;
            message += `Incluye ${esponjas} esponjas de regalo y el pago es contra entrega.`;

            const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, '_blank');
        });
    }

    // --- Lightbox de la galería ---
    const lightbox = document.getElementById('lightbox');

    if (lightbox) {
        const lightboxImg = lightbox.querySelector('img');

        document.querySelectorAll('.zoomable').forEach(img => {
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('open');
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove('open');
        };

        lightbox.addEventListener('click', closeLightbox);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLightbox();
        });
    }
});
