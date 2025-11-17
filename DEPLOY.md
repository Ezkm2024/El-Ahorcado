# 📦 Instrucciones para Desplegar

## 1. Crear el repositorio en GitHub

1. Ve a [GitHub](https://github.com) y crea una cuenta si no tienes una
2. Haz clic en el botón "+" en la esquina superior derecha y selecciona "New repository"
3. Nombra el repositorio: **hangman**
4. Selecciona **Público** (Public)
5. **NO** inicialices con README, .gitignore o licencia (ya los tenemos)
6. Haz clic en "Create repository"

## 2. Conectar el repositorio local con GitHub

Ejecuta estos comandos en la terminal (reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub):

```bash
git remote add origin https://github.com/TU_USUARIO/hangman.git
git push -u origin main
```

## 3. Desplegar en GitHub Pages

### Opción A: Desde la interfaz de GitHub (Recomendado)

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (Configuración)
3. En el menú lateral, busca **Pages**
4. En "Source", selecciona **Deploy from a branch**
5. Selecciona la rama **main** y la carpeta **/ (root)**
6. Haz clic en **Save**
7. Espera unos minutos y tu sitio estará disponible en:
   `https://TU_USUARIO.github.io/hangman/`

### Opción B: Usando GitHub CLI

Si tienes GitHub CLI instalado:

```bash
gh repo create hangman --public --source=. --remote=origin --push
gh pages deploy --branch main
```

## 4. Desplegar en Vercel (Alternativa)

1. Ve a [Vercel](https://vercel.com) y crea una cuenta
2. Haz clic en "Add New Project"
3. Conecta tu repositorio de GitHub
4. Selecciona el repositorio "hangman"
5. Vercel detectará automáticamente que es un proyecto estático
6. Haz clic en "Deploy"
7. Tu sitio estará disponible en una URL como: `https://hangman-xxx.vercel.app`

## ✅ Verificación

Una vez desplegado, verifica que:
- El juego carga correctamente
- Las letras se pueden hacer clic
- El contador de intentos funciona
- El botón "Nuevo Juego" reinicia el juego


