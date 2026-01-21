# Ritual - Homepage Hero

Implementación del Hero del homepage de Ritual siguiendo el diseño de Figma.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: TailwindCSS
- **React**: 18.3

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura

```
/app
  /layout.tsx       # Layout principal
  /page.tsx         # Página principal (incluye Hero)
  /globals.css      # Estilos globales

/components
  /home
    /Hero.tsx       # Componente Hero implementado
```

## Decisiones de Diseño

Ver `DECISIONES_HERO.md` para detalles completos de tokens, espaciados y decisiones de implementación.

## TODOs

- [ ] Exportar imagen hero desde Figma y moverla a `/public/images/`
- [ ] Verificar/importar fuentes custom si están especificadas en Figma
- [ ] Implementar navbar (fuera del scope de este sprint)

