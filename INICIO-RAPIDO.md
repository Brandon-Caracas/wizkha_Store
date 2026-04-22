# 🚀 INICIO RÁPIDO - Wizkha Store

## 🎯 5 Pasos para Empezar

### 1️⃣ Abre la Página
```
Abre en tu navegador: index.html
o
Haz doble click en: index.html
```

✅ **Resultado esperado:** Verás la página con hero section animado, navbar y catálogo

---

### 2️⃣ Explora el Sitio

| Sección | Qué Esperar |
|---------|------------|
| **Hero** | Banner grande con animaciones, botón "Explorar Productos" |
| **Navbar** | Logo, menú, botón carrito (🛒 0) |
| **Catálogo** | Grid de 9 productos con filtros |
| **Ofertas** | 3 productos en promoción |
| **Contacto** | Formulario + info de contacto |

---

### 3️⃣ Prueba el Carrito

```
1. Haz click en "Añadir al Carrito" en cualquier producto
2. Verás notificación verde: "✓ Añadido al carrito"
3. Contador en navbar aumenta (0 → 1)
4. Carrito sidebar se abre automáticamente
```

✅ **Prueba completada**

---

### 4️⃣ Gestiona tu Carrito

**Aumentar/Disminuir cantidad:**
- Botón `+`: aumenta cantidad
- Botón `−`: disminuye cantidad
- Total se recalcula automáticamente

**Eliminar producto:**
- Click en botón 🗑️
- Producto desaparece

**Cerrar carrito:**
- Click en `✕` en esquina superior
- Click fuera del carrito
- El carrito se guarda automáticamente

---

### 5️⃣ Prueba en Móvil

**En Desktop (DevTools):**
```
1. Abre DevTools: F12 o Ctrl+Shift+I
2. Click en icono móvil (Ctrl+Shift+M)
3. Ancho: 480px (móvil pequeño)
```

**Qué cambia:**
- Menú hamburguesa (≡) aparece
- Grid 1 columna
- Carrito a pantalla completa
- Fuentes más grandes

✅ **Todo se vé bien en móvil**

---

## 📂 Archivos Incluidos

```
📁 Wizkha_Store/
├── 📄 index.html           ← ABRE ESTO en navegador
├── 🎨 styles.css           ← Estilos y animaciones
├── ⚙️ script.js            ← Funcionalidad
├── 📖 README.md            ← Guía completa
├── 🎯 INICIO-RAPIDO.md     ← Este archivo
├── 🛠️ PERSONALIZACION.md   ← Cómo personalizar
├── 🌐 INTEGRACION-BACKEND.md ← Para developers
└── ✅ VERIFICACION.md      ← Checklist de testing
```

---

## 🎨 Personalización Rápida

### Cambiar Nombre de la Tienda
**En `index.html` - línea ~25:**
```html
<h1>Tu Nombre Aquí</h1>
```

### Cambiar Colores Principales
**En `styles.css` - línea ~6:**
```css
--primary-color: #00ff88;      /* Cambiar este color */
--secondary-color: #0099ff;    /* Y este */
--accent-color: #ff00ff;       /* Y este */
```

### Agregar Más Productos
**En `script.js` - línea ~5 (array `productos`):**
```javascript
{
    id: 10,
    nombre: 'Tu Producto',
    precio: 99.99,
    categoria: 'pod',
    descripcion: 'Descripción',
    imagen: '⚡'
}
```

📚 **Para más detalles:** Ver [PERSONALIZACION.md](PERSONALIZACION.md)

---

## ⚡ Características Principales

- ✅ **100% Responsive** - Perfecto en móvil, tablet y desktop
- ✅ **Animaciones Suave** - Entrada, hover, scroll
- ✅ **Carrito Funcional** - Añadir, eliminar, actualizar
- ✅ **Diseño Moderno** - Colores neón, efecto futurista
- ✅ **Mobile-First** - Optimizado para teléfonos
- ✅ **Sin Dependencias** - Pure HTML, CSS, JavaScript
- ✅ **LocalStorage** - El carrito persiste
- ✅ **Filtros** - Por categoría de productos

