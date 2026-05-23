# AGENTS.md

- Vždy česky.
- `AGENTS.md` je aktivní zdroj pravidel pro Codex.
- `.agent/` je zdrojový strom, ne aktivní loader.
- Aktivní skills mají žít v `~/.codex/skills/` nebo v Codex pluginu.
- `claude-seo/` je Codex plugin source pro SEO.

## UI

- Před UI prací načti `.agent/skills/design-system/SKILL.md` a pak `DESIGN.md`.
- Page overrides patří do `.agent/skills/design-system/pages/`.
- Finance a komerční reality: čistý, datový, institucionální styl. Bez dekoru navíc.

## Copy

- Pro marketing copy používej `copywriting`.
- Pro finance a komerční reality piš střídmě, fakticky a bez hype.

## SEO

- Pro SEO používej `claude-seo` plugin a `/seo`.
- Nechci guessovat. Když je potřeba SEO práce, otevři `claude-seo/skills/seo/SKILL.md` a relevantní subskill.

## Deploy

- Pro Vercel používej `vercel-deploy`.
- Preview je default. Production jen na výslovný příkaz.

## Změny

- Surgical changes. Nic okolo navíc.
- Každá změna musí mít přímý důvod.
