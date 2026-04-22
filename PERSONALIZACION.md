# 🎨 Guía de Personalización Rápida - VaperTech Pro

## 🎯 Cambios Más Comunes

### 1️⃣ Cambiar el Nombre de la Tienda

**En `index.html`:**
```html
<!-- Línea ~25 -->
<span class="logo-icon">⚡</span>
<h1>Parchados Vapes</h1>  <!-- CAMBIAR AQUÍ -->
```

**En `index.html` - Título de la página:**
```html
<!-- Línea ~4 -->
<title>Parchados Vapes - Vaporizadores Premium</title>  <!-- CAMBIAR AQUÍ -->
```

### 2️⃣ Cambiar Colores

**En `styles.css` - Variables CSS (línea ~5-15):**
```css
:root {
    --primary-color: #00ff88;      /* Verde neón → cambiar a tu color */
    --primary-dark: #00cc6a;       /* Verde más oscuro */
    --secondary-color: #0099ff;    /* Azul → cambiar a tu color */
    --accent-color: #ff00ff;       /* Magenta → cambiar a tu color */
    --dark-bg: #0a0e27;            /* Fondo oscuro */
    --dark-card: #1a1f3a;          /* Cards */
    --text-primary: #ffffff;       /* Texto principal */
    --text-secondary: #b0b8d4;     /* Texto secundario */
}
```

**Paletas de colores sugeridas:**
- **Cyberpunk**: `#ff006e`, `#8338ec`, `#3a86ff`
- **Verde Neon**: `#00ff88`, `#0099ff`, `#ff00ff`
- **Rosa Metal**: `#ff1493`, `#00ced1`, `#1e90ff`
- **Púrpura Oscuro**: `#9d00ff`, `#ff006e`, `#00f5ff`

### 3️⃣ Agregar Más Productos

**En `script.js` - Array `productos` (línea ~5):**
```javascript
const productos = [
    // ... productos existentes ...
    {
        id: 10,                           // ID único
        nombre: 'Nuevo Producto',         // Nombre del producto
        precio: 89.99,                    // Precio
        categoria: 'pod',                 // Categoría: 'pod', 'box', 'pen'
        descripcion: 'Descripción aquí',  // Descripción corta
        imagen: '⚡'                       // Emoji o URL
    }
];
```

### 4️⃣ Cambiar Información de Contacto

**En `index.html` - Sección Contacto (línea ~270+):**
```html
<div class="contacto-info">
    <h3>Visítanos o Contáctanos</h3>
    <div class="info-item">
        <span class="info-icon">📍</span>
        <p>Tu Dirección Aquí</p>  <!-- CAMBIAR -->
    </div>
    <div class="info-item">
        <span class="info-icon">📱</span>
        <p>+34 123 456 789</p>  <!-- CAMBIAR -->
    </div>
    <div class="info-item">
        <span class="info-icon">✉️</span>
        <p>tu-email@ejemplo.com</p>  <!-- CAMBIAR -->
    </div>
```

### 5️⃣ Cambiar Texto del Hero

**En `index.html` - Hero Section (línea ~75+):**
```html
<h2 class="hero-title">Tu Título Aquí</h2>  <!-- CAMBIAR -->
<p class="hero-subtitle">Tu Subtítulo Aquí</p>  <!-- CAMBIAR -->
```

### 6️⃣ Cambiar Texto de Secciones

**En `index.html`:**
- `<h2 class="section-title">Catálogo de Productos</h2>` → Cambiar titulo
- `<h2 class="section-title">Ofertas Destacadas</h2>` → Cambiar titulos
- Etc.

### 7️⃣ Cambiar Ofertas

**En `index.html` - Sección Ofertas (línea ~150+):**
```html
<div class="oferta-card">
    <div class="oferta-badge">-30%</div>  <!-- Descuento -->
    <img src="..." alt="...">
    <h3>Nombre del Producto</h3>  <!-- CAMBIAR -->
    <p class="oferta-desc">Descripción</p>  <!-- CAMBIAR -->
    <div class="oferta-price">
        <span class="price-original">$89.99</span>  <!-- Precio original -->
        <span class="price-sale">$62.99</span>      <!-- Precio con descuento -->
    </div>
    <!-- El último parámetro es el nombre del producto -->
    <button class="btn btn-primary btn-full add-to-cart-btn" 
            data-price="62.99" data-name="Nombre Aquí">
</div>
```

