# Decisiones de Implementación - Hero y Header Homepage

## Tokens Extraídos de Figma (Pixel Perfect)

### Colores (Design System)
- **Primary**: `#945138` (botón primario terracotta)
- **Dark**: `#131f19` (overlay oscuro para imagen)
- **Light**: `#ede7de` (texto principal - headline, botones)
- **Light-70**: `rgba(237, 231, 222, 0.7)` (eyebrow, subcopy - 70% opacity)
- **Sand**: `#FAF9F6` (fondo papel para otras secciones)

### Tipografía (Exactas de Figma)
- **Headline (h1)**: 
  - Font: `Cormorant Garamond Regular`
  - Size: `64px` (exacto)
  - Color: `var(--light, #ede7de)`
  - Case: `lowercase`
  - Leading: `normal`
  - Max-width: `716px`

- **Eyebrow**:
  - Font: `DM Sans Regular`
  - Size: `12px` (exacto)
  - Color: `var(--light-70, rgba(237,231,222,0.7))`
  - Case: `uppercase`
  - Leading: `normal`

- **Subcopy**:
  - Font: `DM Sans Regular`
  - Size: `24px` (exacto)
  - Color: `var(--light-70, rgba(237,231,222,0.7))`
  - Leading: `normal`

- **Botones**:
  - Font: `DM Sans Regular`
  - Size: `14px` (exacto)
  - Color: `var(--light, #ede7de)`
  - Leading: `normal`

### Espaciados (Exactos de Figma)
- **Padding top contenedor**: `96px` (desde el inicio del hero)
- **Gap principal**: `40px` (entre sección de texto y botones)
- **Gap interno texto**: `16px` (entre eyebrow y contenido principal)
- **Gap interno contenido**: `40px` (entre headline y subcopy)
- **Gap entre botones**: `16px`
- **Padding botones**: `24px` horizontal, `16px` vertical
- **Border radius botones**: `4px`
- **Altura Hero**: `720px` (fija según Figma)
- **Ancho máximo contenedor**: `748px` (centrado horizontalmente)

## Decisiones de Implementación

### 1. Estructura del Componente
- Sección con altura fija en desktop (720px según Figma)
- Altura completa en pantallas más pequeñas
- Overlay implementado con div absoluto sobre la imagen
- Contenido centrado verticalmente con flexbox

### 2. Imagen de Fondo
- Usa Next.js Image component con `fill` para optimización
- `object-cover` y `object-center` para encuadre editorial
- Overlay con `#131f19` y opacity 60% (sutil, no agresivo)
- Imagen desde servidor localhost:3845 (MCP Figma)

### 3. Responsive
- **Mobile**: Texto más pequeño, botones apilados verticalmente
- **Tablet**: Tamaños intermedios, botones en fila
- **Desktop**: Tamaños completos según diseño Figma
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)

### 4. Accesibilidad
- `h1` semántico para el headline
- `aria-label` en botones para contexto
- `aria-hidden="true"` en imagen decorativa de fondo
- Focus states con ring visible
- Contraste suficiente (off-white sobre overlay oscuro)

### 5. Interacciones
- Hover sutil en botones (cambio de tono, sin sombras)
- Focus states accesibles con ring
- Transiciones suaves en colores
- Sin efectos "SaaS moderno" (sin sombras, sin gradients)

### 6. Estética Editorial
- Sin sombras en ningún elemento
- Sin bordes marcados (solo borde sutil en botón secundario)
- Sin gradients
- Espaciado generoso ("mucho aire")
- Tipografía grande y legible
- Colores cálidos y terrosos

## TODOs / Assets Faltantes

1. **Imagen Hero**: La imagen se carga desde `localhost:3845` (servidor MCP Figma). 
   - ✅ URL extraída: `http://localhost:3845/assets/165ee7d25aaa1ec326954f0a55ec1beae03b4687.png`
   - ⚠️ **TODO**: Exportar imagen y moverla a `/public/images/hero.jpg` para producción

2. **Fuentes**: ✅ Implementadas desde Google Fonts
   - ✅ Cormorant Garamond (serif) para logo y headline
   - ✅ DM Sans (sans-serif) para navbar, eyebrow, subcopy y botones

3. **Navbar**: ✅ Implementado con Header completo

4. **Otras secciones**: No implementadas (solo Hero y Header según especificación)

## Validación Visual

- ✅ Overlay sutil (no agresivo)
- ✅ Tipografía grande y editorial
- ✅ Espaciado generoso
- ✅ Colores cálidos (terracotta, off-white)
- ✅ Sin sombras, sin bordes marcados, sin gradients
- ✅ Responsive funcional
- ✅ Accesibilidad básica implementada

