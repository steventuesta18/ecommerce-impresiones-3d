# Capa3D — E-commerce de impresiones 3D

Tienda web de impresiones 3D construida de forma incremental con React, Vite y Tailwind CSS para practicar desarrollo frontend moderno con un proyecto real.

## Stack tecnológico

- **React 19** — interfaz basada en componentes reutilizables
- **Vite 8** — servidor de desarrollo rápido y empaquetado de producción
- **Tailwind CSS v4** (`@tailwindcss/vite`) — estilos utilitarios y diseño responsivo
- **Oxlint** — verificación rápida de calidad de código

## Estado actual: Bloque 1 — Catálogo base

- Archivo local `src/data/products.js` con 6 productos ficticios de impresión 3D (`id`, `nombre`, `descripcionCorta`, `material`, `precio`, `categoria`, `disponible` e `imagenUrl`).
- Cuadrícula responsiva con Tailwind CSS: **1 columna** en móvil, **2** en tablet (`md`) y **3** en escritorio (`lg`).
- Tarjeta reutilizable `ProductCard` con imagen SVG local, chips de categoría y material, descripción corta y precio en soles (`S/`).
- Etiqueta visible **`Agotado`** cuando un producto tiene `disponible: false` (y **`Disponible`** cuando es `true`).
- Ilustraciones SVG locales en `public/images/` (sin dependencias externas).
- Encabezado simple con el nombre temporal **Capa3D**.

## Estructura del proyecto

```text
├── public/
│   └── images/          # Ilustraciones SVG locales de cada producto
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductCatalog.jsx
│   ├── data/
│   │   └── products.js  # Catálogo local de productos
│   ├── App.jsx
│   ├── index.css        # Importación de Tailwind CSS
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Requisitos

- [Node.js](https://nodejs.org/) (v20+ recomendado; probado con `v22.14.0`).

## Cómo ejecutar el proyecto en local

1. Instala las dependencias:

```bash
npm install
```

2. Inicia el servidor de desarrollo:

```bash
npm run dev
```

3. Otros comandos útiles:

```bash
npm run build   # Genera la compilación de producción en dist/
npm run preview # Sirve localmente la compilación de dist/
npm run lint    # Ejecuta Oxlint sobre el proyecto
```
