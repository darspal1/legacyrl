# R.L. Legacy S.A. — www.rozualafayette.com

Web corporativa de la firma privada de inversión R.L. Legacy S.A., fundada en
Italia hace más de 30 años (inmuebles históricos, automóviles de colección y
vinos finos). Next.js 15 + TypeScript + Tailwind, 4 idiomas: inglés por defecto
sin prefijo y español/francés/italiano con `/es`, `/fr`, `/it`.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:9002
npm run typecheck
npm run build
```

## Estructura

- `src/app/(en)/` — rutas en inglés (URLs históricas, sin prefijo).
- `src/app/[lang]/` — rutas es/fr/it con slugs traducidos; los slugs cruzados
  redirigen 301/308 a la URL canónica (ver `next.config.ts`).
- `src/lib/routes.ts` — mapa canónico de rutas por idioma.
- `src/lib/site.ts` — metadata SEO por página/idioma y JSON-LD
  (Organization/FinancialService, WebSite, Person, Service, Breadcrumb, FAQ).
- `src/dictionaries/{en,es,fr,it}.json` — todo el contenido.
- `public/llms.txt` — resumen factual para buscadores con IA.
- `public/yate-hero.mp4` — video del hero (ver `public/VIDEO-LICENSE.md`).

## SEO / IA

Canonical + hreflang recíproco con x-default en cada página, sitemap nativo con
alternates, robots con política explícita para bots de IA, og-image 1200×630 y
datos estructurados verificados (sin perfiles sociales inventados).
Pendiente: pegar el código real de Google Search Console en
`src/lib/site.ts` (`verification.google`, hoy comentado).
