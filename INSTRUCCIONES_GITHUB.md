# Subir proyecto a GitHub desde la web

## Pasos rápidos

### 1. Crear un repositorio en GitHub
1. Ve a [github.com](https://github.com) y inicia sesión (o crea cuenta si no tienes).
2. Haz clic en el **+** arriba a la derecha → "New repository".
3. Nombre del repositorio: `practica1-eventos` (o el que prefieras).
4. Descripción (opcional): "API REST para gestión de eventos con NestJS, TypeORM y MySQL".
5. Selecciona **Public** (para que sea visible) o **Private** (solo tú).
6. **NO marques** "Initialize this repository with README" (usaremos el que ya tienes).
7. Haz clic en **Create repository**.

### 2. Configurar Git localmente (PowerShell)

Abre PowerShell en la carpeta del proyecto (`d:\780proyectos\practica1\practica2`) y ejecuta:

```powershell
# Inicializar git si aún no está
git init

# Configurar usuario (si no lo has hecho globalmente)
git config user.name "Tu Nombre"
git config user.email "tu.email@ejemplo.com"

# Añadir todos los archivos
git add .

# Crear primer commit
git commit -m "Initial commit: NestJS eventos API con TypeORM y MySQL"

# Añadir URL del repositorio remoto (REEMPLAZA con tu URL)
git remote add origin https://github.com/TU_USUARIO/practica1-eventos.git

# Verificar que se añadió correctamente
git remote -v
```

### 3. Subir el código a GitHub

```powershell
# Renombrar rama a 'main' (GitHub lo espera por defecto)
git branch -M main

# Hacer push (subir) el código
git push -u origin main
```

### 4. Autenticación (si pide credenciales)

GitHub ahora requiere **Personal Access Token (PAT)** en lugar de contraseña:

1. Ve a GitHub → **Settings** (arriba a la derecha) → **Developer settings** (abajo a la izquierda).
2. **Personal access tokens** → **Tokens (classic)**.
3. Haz clic en **Generate new token (classic)**.
4. Nombre: `github-cli-push`.
5. Selecciona scopes: `repo` (full control of private repositories).
6. Expiration: 30 días o más.
7. Haz clic en **Generate token** y **cópia el token** (no lo pierda, no podrás verlo de nuevo).
8. En PowerShell, cuando pida contraseña, pega el token.

---

## Alternativa: Usar credenciales almacenadas en Windows

Para no escribir el token cada vez:

```powershell
# Configurar git para usar el credential manager de Windows
git config --global credential.helper wincred

# Luego, la primera vez que hagas push, guarda las credenciales y no vuelve a pedir
```

---

## Verificar que se subió correctamente

1. Ve a tu repositorio en GitHub: `https://github.com/TU_USUARIO/practica1-eventos`
2. Deberías ver todos los archivos (src/, test/, package.json, README.md, etc.).
3. Debajo del código, verás un commit con el mensaje "Initial commit: ...".

---

## Cambios futuros

Cada vez que hagas cambios locales:

```powershell
git add .
git commit -m "Descripción breve del cambio"
git push
```

---

## Notas de seguridad

- **No subas `.env`** — ya está en `.gitignore` ✓
- **Usa `.env.example`** — deja un template para otros desarrolladores ✓
- **Token de GitHub** — no lo compartas públicamente.

¡Listo! Tu proyecto estará en GitHub. 🎉
