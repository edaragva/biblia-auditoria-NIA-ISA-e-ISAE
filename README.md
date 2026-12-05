# Biblia de Auditoría de Sistemas — GitHub Pages

Proyecto React + Vite + Tailwind CSS v3. El diseño está intacto en `src/App.tsx` y `src/index.css`.

## Por qué antes se veía sin diseño en GitHub
GitHub NO ejecuta archivos `.tsx` ni Tailwind solo con abrir el repositorio.
Si subes solo `App.tsx` + `index.css`, GitHub muestra código, no la app.
Este proyecto ya trae el `build` que compila todo a HTML + CSS + JS.

## Cómo publicarlo (2 minutos)

### Opción A — Automática (recomendada)
1. En GitHub crea un repo nuevo, por ejemplo `biblia-auditoria`.
2. Sube TODO el contenido de esta carpeta (no la carpeta zip, sino los archivos sueltos).
3. Ve a **Settings > Pages > Build and deployment > Source** y elige **GitHub Actions**.
4. Espera 1-2 min en la pestaña **Actions**. Cuando el check esté verde, abre:
   `https://TU-USUARIO.github.io/biblia-auditoria/`

### Opción B — Local antes de subir
```bash
npm install
npm run dev
# abre http://localhost:5173
npm run build
npm run preview
```

## Archivos clave (no borrar)
- `src/App.tsx` — toda la app, sin cambios
- `src/index.css` — todo el diseño, botones 3D, colores, tablas
- `vite.config.ts` — tiene `base: './'` para que Pages cargue el CSS
- `tailwind.config.js` + `postcss.config.js` — hacen que Tailwind funcione
- `.github/workflows/deploy.yml` — publica solo al hacer push a `main`

## Si se ve sin estilos
1. Revisa que la rama sea `main` y que Actions terminó en verde.
2. Revisa que en Pages la Source sea **GitHub Actions**, no Deploy from a branch.
3. No renombres `src/index.css` ni quites el `import './index.css'` de `src/main.tsx`.
