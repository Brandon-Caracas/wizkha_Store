# ⚙️ Características Avanzadas Opcionales

Este documento detalla características adicionales que puedes implementar fácilmente en VaperTech Pro.

---

## 1️⃣ Sistema de Búsqueda

### Agregar Input en HTML
**En `index.html` - Después del `<div class="filters">`:**
```html
<div class="search-bar">
    <input type="text" 
           id="searchInput" 
           placeholder="🔍 Busca un producto..." 
           class="search-input">
</div>
```

### Agregar CSS
```css
.search-bar {
    text-align: center;
    margin-bottom: 30px;
}

.search-input {
    width: 100%;
    max-width: 400px;
    padding: 15px;
    border: 2px solid var(--border-color);
    background-color: var(--dark-input);
    color: var(--text-primary);
    border-radius: 25px;
    font-size: 16px;
    transition: var(--transition);
}

.search-input:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
}
```

### JavaScript - La función searchProducts ya existe

---

## 2️⃣ Sistema de Reseñas y Ratings

### Agregar en HTML (dentro de `.product-info`)
```html
<div style="margin-bottom: 10px;">
    <span class="rating">★★★★★</span>
    <span style="font-size: 0.9rem;">（24 reseñas）</span>
</div>
```

---

## 3️⃣ Wishlist (Favoritos)

### JavaScript
```javascript
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}
```

---

## 4️⃣ Cupones de Descuento

### JavaScript
```javascript
const cupones = {
    'VAPE20': 0.20,    // 20% descuento
    'SUMMER10': 0.10,  // 10% descuento
    'FIRST5': 0.05     // 5% descuento
};

let descuentoAplicado = 0;

function aplicarCupon() {
    const codigo = prompt('Ingresa el código de descuento:').toUpperCase();
    
    if (cupones[codigo]) {
        descuentoAplicado = cupones[codigo];
        alert(`Descuento de ${(descuentoAplicado * 100).toFixed(0)}% aplicado!`);
        updateCart();
    } else {
        alert('Código inválido');
    }
}
```

---

## 5️⃣ Modo Tema Oscuro/Claro

### JavaScript
```javascript
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
}

// Restaurar tema al cargar
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
}
```

---

## 6️⃣ Notificaciones Push

### JavaScript
```javascript
function mostrarNotificacion(titulo, mensaje) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(titulo, {
            body: mensaje,
            icon: '⚡'
        });
    }
}

// Pedir permiso
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}
```

---

## 7️⃣ Contador de Stock

```javascript
const productosConStock = productos.map(p => ({
    ...p,
    stock: 150
}));

function mostrarStock(producto) {
    if (producto.stock < 10) {
        return `⚠️ Solo ${producto.stock} disponibles`;
    }
    return 'En stock';
}
```

---

## 8️⃣ Newsletter Subscription

```javascript
function suscribirse(email) {
    const suscriptores = JSON.parse(localStorage.getItem('suscriptores')) || [];
    
    if (!suscriptores.includes(email)) {
        suscriptores.push(email);
        localStorage.setItem('suscriptores', JSON.stringify(suscriptores));
        return true;
    }
    return false;
}
```

---

## 9️⃣ Analytics Básico

```javascript
function registrarEvento(evento, datos = {}) {
    const eventos = JSON.parse(localStorage.getItem('analytics')) || [];
    eventos.push({
        tipo: evento,
        timestamp: new Date(),
        datos: datos
    });
    localStorage.setItem('analytics', JSON.stringify(eventos));
}
```

---

## 🔟 Carrito Compartible

```javascript
function generarLinkCarrito() {
    const carritoEncode = btoa(JSON.stringify(carrito));
    const url = `${window.location.origin}?carrito=${carritoEncode}`;
    navigator.clipboard.writeText(url);
    alert('Link copiado!');
}
```

---

**¡Personaliza tu tienda con estas características! 🚀**
