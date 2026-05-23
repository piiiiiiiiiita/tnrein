# TNREIN - technický stack

Datum: 2026-05-09

## Stack

- Framework: `Next.js 16.2.6`
- UI runtime: `React 19.2.6`
- Jazyk: `TypeScript 5.9.3`
- Package manager: `pnpm 8.15.0`
- CMS integrace: `next-sanity 12.4.5`
- Hosting: Vercel
- Média: Cloudinary

## Routing

- Aktuální veřejné routy:
  - `/`
  - `/komercni-prostory`
  - `/cinzovni-domy`
  - `/investice`
  - `/o-mne`
  - `/reference`
  - `/kontakt`
- Vícejazyčné routy jsou plán pro další fázi, ne aktuální stav.

## Výkon

- App Router
- statické generování přes `generateStaticParams`
- server components default
- klientský JavaScript jen tam, kde je nutný
- YouTube embed se načítá až po kliknutí
- `next/image` pro lokální i Cloudinary média
- CSS motion respektuje `prefers-reduced-motion`

## CMS

První základ počítá se Sanity jako headless CMS.

Aktuálně:
- připravený Sanity client helper
- obsah zatím v route souborech
- přechod do CMS půjde přes stejný datový tvar

Admin URL:
- `nguyen.tnrein.cz`

## Příkazy

```bash
pnpm install
pnpm dev
pnpm build
pnpm typecheck
pnpm lint
pnpm check
```
