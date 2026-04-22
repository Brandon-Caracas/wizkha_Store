// ==================== CONFIGURACIÓN ====================
const WHATSAPP_NUMERO = '573104433445';
const MUSIC_URL = 'Music/tuki.mp3'; // ⚠️ CAMBIAR AQUÍ si quieres otra música
let isAgeVerified = localStorage.getItem('ageVerified') === 'true';

// ==================== VALIDACIÓN DE EDAD ====================
function confirmarEdad() {
    localStorage.setItem('ageVerified', 'true');
    isAgeVerified = true;
    document.getElementById('ageVerificationOverlay').style.display = 'none';
    
    // Mostrar pantalla de carga después de verificar edad
    const smokeContainer = document.getElementById('smokeContainer');
    if (smokeContainer) {
        smokeContainer.style.display = 'flex';
        ocultarSplash();
    } else {
        document.body.style.overflow = 'auto';
    }
}

function denegarEdad() {
    // Redirigir sin alert
    setTimeout(() => {
        window.location.href = 'https://www.google.com';
    }, 300);
}

function verificarEdadAlCargar() {
    if (!isAgeVerified) {
        document.getElementById('ageVerificationOverlay').style.display = 'flex';
        document.body.style.overflow = 'hidden';
    } else {
        // Si ya está verificado, aseguramos que el splash esté oculto
        const smokeContainer = document.getElementById('smokeContainer');
        if (smokeContainer) smokeContainer.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// ==================== CONTROL DE MÚSICA AUTOMÁTICA ====================
/**
 * CONFIGURACIÓN DE MÚSICA - PERSONALIZACIÓN
 * ✏️ EDITA ESTOS VALORES PARA CAMBIAR LA MÚSICA:
 */
const MUSICA_CONFIG = {
    duracion: 90,              // ⏱️  Duración en segundos (antes: 60)
    segundoInicial: 19,        // ▶️  Segundo por el que comenzar (antes: 0)
    volumen: 0.3               // 🔊 Volumen de 0.0 a 1.0 (por defecto: 0.3 = 30%)
};

function inicializarMusica() {
    const audio = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    
    // ==================== CONFIGURAR ELEMENTO AUDIO ====================
    audio.src = MUSIC_URL;                              // 🎵 URL definida arriba
    audio.loop = false;                                 // No repetir
    audio.volume = MUSICA_CONFIG.volumen;               // Volumen configurado
    audio.preload = 'none';                             // No precargar para respetar políticas
    
    // ==================== REPRODUCCIÓN AUTOMÁTICA DESPUÉS DEL PRIMER CLICK ====================
    // ✅ Usa { once: true } para ejecutar SOLO UNA VEZ
    document.addEventListener('click', function reproducirMusicaAutomatica() {
        // Posicionar en el segundo inicial deseado
        audio.currentTime = MUSICA_CONFIG.segundoInicial;
        
        // Reproducir
        audio.play().catch(error => {
            console.error('Error al reproducir música:', error);
        });
        
        // Cambiar ícono del botón
        if (musicBtn) musicBtn.textContent = '⏸️';
        
        // ==================== DETENER AUTOMÁTICAMENTE DESPUÉS DE 60 SEGUNDOS ====================
        const duracionMs = MUSICA_CONFIG.duracion * 1000;  // Convertir segundos a milisegundos
        const timerDetener = setTimeout(() => {
            audio.pause();
            audio.currentTime = 0;                          // Reiniciar para próxima reproducción
            if (musicBtn) musicBtn.textContent = '🎵';      // Volver a ícono de play
            clearTimeout(timerDetener);
        }, duracionMs);
    }, { once: true });  // ← IMPORTANTE: { once: true } ejecuta solo una vez
    
    // ==================== CONTROLES MANUALES DEL BOTÓN ====================
    if (musicBtn) {
        musicBtn.addEventListener('click', function(event) {
            event.stopPropagation();  // No dispara el evento de primer click
            
            if (audio.paused) {
                // Reanudar desde donde estaba
                audio.play().catch(error => {
                    console.error('Error al reanudar música:', error);
                });
                musicBtn.textContent = '⏸️';  // Ícono de pausa
            } else {
                // Pausar
                audio.pause();
                musicBtn.textContent = '🎵';  // Ícono de play
            }
        });
    }
}

// ==================== FORMULARIO DE COMPRA ====================
function abrirFormularioCompra() {
    if (carrito.length === 0) {
        mostrarNotificacion('⚠️ Tu carrito está vacío', 'Agrega productos primero');
        return;
    }
    
    // Cerrar el carrito automáticamente
    closeCartSidebar();
    
    // Pequeño retraso para permitir la transición visual del carrito
    setTimeout(() => {
        actualizarResumenPedido();
        document.getElementById('checkoutModal').style.display = 'flex';
        document.getElementById('checkoutOverlay').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }, 100);
}

function cerrarFormularioCompra() {
    document.getElementById('checkoutModal').style.display = 'none';
    document.getElementById('checkoutOverlay').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function formatearPrecio(valor) {
    const numero = parseFloat(valor);
    if (isNaN(numero)) return '0 COP';
    return new Intl.NumberFormat('es-CO').format(numero) + ' COP';
}

function actualizarResumenPedido() {
    const orderItems = document.getElementById('orderItems');
    const orderTotal = document.getElementById('orderTotal');
    
    orderItems.innerHTML = '';
    let total = 0;
    
    carrito.forEach(item => {
        const subtotal = parseFloat(item.precio) * parseInt(item.cantidad);
        total += subtotal;
        
        const itemHTML = `
            <div class="order-item">
                <span>${item.nombre} x${item.cantidad}</span>
                <span>${formatearPrecio(subtotal)}</span>
            </div>
        `;
        orderItems.innerHTML += itemHTML;
    });
    
    orderTotal.textContent = formatearPrecio(total);
}

function toggleNequiInfo() {
    const method = document.querySelector('input[name="paymentMethod"]:checked').value;
    const nequiAlert = document.getElementById('nequiAlert');
    
    if (method === 'nequi') {
        nequiAlert.style.display = 'block';
    } else {
        nequiAlert.style.display = 'none';
    }
}

// ==================== ENVÍO POR WHATSAPP (DESDE FORMULARIO) ====================
function enviarPorWhatsapp() {
    // Obtener datos del formulario
    const nombre = document.getElementById('clientName').value.trim();
    const edad = parseInt(document.getElementById('clientAge').value);
    const direccion = document.getElementById('clientAddress').value.trim();
    const telefono = document.getElementById('clientPhone').value.trim();
    const metodoPago = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    // ===== VALIDACIONES SIN ALERTS =====
    if (!nombre) {
        mostrarNotificacion('❌ Campo requerido', 'Por favor ingresa tu nombre');
        return;
    }
    
    if (!edad || edad < 18) {
        mostrarNotificacion('❌ Edad inválida', 'Debes ser mayor de 18 años');
        return;
    }
    
    if (!direccion) {
        mostrarNotificacion('❌ Campo requerido', 'Por favor ingresa tu dirección');
        return;
    }
    
    // ===== GENERAR MENSAJE =====
    let mensaje = `Hola, quiero hacer un pedido:\n\n`;
    mensaje += `🛒 *PRODUCTOS:*\n`;
    mensaje += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    
    let total = 0;
    carrito.forEach((item, index) => {
        const subtotal = parseFloat(item.precio) * parseInt(item.cantidad);
        total += subtotal;
        mensaje += `${index + 1}. ${item.nombre}\n`;
        mensaje += `   Cantidad: ${item.cantidad}\n`;
        mensaje += `   Precio: ${formatearPrecio(parseFloat(item.precio))} c/u\n`;
        mensaje += `   Subtotal: ${formatearPrecio(subtotal)}\n\n`;
    });
    
    mensaje += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    mensaje += `💰 *TOTAL: ${formatearPrecio(total)}*\n`;
    mensaje += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    mensaje += `👤 *NOMBRE:* ${nombre}\n`;
    mensaje += `🎂 *EDAD:* ${edad} años\n`;
    mensaje += `📍 *DIRECCIÓN:* ${direccion}\n`;
    
    if (telefono) {
        mensaje += `📞 *TELÉFONO:* ${telefono}\n`;
    }
    
    mensaje += `\n💳 *MÉTODO DE PAGO:* ${metodoPago.toUpperCase()}\n`;
    
    if (metodoPago === 'nequi') {
        mensaje += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        mensaje += `💸 *PAGO POR NEQUI*\n`;
        mensaje += `Número: 3104433445\n`;
        mensaje += `📸 Envía comprobante por WhatsApp\n`;
        mensaje += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    }
    
    // ⚠️ CRÍTICO: window.open() DEBE ejecutarse INMEDIATAMENTE en el contexto del click
    // NO usar setTimeout - los navegadores bloquean popups retrasados
    const urlWhatsapp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
    window.open(urlWhatsapp, '_blank');
    
    // Limpieza visual DESPUÉS
    cerrarFormularioCompra();
    mostrarConfirmacion();
    carrito = [];
    document.getElementById('checkoutForm').reset();
    updateCart();
}

function mostrarConfirmacion() {
    const confirmacion = document.createElement('div');
    confirmacion.className = 'confirmation-toast';
    confirmacion.innerHTML = `
        <div class="toast-content">
            <span>✅ ¡Pedido enviado!</span>
            <small>WhatsApp se ha abierto en una nueva ventana</small>
        </div>
    `;
    document.body.appendChild(confirmacion);
    
    setTimeout(() => {
        confirmacion.classList.add('show');
    }, 50);
    
    setTimeout(() => {
        confirmacion.classList.remove('show');
        setTimeout(() => confirmacion.remove(), 300);
    }, 4000);
}

// ==================== NOTIFICACIONES VISUALES (Sin alerts/prompts) ====================
function mostrarNotificacion(titulo, mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'custom-notification';
    notificacion.innerHTML = `
        <div class="notification-content">
            <div class="notification-title">${titulo}</div>
            <div class="notification-message">${mensaje}</div>
            <div class="notification-progress"></div>
        </div>
    `;
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.classList.add('show');
    }, 50);
    
    setTimeout(() => {
        notificacion.classList.remove('show');
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}

// ==================== ANIMACIÓN DEL SPLASH ====================
function ocultarSplash() {
    const smokeContainer = document.getElementById('smokeContainer');
    if (smokeContainer) {
        setTimeout(() => {
            smokeContainer.classList.add('hidden');
            smokeContainer.style.display = 'none';
        }, 2400);
    }
}

// ==================== PRODUCTOS BASE (REALES) ====================
const productos = [
    {
        id: 1,
        nombre: 'Sweet Mint',
        precio: 30000,
        precioOriginal: 35000,
        categoria: 'pod',
        descripcion: 'Un soplo de dulzura refrescante. Menta suave y equilibrada con un toque azucarado.',
        imagen: 'assets/sweet-mint.png'
    },
    {
        id: 2,
        nombre: 'Clear',
        precio: 30000,
        precioOriginal: 35000,
        categoria: 'pod',
        descripcion: 'La pureza máxima del vapor. Una calada cristalina y neutra, ideal para simplicidad.',
        imagen: 'assets/clear.png'
    },
    {
        id: 3,
        nombre: 'Lemon Lime',
        precio: 30000,
        precioOriginal: 35000,
        categoria: 'pod',
        descripcion: 'Una explosión cítrica y vibrante. La combinación perfecta de limón ácido y lima jugosa.',
        imagen: 'assets/lemon-lime.png'
    },
    {
        id: 4,
        nombre: 'Strawberry Banana',
        precio: 30000,
        precioOriginal: 35000,
        categoria: 'pod',
        descripcion: 'El clásico batido, ahora en vape. Una combinación cremosa de fresas y plátano.',
        imagen: 'assets/strawberry-banana.png'
    }
];

// ==================== CARRITO ====================
let carrito = [];

// ==================== DOM ELEMENTS ====================
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const productsGrid = document.getElementById('productsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

// ==================== CART FUNCTIONS ====================
function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

function addToCart(id, price, name) {
    const numPrice = parseFloat(price);
    const existingItem = carrito.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.cantidad = parseInt(existingItem.cantidad) + 1;
    } else {
        const producto = productos.find(p => p.id === id) || { id, nombre: name, precio: numPrice };
        carrito.push({
            ...producto,
            precio: numPrice,
            cantidad: 1
        });
    }
    
    updateCart();
    mostrarNotificacionCarrito({ id, price: numPrice, name });
}

function removeFromCart(id) {
    carrito = carrito.filter(item => item.id !== id);
    updateCart();
}

function updateQuantity(id, change) {
    const item = carrito.find(item => item.id === id);
    if (item) {
        item.cantidad = parseInt(item.cantidad) + parseInt(change);
        if (item.cantidad <= 0) {
            removeFromCart(id);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    // Actualizar contador
    const totalItems = carrito.reduce((sum, item) => sum + parseInt(item.cantidad), 0);
    cartCount.textContent = totalItems;

    // Actualizar items en el carrito
    if (carrito.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        cartTotal.textContent = '0 COP';
    } else {
        cartItems.innerHTML = carrito.map(item => `
            <div class="cart-item">
                <div class="cart-item-name">${item.nombre}</div>
                <div class="cart-item-price">${formatearPrecio(parseFloat(item.precio) * parseInt(item.cantidad))}</div>
                <div class="cart-item-controls">
                    <div>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="quantity">${item.cantidad}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            </div>
        `).join('');

        // Actualizar total
        const total = carrito.reduce((sum, item) => sum + (parseFloat(item.precio) * parseInt(item.cantidad)), 0);
        cartTotal.textContent = formatearPrecio(total);
    }

    // Guardar carrito en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
}

// ==================== PRODUCTOS ====================
let filtroActual = 'todos';

function renderProducts(filtro = 'todos') {
    filtroActual = filtro;
    
    const productosFiltrados = filtro === 'todos' 
        ? productos 
        : productos.filter(p => p.categoria === filtro);

    productsGrid.innerHTML = productosFiltrados.map(producto => `
        <div class="product-card">
            <div class="product-image">
                <img src="${producto.imagen}" alt="${producto.nombre}" onerror="this.src='https://via.placeholder.com/250/1a1a2e/00ff88?text=Image+Missing'">
            </div>
            <div class="product-info">
                <h3 class="product-name">${producto.nombre}</h3>
                <p class="product-description">${producto.descripcion}</p>
                <div class="product-price">
                    ${producto.precioOriginal ? `<span class="price-original">$${producto.precioOriginal.toLocaleString('de-DE')}</span>` : ''}
                    <span class="price-sale">$${producto.precio.toLocaleString('de-DE')}</span>
                </div>
                <button class="btn btn-primary add-to-cart-btn" onclick="addToCart(${producto.id}, ${producto.precio}, '${producto.nombre}')">
                    Añadir al Carrito
                </button>
            </div>
        </div>
    `).join('');

    // Agregar animación de scroll
    document.querySelectorAll('.product-card').forEach((card, index) => {
        card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`;
    });
}

// ==================== FILTROS ====================
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remover clase active de todos los botones
        filterBtns.forEach(b => b.classList.remove('active'));
        // Agregar clase active al botón clickeado
        btn.classList.add('active');
        // Renderizar productos filtrados
        renderProducts(btn.dataset.filter);
    });
});

// ==================== MENÚ MÓVIL ====================
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ==================== CARRITO ====================
cartBtn.addEventListener('click', toggleCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);

// Prevenir que el click en el carrito cierre el sidebar
cartSidebar.addEventListener('click', (e) => {
    e.stopPropagation();
});

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Aplicar observador a elementos con clase scroll-fade
document.querySelectorAll('.product-card, .feature-card, .oferta-card').forEach(el => {
    el.classList.add('scroll-fade');
    observer.observe(el);
});

// ==================== SMOOTH SCROLL PARA BOTONES ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== ANIMACIÓN DE NÚMEROS DURANTE SCROLL ====================
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ==================== FORMULARIO DE CONTACTO ====================
const contactForm = document.querySelector('.contacto-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Mensaje enviado! Nos pondremos en contacto pronto.');
        contactForm.reset();
    });
}

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', () => {
    // El splash se manejará dentro de la verificación de edad
    verificarEdadAlCargar();

    // Renderizar productos iniciales
    renderProducts();

    // Restaurar carrito del localStorage
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        updateCart();
    }

    // Agregar animación de entrada a secciones
    const sections = document.querySelectorAll('.catalogo, .ofertas, .features, .contacto');
    sections.forEach(section => {
        section.classList.add('scroll-fade');
        observer.observe(section);
    });
});

// ==================== EFECTOS DE PARALLAX EN HERO ====================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollY = window.pageYOffset;
    
    if (hero) {
        hero.style.backgroundPosition = `center ${scrollY * 0.5}px`;
    }
});

// ==================== CERRAR MENÚ AL HACER SCROLL ====================
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ==================== AGREGAR TOOLTIPS Y EFECTOS ADICIONALES ====================
document.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains('btn-primary')) {
        // Efecto de ripple en botones
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
    }
});

// ==================== NOTIFICACIONES DEL CARRITO ====================
function showCartNotification() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #00ff88, #0099ff);
        color: #0a0e27;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 300;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 30px rgba(0, 255, 136, 0.4);
    `;
    notification.textContent = '✓ Añadido al carrito';
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Interceptar todos los botones de añadir al carrito
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        showCartNotification();
    }
});

// ==================== MODO OSCURO/CLARO OPCIONAL ====================
function toggleDarkMode() {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('light-mode') ? 'off' : 'on');
}

// Restaurar preferencia de modo oscuro
const darkModePreference = localStorage.getItem('darkMode');
if (darkModePreference === 'off') {
    document.body.classList.add('light-mode');
}

// ==================== FUNCIONALIDAD DE BÚSQUEDA AVANZADA ====================
function searchProducts(query) {
    const resultados = productos.filter(p => 
        p.nombre.toLowerCase().includes(query.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(query.toLowerCase())
    );
    
    productsGrid.innerHTML = resultados.length > 0
        ? resultados.map(producto => `
            <div class="product-card">
                <div class="product-image">
                    <img src="https://via.placeholder.com/250/1a1a2e/00ff88?text=${encodeURIComponent(producto.nombre)}" alt="${producto.nombre}">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${producto.nombre}</h3>
                    <p class="product-description">${producto.descripcion}</p>
                    <p class="product-price">$${producto.precio.toFixed(2)}</p>
                    <button class="btn btn-primary add-to-cart-btn" onclick="addToCart(${producto.id}, ${producto.precio}, '${producto.nombre}')">
                        Añadir al Carrito
                    </button>
                </div>
            </div>
        `).join('')
        : '<p style="grid-column: 1/-1; text-align: center; color: #b0b8d4;">No se encontraron productos</p>';
}

// ==================== VALIDACIÓN DE EDAD INTEGRADA ====================
function checkAge() {
    verificarEdadAlCargar();
}

// Ejecutar verificación de edad al cargar la página
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        checkAge();
        inicializarMusica();
    });
} else {
    checkAge();
    inicializarMusica();
}

// ==================== INTERACTIVE TOAST LOGIC ====================
function mostrarNotificacionCarrito(producto) {
    // Eliminar notificación anterior si existe
    const existing = document.querySelector('.cart-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'cart-toast';
    
    // Buscar emoji o imagen del producto si existe
    const pInfo = productos.find(p => p.id === producto.id) || { imagen: '📦' };
    
    toast.innerHTML = `
        <div class="toast-header">
            <span>✨ ¡Excelente elección!</span>
        </div>
        <div class="toast-body">
            <div class="toast-img">${pInfo.imagen}</div>
            <div class="toast-info">
                <strong>${producto.name}</strong>
                <p>Ha sido añadido a tu carrito</p>
            </div>
        </div>
        <div class="toast-btns">
            <button class="btn btn-outline toast-btn" onclick="this.parentElement.parentElement.remove()">Seguir Comprando</button>
            <button class="btn btn-primary toast-btn" onclick="openCart(); this.parentElement.parentElement.remove()">Ver Carrito</button>
        </div>
        <div class="toast-progress"></div>
    `;

    document.body.appendChild(toast);

    // Animación de entrada
    setTimeout(() => toast.classList.add('show'), 50);

    // Animación de barra de progreso
    const progress = toast.querySelector('.toast-progress');
    progress.style.transition = 'width 5s linear';
    setTimeout(() => progress.style.width = '0%', 100);

    // Auto-eliminar después de 5 segundos
    const timer = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 5000);
}

// ==================== GLOBAL NAVIGATION LISTENERS ====================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCartSidebar();
        cerrarFormularioCompra();
        // Cerrar cualquier toast abierto
        const toasts = document.querySelectorAll('.cart-toast');
        toasts.forEach(t => t.remove());
    }
});

// Cerrar carrito al hacer click en el overlay (asegurar que esté vinculado)
if (cartOverlay) {
    cartOverlay.addEventListener('click', closeCartSidebar);
}

// ==================== CONSOLA DE UTILIDADES ====================
console.log('%c🎉 ¡Bienvenido a Wizkha Store!', 'color: #00ff88; font-size: 16px; font-weight: bold;');
console.log('%cUtiliza la funcionalidad de compra para explorar nuestros productos premium.', 'color: #0099ff; font-size: 14px;');
