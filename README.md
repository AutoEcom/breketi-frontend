# Breketi

Премиум ортодонтски сайт. Next.js 15 (App Router), TypeScript, Tailwind CSS 4 и Framer Motion.

Светлият режим е по подразбиране. Тъмният се включва от бутона в хедъра и се помни в `localStorage`.

## Старт

```bash
npm install
npm run dev
```

Отвори [http://localhost:3000](http://localhost:3000).

## Скриптове

- `npm run dev` — локален сървър (Turbopack)
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run format` — Prettier

## Структура

```text
src/
  app/             layout, homepage, design tokens
  components/
    ui/            Button, GlassCard, Badge, Container
    layout/        Header, Footer, MobileMenu
    sections/      Hero, TrustBar, TreatmentCards, QuizTeaser, BeforeAfter
  lib/             съдържание, motion, class helper
  types/
  styles/          базови CSS правила извън токените
```

Цветовете, стъклото и сенките живеят в `src/app/globals.css`.