## 🎨 Cambios de Estilos Avanzados

### Cambiar Velocidad de Animaciones

**En `styles.css`:**
```css
--transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
/* Cambiar 0.3s a velocidad diferente:
   0.2s = más rápido
   0.5s = más lento
   1s = muy lento
*/
```

### Cambiar Radio de Bordes

**En `styles.css` - buscar `border-radius`:**
```css
border-radius: 8px;    /* Pequeño */
border-radius: 15px;   /* Mediano (actual) */
border-radius: 20px;   /* Grande y redondeado */
```

### Cambiar Efectos de Hover

**En `styles.css` - buscar `.product-card:hover`:**
```css
.product-card:hover {
    border-color: var(--primary-color);
    box-shadow: var(--shadow);
    transform: translateY(-10px);  /* Cambiar -10px a otro valor */
}
```

### Cambiar Tamaño de Fuentes

**En `styles.css`:**
```css
.hero-title {
    font-size: 3.5rem;  /* Cambiar este valor */
}

.section-title {
    font-size: 2.5rem;  /* Cambiar este valor */
}
```

## 📱 Cambios Mobile-Specific

**En `styles.css` - Media queries (línea ~500+):**
```css
@media (max-width: 768px) {
    /* Cambios para tablets */
}

@media (max-width: 480px) {
    /* Cambios para móviles */
}
```

## 🔧 Cambios en JavaScript

### Cambiar Mensaje de Carrito Vacío

**En `script.js` - línea ~60:**
```javascript
cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
// Cambiar texto aquí
```

### Cambiar Validación de Edad

**En `script.js` - línea ~290:**
```javascript
if (!confirm('¿Tienes 18 años o más?...')) {
    // Cambiar texto del diálogo
}
```

### Cambiar Notificación de Compra

**En `script.js` - línea ~270:**
```javascript
notification.textContent = '✓ Añadido al carrito';  // Cambiar texto
```

## 🌈 Presets de Temas Rápidos

### Tema Cyberpunk Rosa

```css
--primary-color: #ff006e;
--secondary-color: #8338ec;
--accent-color: #3a86ff;
```

### Tema Verde Oscuro

```css
--primary-color: #10b981;
--secondary-color: #059669;
--accent-color: #34d399;
```

### Tema Naranja Fuego

```css
--primary-color: #ff7f11;
--secondary-color: #ff4500;
--accent-color: #ff0000;
```

### Tema Azul Océano

```css
--primary-color: #00d9ff;
--secondary-color: #0099ff;
--accent-color: #ff00ff;
```

## 📊 Cambiar Grid de Productos

**En `styles.css` - línea ~330:**
```css
.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    /* Cambiar 250px para hacer cards más grandes o pequeñas */
}
```

## 🔐 Desactivar Validación de Edad

**En `script.js` - línea ~335:**
```javascript
// Comentar o eliminar esta seccion:
function checkAge() {
    // ... código ...
}
```

## 📧 Integración Email (Backend requerido)

**En `script.js` - línea ~195:**
```javascript
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Aquí agregar tu lógica de envío de email
    // fetch('/api/send-email', {
    //     method: 'POST',
    //     body: JSON.stringify({...})
    // })
    
    alert('¡Mensaje enviado!');
    contactForm.reset();
});
```

## 🚀 Consejos Profesionales

1. **Usa una herramienta de color**: https://coolors.co para paletas
2. **Prueba en móvil**: Abre en DevTools con vista móvil (F12)
3. **Haz backup**: Guarda una copia antes de cambios grandes
4. **Valida cambios**: Actualiza navegador con Ctrl+F5
5. **Usa variables CSS**: Facilita cambios globales
6. **Mantén coherencia**: mismo estilo en toda la página

## 🐛 Solución de Problemas

**Las animaciones no funcionan:**
- Comproba que CSS está vinculado correctamente
- Usa `ctrl+f5` para limpiar caché

**El carrito no guarda:**
- Comprueba localStorage en DevTools
- Verifica que JavaScript está habilitado

**Colores no se aplican:**
- Verifica nombres válidos de variables CSS
- Usa formato hexadecimal válido: `#RRGGBB`

---

¡Disfruta personalizando tu tienda! 🎉

