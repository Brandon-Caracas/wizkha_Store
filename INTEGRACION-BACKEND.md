# 🚀 Guía de Integración con Backend

Este documento proporciona ejemplos de cómo integrar VaperTech Pro con un backend.

## 📋 Tabla de Contenidos
1. [Integración de Pagos](#integración-de-pagos)
2. [Sistema de Base de Datos](#sistema-de-base-de-datos)
3. [API REST](#api-rest)
4. [Autenticación](#autenticación)
5. [Ejemplos Node.js + Express](#ejemplos-nodejs--express)

---

## 💳 Integración de Pagos

### Stripe (Recomendado)

#### En `index.html` - Agregar script de Stripe:
```html
<!-- Antes de </head> -->
<script src="https://js.stripe.com/v3/"></script>
```

#### En `script.js` - Crear elemento de pago:
```javascript
// Inicializar Stripe
const stripe = Stripe('pk_live_YOUR_PUBLIC_KEY_HERE');
const elements = stripe.elements();
const cardElement = elements.create('card');

// Montar elemento de tarjeta en el formulario
const cardForm = document.getElementById('card-element');
if (cardForm) {
    cardElement.mount('#card-element');
}

// Manejar errores
cardElement.on('change', (event) => {
    const displayError = document.getElementById('card-errors');
    if (event.error) {
        displayError.textContent = event.error.message;
    } else {
        displayError.textContent = '';
    }
});

// Procesar pago
async function processPayment(email, amount) {
    const { paymentMethod, error } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: { email }
    });

    if (error) {
        console.log('[error]', error);
    } else {
        // Enviar al backend
        const response = await fetch('/api/create-payment-intent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                paymentMethodId: paymentMethod.id,
                amount: amount,
                email: email
            })
        });
        
        const paymentResult = await response.json();
        
        if (paymentResult.success) {
            alert('¡Pago completado exitosamente!');
            carrito = [];
            updateCart();
        } else {
            alert('Error en el pago: ' + paymentResult.error);
        }
    }
}

// Llamar al hacer clic en "Ir a Comprar"
document.querySelector('.btn-primary:last-child')?.addEventListener('click', () => {
    const email = prompt('Ingresa tu email:');
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    processPayment(email, Math.round(total * 100)); // Stripe requiere centavos
});
```

### PayPal

#### En `index.html` - Agregar script de PayPal:
```html
<!-- Antes de </head> -->
<script src="https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID"></script>
```

#### En `script.js`:
```javascript
paypal.Buttons({
    createOrder: (data, actions) => {
        return actions.order.create({
            purchase_units: [{
                amount: {
                    value: carrito.reduce((sum, item) => 
                        sum + (item.precio * item.cantidad), 0).toFixed(2)
                }
            }]
        });
    },
    onApprove: (data, actions) => {
        return actions.order.capture().then(() => {
            alert('¡Pago completado!');
            carrito = [];
            updateCart();
        });
    }
}).render('#paypal-button-container');
```

---

## 🗄️ Sistema de Base de Datos

### Estructura MongoDB (Recomendado para Node.js)

```javascript
// Productos
db.productos.insertMany([
    {
        _id: ObjectId(),
        nombre: "Cloud X1 Pro",
        precio: 89.99,
        categoria: "pod",
        descripcion: "Batería de 800mAh, mejor sabor, máximo vapor",
        stock: 150,
        imagen: "url-imagen.jpg",
        createdAt: new Date()
    }
]);

// Órdenes
db.ordenes.insertMany([
    {
        _id: ObjectId(),
        usuario_id: ObjectId(),
        items: [
            {
                producto_id: ObjectId(),
                cantidad: 2,
                precio_unitario: 89.99
            }
        ],
        total: 179.98,
        estado: "pendiente", // pendiente, pagado, enviado, entregado
        direccion_envio: {
            calle: "Calle Principal 123",
            ciudad: "Madrid",
            pais: "España",
            codigo_postal: "28001"
        },
        createdAt: new Date()
    }
]);

// Usuarios
db.usuarios.insertMany([
    {
        _id: ObjectId(),
        email: "usuario@ejemplo.com",
        contraseña: "hash_bcrypt",
        nombre: "Juan García",
        telefono: "+34 123 456 789",
        direccion_default: {
            calle: "",
            ciudad: "",
            pais: "",
            codigo_postal: ""
        },
        createdAt: new Date()
    }
]);
```

### Estructura SQL (MySQL/PostgreSQL)

```sql
-- Productos
CREATE TABLE productos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    descripcion TEXT,
    stock INT DEFAULT 0,
    imagen_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuarios
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    contraseña VARCHAR(255) NOT NULL,
    nombre VARCHAR(255),
    telefono VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Órdenes
CREATE TABLE ordenes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT,
    total DECIMAL(10, 2),
    estado VARCHAR(50) DEFAULT 'pendiente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Items de Órdenes
CREATE TABLE orden_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    orden_id INT,
    producto_id INT,
    cantidad INT,
    precio_unitario DECIMAL(10, 2),
    FOREIGN KEY (orden_id) REFERENCES ordenes(id),
    FOREIGN KEY (producto_id) REFERENCES productos(id)
);
```

---

## 🔗 API REST

### Endpoints Recomendados

#### GET - Obtener Productos
```
GET /api/productos
GET /api/productos?categoria=pod
GET /api/productos/:id
```

**Respuesta:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "nombre": "Cloud X1 Pro",
            "precio": 89.99,
            "categoria": "pod",
            "descripcion": "...",
            "stock": 150
        }
    ]
}
```

#### POST - Crear Orden
```
POST /api/ordenes
Content-Type: application/json

{
    "usuario_id": 1,
    "items": [
        {
            "producto_id": 1,
            "cantidad": 2
        }
    ],
    "direccion_envio": {
        "calle": "Calle Principal 123",
        "ciudad": "Madrid",
        "pais": "España",
        "codigo_postal": "28001"
    }
}
```

#### GET - Obtener Órdenes del Usuario
```
GET /api/usuarios/:id/ordenes
Authorization: Bearer TOKEN
```

#### POST - Procesar Pago
```
POST /api/pagos
Content-Type: application/json

{
    "orden_id": 123,
    "metodo_pago": "tarjeta",
    "monto": 179.98,
    "stripe_token": "tok_......"
}
```

---

## 🔐 Autenticación

### Ejemplo con JWT (JSON Web Tokens)

#### Registro
```javascript
async function register(email, password, nombre) {
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email,
            password,
            nombre
        })
    });
    
    const data = await response.json();
    
    if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        return true;
    }
    return false;
}
```

#### Login
```javascript
async function login(email, password) {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email,
            password
        })
    });
    
    const data = await response.json();
    
    if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        window.location.href = '/';
        return true;
    }
    return false;
}
```

#### Hacer Requests Autenticados
```javascript
async function fetchProtegido(endpoint) {
    const token = localStorage.getItem('token');
    
    const response = await fetch(endpoint, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
    
    return response.json();
}
```

---

## 🟢 Ejemplos Node.js + Express

### Instalación
```bash
npm init -y
npm install express cors mongoose dotenv bcrypt jsonwebtoken stripe body-parser
npm install -D nodemon
```

### `server.js`
```javascript
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(err => console.log('Error:', err));

// Rutas
app.get('/api/productos', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json({ success: true, data: productos });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.post('/api/ordenes', async (req, res) => {
    try {
        const orden = new Orden(req.body);
        await orden.save();
        res.json({ success: true, data: orden });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuario = await Usuario.findOne({ email });
        
        if (!usuario || !await usuario.compararContraseña(password)) {
            return res.status(401).json({ success: false, error: 'Credenciales inválidas' });
        }
        
        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET);
        res.json({ success: true, token, usuario });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
```

### `models/Producto.js`
```javascript
const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
    nombre: String,
    precio: Number,
    categoria: String,
    descripcion: String,
    stock: Number,
    imagen: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Producto', productoSchema);
```

### `models/Orden.js`
```javascript
const mongoose = require('mongoose');

const ordenSchema = new mongoose.Schema({
    usuario_id: mongoose.Schema.Types.ObjectId,
    items: [{
        producto_id: mongoose.Schema.Types.ObjectId,
        cantidad: Number,
        precio_unitario: Number
    }],
    total: Number,
    estado: { type: String, default: 'pendiente' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Orden', ordenSchema);
```

### `.env`
```
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/vapertech
JWT_SECRET=tu_secreto_jwt_aqui
STRIPE_SECRET_KEY=sk_test_...
PORT=5000
```

---

## 📨 Envío de Emails

### Mailgun
```javascript
const mailgun = require('mailgun.js');
const FormData = require('form-data');

const mg = new mailgun(FormData);

function enviarEmailConfirmacion(email, ordenId) {
    mg.messages.create(process.env.MAILGUN_DOMAIN, {
        from: "VaperTech Pro <noreply@vapertech.com>",
        to: email,
        subject: `Orden #${ordenId} Confirmada`,
        html: `
            <h2>¡Gracias por tu compra!</h2>
            <p>Tu orden #${ordenId} ha sido confirmada.</p>
            <p>Te enviaremos un email cuando se envíe tu paquete.</p>
        `
    })
    .then(msg => console.log(msg))
    .catch(err => console.log(err));
}
```

---

## 📱 Actualización del Frontend

### Obtener Productos del Backend
```javascript
// Reemplazar la función renderProducts actual
async function renderProducts(filtro = 'todos') {
    try {
        const url = filtro === 'todos' 
            ? '/api/productos'
            : `/api/productos?categoria=${filtro}`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success) {
            productos = data.data;
            // Renderizar normalmente
        }
    } catch (err) {
        console.error('Error:', err);
    }
}
```

### Enviar Orden al Backend
```javascript
async function enviarOrden() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    try {
        const response = await fetch('/api/ordenes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({
                items: carrito,
                direccion_envio: {
                    calle: document.querySelector('input[name="calle"]').value,
                    ciudad: document.querySelector('input[name="ciudad"]').value,
                    pais: document.querySelector('input[name="pais"]').value,
                    codigo_postal: document.querySelector('input[name="codigo_postal"]').value
                }
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('¡Orden creada exitosamente!');
            carrito = [];
            updateCart();
        }
    } catch (err) {
        console.error('Error:', err);
    }
}
```

---

## 🚀 Deployment

### Vercel (Recomendado para Frontend)
```bash
npm install -g vercel
vercel
```

### Heroku (Backend + Base de Datos)
```bash
heroku create vapertech-api
git push heroku main
```

### Railway / Render (Alternativas)
- Railway: https://railway.app
- Render: https://render.com

---

---

¡Tu tienda está lista para escalar! 🚀

