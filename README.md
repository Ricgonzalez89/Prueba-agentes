# Banco Universitario — Sitio Web Institucional

Landing page estática e institucional de **Banco Universitario**, desarrollada con **Vue 3**, **Vite**, **Vue Router**, **Bootstrap 5 (SASS)**, **BootstrapVueNext** y **Bootstrap Icons**.

## Requisitos previos

- **Node.js** (v20 o superior recomendado)
- **PNPM** (v10 o superior; no utilizar `npm`)

## Instalación de dependencias

El proyecto está configurado con `minimumReleaseAge: 10080` en `pnpm-workspace.yaml` para garantizar que todas las dependencias y subdependencias tengan al menos **7 días** de publicación en el registro npm.

```bash
pnpm install
```

## Comandos disponibles

- **Servidor de desarrollo:**
  ```bash
  pnpm dev
  ```
- **Compilar para producción:**
  ```bash
  pnpm build
  ```
- **Previsualizar la compilación de producción:**
  ```bash
  pnpm preview
  ```

## Stack y arquitectura

- **Vue 3 (`3.5.47`)** y **Vite (`8.4.1`)**
- **Vue Router (`5.6.1`)**: ruta principal `/` con desplazamiento suave por anclas (`#about-us`, `#services`, `#contact`).
- **Bootstrap (`5.3.9`) + BootstrapVueNext (`1.4.0`) + Sass (`1.108.2`)**: estilos SASS personalizados en azul marino y dorado con componentes reactivos nativos de Vue 3 (sin importar el JavaScript imperativo de Bootstrap).
- **Bootstrap Icons (`1.13.2`)**: iconografía institucional y de redes sociales.
- **Pinia (`4.1.0`)**: dependencia instalada en `package.json`, pendiente de integración en fases posteriores.

## Estructura del proyecto

```text
src/
├── components/
│   ├── AboutBlock.vue        # Misión, Visión y Objetivos (#about-us)
│   ├── ActionInfoModal.vue   # Modal informativo para Regístrese / Banca en Línea
│   ├── AppFooter.vue         # Pie de página con teléfono, correo y redes (#contact)
│   ├── AppHeader.vue         # Barra de navegación superior con logo y enlaces
│   ├── BankLogo.vue          # Logotipo SVG institucional
│   ├── HeroSection.vue       # Sección central con CTAs y bloques inferiores
│   └── ServicesBlock.vue     # Catálogo de servicios (#services)
├── data/
│   └── bankContent.js        # Textos institucionales y datos de contacto en español
├── router/
│   └── index.js              # Configuración de Vue Router
├── styles/
│   └── main.scss             # Tema corporativo SASS y estilos globales
├── views/
│   └── HomeView.vue          # Vista principal de la landing page
├── App.vue
└── main.js
```
