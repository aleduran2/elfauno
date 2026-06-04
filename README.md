# Veterinaria El Fauno — Sitio Web

Sitio estático construido con **Next.js 14** + TypeScript.  
Formulario de contacto gestionado por **Netlify Forms** (sin backend).

---

## Stack

- Next.js 14 (App Router, `output: 'export'`)
- TypeScript
- CSS Modules + variables globales
- Google Fonts (Fraunces + DM Sans)
- Netlify Forms para el formulario de contacto

---

## Desarrollo local

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## Deploy en Netlify (recomendado)

### Opción A — Arrastrar carpeta (más rápido)

```bash
npm run build
# Esto genera la carpeta /out
```
1. Ir a [netlify.com](https://netlify.com) → "Add new site" → "Deploy manually"
2. Arrastrar la carpeta `out/` al área de deploy
3. Netlify asigna URL automáticamente (ej: `elfauno.netlify.app`)
4. En "Domain settings" → agregar dominio personalizado del cliente

### Opción B — Conectar GitHub (deploy automático en cada push)

```bash
# 1. Crear repo en github.com/new
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/elfauno.git
git push -u origin main

# 2. En Netlify: "Add new site" → "Import from Git" → seleccionar repo
# Build command: npm run build
# Publish directory: out
# → Cada push a main redeploya automáticamente
```

---

## Deploy en GitHub Pages (alternativa gratuita)

```bash
# Instalar gh-pages
npm install --save-dev gh-pages

# Agregar al package.json:
# "deploy": "gh-pages -d out"

npm run build
npm run deploy
# → disponible en https://TU_USUARIO.github.io/elfauno/
```

---

## Formulario de contacto (Netlify Forms)

El formulario ya tiene el atributo `data-netlify="true"`.  
**Solo funciona cuando el sitio está desplegado en Netlify.**  
En desarrollo local el formulario muestra mensaje de éxito simulado.

Los envíos llegan a: **Netlify dashboard → Forms → elfauno-contacto**  
Podés configurar notificaciones por email en: Site settings → Forms → Notifications.

---

## Personalizar contenido

| Archivo | Qué editar |
|---|---|
| `src/lib/data.ts` | Teléfono, email, dirección, servicios, horarios |
| `src/app/globals.css` | Paleta de colores (variables CSS) |
| `public/` | Reemplazar imágenes con fotos reales del local |

---

## SEO incluido

- `src/app/layout.tsx` tiene metadata completa (title, description, OG tags)
- Structured data JSON-LD para negocio local (VeterinaryCare)
- `sitemap.xml` estático en `/public/sitemap.xml`
- `robots.txt` en `/public/robots.txt`

---

© 2026 Veterinaria El Fauno — La Plata, Buenos Aires
