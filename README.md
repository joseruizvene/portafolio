# 🎨 Portfolio Minimalista - Diseñador & Desarrollador

Un portafolio web minimalista y elegante construido con **Astro** y **Tailwind CSS**.

## ✨ Características

- 🎯 **Diseño Minimalista**: Interfaz limpia y enfocada en el contenido
- 📱 **Responsive**: Perfectamente adaptado para todos los dispositivos
- ⚡ **Alto Rendimiento**: Optimizado con Astro para carga ultra-rápida
- 🎨 **Modo Oscuro**: Soporte para tema claro y oscuro
- 🔍 **SEO Optimizado**: Meta tags y estructura semántica

## 🛠️ Tecnologías

- **[Astro](https://astro.build)** - Framework web moderno
- **[Tailwind CSS](https://tailwindcss.com)** - Estilos utilitarios
- **[TypeScript](https://www.typescriptlang.org/)** - Tipado estático

## 📁 Estructura del Proyecto

```
templateportafolio/
├── public/                    # Archivos estáticos
│   ├── project1.png          # Imágenes de proyectos
│   ├── project2.png
│   └── favicon.svg
├── src/
│   ├── components/           # Componentes Astro
│   │   ├── Header.astro     # Header con navegación
│   │   └── Footer.astro     # Footer del sitio
│   ├── layouts/
│   │   └── Layout.astro     # Layout principal
│   ├── pages/
│   │   ├── index.astro      # Página de inicio
│   │   └── projects.astro   # Página de proyectos
│   └── styles/
│       └── global.css       # Estilos globales
├── astro.config.mjs         # Configuración de Astro
├── tailwind.config.mjs      # Configuración de Tailwind
└── package.json             # Dependencias
```

## 🚀 Instalación y Uso

### Prerequisitos

- Node.js 18+ instalado
- npm o pnpm

### Pasos

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```
   El sitio estará disponible en `http://localhost:4321`

3. **Construir para producción**
   ```bash
   npm run build
   ```

4. **Previsualizar build**
   ```bash
   npm run preview
   ```

## 🎨 Personalización

### Colores

Los colores se definen en `tailwind.config.mjs`:

```js
colors: {
  primary: '#2badee',
  'background-light': '#f6f7f8',
  'background-dark': '#101c22',
}
```

### Contenido

- **index.astro**: Página de inicio con Hero, Sobre Mí y Contacto
- **projects.astro**: Galería de proyectos
- **Header.astro**: Actualiza los links de navegación
- **Footer.astro**: Actualiza email y redes sociales

### Imágenes

Coloca tus imágenes en `public/` y actualiza las referencias en las páginas.

## 📄 Páginas

### Inicio (`/`)
- Hero con título y descripción
- Botón que lleva a la página de proyectos
- Sección "Sobre Mí" con 4 tarjetas
- Sección de contacto

### Proyectos (`/projects`)
- Galería de proyectos en grid 2 columnas
- Hover effects con zoom y descripción
- Imágenes con overlay gradient

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run astro        # CLI de Astro
```

## 📱 Responsive Design

- **Móviles** (< 640px): Layout de 1 columna
- **Tablets** (640px - 768px): Layout adaptativo
- **Desktop** (> 768px): Grid de 2 columnas en proyectos

## 🌙 Modo Oscuro

El tema oscuro está configurado con la clase `dark` en el HTML. Puedes agregar un toggle para cambiar entre temas.

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

---

**Hecho con ❤️ usando Astro y Tailwind CSS**
