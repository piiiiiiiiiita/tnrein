# TNREIN

Prezentační web pro komerční reality a investice. Aktuální verze je postavená podle `docs/html/*`.

## Stack

- Next.js App Router
- TypeScript
- Sanity CMS helper
- Cloudinary media pipeline
- Vercel deploy

## Lokální běh

```bash
pnpm install
pnpm dev
```

Lokální URL:

```text
http://127.0.0.1:3000
```

## Kontroly

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm check
```

## Stránky

- `/`
- `/komercni-prostory`
- `/cinzovni-domy`
- `/investice`
- `/o-mne`
- `/reference`
- `/kontakt`

## Obsah

Obsah je zatím v route souborech a vychází z HTML referencí v `docs/html/`.
Později se může přepojit na headless CMS.
