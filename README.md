# 🎉 Wizkha Store - Tienda de Vaporizadores

Una página web moderna, responsive y optimizada para móviles para la venta de vaporizadores con un diseño futurista y atractivo.

## ✨ Características Principales

### 📱 Diseño Mobile-First Responsive
- **Optimizado para teléfonos móviles** con interfaz intuitiva
- Totalmente responsive para tablets y desktops
- Menú hamburguesa adaptable para móviles
- Touch-friendly buttons y controls

### 🎨 Diseño Moderno y Futurista
- **Colores neón**: Verde neón (#00ff88), azul (#0099ff), magenta (#ff00ff)
- Fondo oscuro (#0a0e27) para mejor experiencia nocturna
- Degradados atractivos y bordes redondeados
- Efectos de brillo y sombra personalizados

### ⚡ Animaciones Suaves
- **Animaciones de entrada**: Elementos se deslizan y aparecen al cargar
- **Efectos hover**: Botones y tarjetas se transforman al pasar el cursor
- **Animaciones de scroll**: Los elementos se animan cuando entran en vista
- **Efectos flotantes**: Iconos que flotan continuamente en el hero
- **Transiciones suave**: Todas las interacciones tienen transiciones elegantes

### 🛍️ Carrito de Compras Funcional
- **Sidebar lateral**: Carrito elegante que se desliza desde la derecha
- **Gestión de cantidad**: Aumentar/disminuir cantidad de productos
- **Total automático**: Cálculo dinámico del total
- **Persistencia**: El carrito se guarda en localStorage
- **Notificaciones**: Confirmación visual al añadir productos

### 📦 Catálogo de Productos
- **9 productos predefinidos** con categorías
- **Filtros funcionales**: Por tipo (Pod Mods, Box Mods, Pen Style)
- **Animaciones de producto**: Cada tarjeta se anima al aparecer
- **Información completa**: Nombre, descripción, precio

### 🎯 Secciones
1. **Hero Section**: Banner impactante con animaciones
2. **Catálogo**: Grid responsive con filtros
3. **Ofertas Destacadas**: Productos en promoción con descuentos
4. **Características**: Beneficios de los productos
5. **Contacto**: Formulario de contacto y redes sociales
6. **Footer**: Información legal

### 🔐 Características UX Avanzadas
- **Validación de edad**: Verificación de mayoría de edad
- **Búsqueda de productos**: Función no implementada en HTML pero lista en JS
- **Formulario de contacto**: Validación básica
- **Tema oscuro optimizado**: Reduce fatiga visual
- **Scrollbar personalizado**: Estilos personalizados

## 🚀 Cómo Usar

1. **Abre el archivo** `index.html` en tu navegador
2. **Explora los productos**: Desplázate por el catálogo
3. **Filtra por categoría**: Usa los botones de filtro
4. **Añade al carrito**: Haz clic en "Añadir al Carrito"
5. **Ve tu carrito**: Haz clic en el icono del carrito (🛒)
6. **Gestiona tu compra**: Aumenta/disminuye cantidades o elimina productos

## 📱 Características Mobile-First

- **Menú hamburguesa automático** en pantallas < 768px
- **Grid responsive** que se adapta del 1:4 al 1:1
- **Botones grandes** para fácil interacción con dedos
- **Overlay overlay** con blur para mejor accesibilidad
- **Scroll suave** optimizado para móviles

## 🎨 Personalización

### Cambiar Colores
Edita las variables en `styles.css`:
```css
:root {
    --primary-color: #00ff88;  /* Color principal */
    --secondary-color: #0099ff; /* Color secundario */
    --accent-color: #ff00ff;     /* Color de acento */
    --dark-bg: #0a0e27;          /* Fondo oscuro */
}
```

### Agregar Productos
En `script.js`, edita el array `productos`:
```javascript
{
    id: 10,
    nombre: 'Tu Producto',
    precio: 99.99,
    categoria: 'pod',
    descripcion: 'Descripción aquí',
    imagen: '✨'
}
```

### Cambiar Contacto
Edita la sección de contacto en `index.html`:
- Dirección
- Teléfono
- Email
- Redes sociales

## 🔧 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsivo con media queries
- **JavaScript Vanilla**: Interactividad sin dependencias
- **localStorage**: Persistencia del carrito
- **IntersectionObserver**: Animaciones de scroll eficientes

## 📊 Compatibilidad

- ✅ Chrome/Edge modernos
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS Safari, Chrome Mobile, etc.)

## 💡 Funcionalidades Avanzadas

### Sistema de Carrito
```javascript
addToCart(id, price, name) // Añadir al carrito
removeFromCart(id)          // Eliminar del carrito
updateQuantity(id, change)  // Cambiar cantidad
```

### Búsqueda
```javascript
searchProducts(query)  // Buscar productos por nombre o descripción
```

### Animaciones de Observador
Los elementos se animan automáticamente cuando entran en vista usando `IntersectionObserver` para mejor rendimiento.

## 📸 Estructura de Archivos

```
Wizkha_Store/
├── index.html      # Estructura HTML
├── styles.css      # Estilos y animaciones
├── script.js       # Lógica interactiva
├── README.md       # Este archivo
└── .gitignore      # Archivos ignorados por Git
```

## 🎯 Optimizaciones de Performance

- **CSS Grid**: Layouts eficientes
- **Transiciones GPU**: Animaciones suave con `transform` y `opacity`
- **Lazy Loading**: Imágenes con placeholder
- **Event Delegation**: Gestión eficiente de eventos
- **LocalStorage**: Sin necesidad de servidor para el carrito

## 📱 Breakpoints Responsive

- **Desktop**: 768px+
- **Tablet**: 481px - 768px
- **Mobile**: < 480px

## 🔒 Características de Seguridad

- ✅ Validación de edad implementada
- ✅ Disclaimer de mayoría de edad
- ✅ Sin datos sensibles almacenados
- ✅ Validación de formularios básica

## 🚀 Mejoras Futuras

- [ ] Backend para procesamiento de pagos
- [ ] Sistema de autenticación de usuarios
- [ ] Base de datos de productos
- [ ] Email de confirmación
- [ ] Seguimiento de pedidos
- [ ] Reviews y comentarios
- [ ] Wishlist
- [ ] Integración de pasarelas de pago (Stripe, PayPal)

## 📞 Soporte

Para preguntas o sugerencias, contacta a través del formulario de contacto en la página.

---

**¡Hecho con ❤️ para la comunidad de vapeo!**

*Uso solo para mayores de 18 años*
