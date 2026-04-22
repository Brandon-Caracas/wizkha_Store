# Guía para subir este proyecto a GitHub

Para compartir este proyecto con otras personas, sigue estos pasos:

### 1. Crear el repositorio en GitHub
1. Entra a [github.com/new](https://github.com/new).
2. Nombre del repositorio: `Wizkha_Store`.
3. Asegúrate de que esté en **Public**.
4. **NO** marques las casillas de "Add a README", "Add .gitignore" o "Choose a license" (ya los tenemos en el proyecto).
5. Haz clic en **Create repository**.

### 2. Comandos para subir el código
Copia y pega estos comandos en tu terminal (dentro de la carpeta del proyecto):

```bash
# Inicializar el repositorio local
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Primer commit: Wizkha Store"

# Cambiar a la rama principal
git branch -M main

# Conectar con tu repositorio de GitHub
# (Reemplaza URL_DE_TU_REPO con el enlace que te dio GitHub)
git remote add origin https://github.com/TU_USUARIO/Wizkha_Store.git

# Subir el código
git push -u origin main
```

---
**Nota:** Si es la primera vez que usas Git, es posible que te pida configurar tu nombre y correo:
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```