---

## 🎬 Acciones Clave

### Botones y Links
| Acción | Resultado |
|--------|-----------|
| Click en "Explorar Productos" | Scroll a catálogo |
| Click en filtro (Pod/Box/Pen) | Filtra productos |
| Click en "Añadir al Carrito" | Añade producto, abre carrito |
| Click en icono carrito 🛒 | Abre/cierra sidebar |
| Click en `+` / `−` | Más/menos cantidad |
| Click en 🗑️ | Elimina del carrito |
| Click en enlace contacto | Scroll a contacto |

---

## 🔧 Troubleshooting

### "No veo la página"
```
✓ Asegúrate de estar en la misma carpeta que index.html
✓ En Windows: doble click en index.html
✓ En Mac: double click en index.html
✓ En Linux: abre con navegador
```

### "Las animaciones no funcionan"
```
✓ Abre DevTools (F12) - No debe haber errores
✓ Recarga: Ctrl+F5 (fuerza recarga)
✓ Cierra caché del navegador
```

### "El carrito no guarda"
```
✓ Comprueba que JavaScript está habilitado
✓ No estés en modo privado/incógnito
✓ LocalStorage debe estar habilitado
```

### "Móvil no se ve bien"
```
✓ Abre DevTools (F12)
✓ Click en icono móvil (o Ctrl+Shift+M)
✓ Ajusta ancho a 480px
✓ Recarga página
```

---

## 🌍 URLs de Ayuda

- [HTML en Mozilla](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/grid)
- [JavaScript Moderno](https://javascript.info/)
- [Coolors - Paletas de Color](https://coolors.co)

---

## 📊 Estadísticas

| Métrica | Valor |
|---------|-------|
| Líneas HTML | ~300 |
| Líneas CSS | ~900 |
| Líneas JS | ~400 |
| Productos | 9 |
| Ofertas | 3 |
| Secciones | 6 |
| Breakpoints Mobile | 3 |

---

## 🎯 Próximos Pasos

1. **Personalizar colores y nombre** (5 min)
2. **Agregar tus productos** (10 min)
3. **Cambiar información de contacto** (5 min)
4. **Probar en móvil** (5 min)
5. **¡Compartir con amigos!** 🚀

**Total: ~30 minutos**

---

## 💡 Consejos Profesionales

1. **Usa DevTools constantemente** (F12)
   - Verifica errores en Console
   - Prueba en diferentes tamaños
   
2. **Guarda cambios** 
   - Editor debería auto-guardar
   - Si no: Ctrl+S

3. **Recarga con Ctrl+F5**
   - Limpia caché del navegador
   - Necesario para ver cambios CSS

4. **Haz backup**
   - Copia la carpeta antes de hacer cambios
   - Seguro si algo sale mal

5. **Lee los comentarios**
   - Archivos tienen comentarios útiles
   - Explican secciones principales

---

## 🎉 ¡Estás Listo!

### Resumen Rápido:
1. **Abre `index.html`** ← Ahora mismo
2. **Prueba el carrito** ← Añade productos
3. **Ve mobile** ← DevTools F12
4. **Personaliza** ← Cambia colores/nombre
5. **¡Disfruta!** ← Tu tienda está lista 🚀

---

## 📞 Documentación

| Documento | Para Qué |
|-----------|----------|
| [README.md](README.md) | Guía completa |
| [PERSONALIZACION.md](PERSONALIZACION.md) | Cambiar estilos |
| [INTEGRACION-BACKEND.md](INTEGRACION-BACKEND.md) | Conectar servidor |
| [VERIFICACION.md](VERIFICACION.md) | Checklist completo |

---

## 🚀 ¡Vamos!

**Haz doble click en `index.html` y comienza a explorar** ⚡

---

*Wizkha Store - Tienda de Vaporizadores Moderna*

*Hecho con ❤️ para ti*

**Último actualizado: 2024**
