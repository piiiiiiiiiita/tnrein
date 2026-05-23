# TNREIN - architektura webu

Datum: 2026-05-11

## 1. Co web dělá

TNREIN je prezentační web pro komerční reality a investice v Praze (konkrétněji centrum Prahy). Admin dashboard s Headless CMS pro snadné úpravy obsahu na webu jako texty, obrázky - nikoli layouty.

Účel:

- přivést poptávku od majitelů komerčních prostor
- přivést poptávku od majitelů činžovních domů
- přivést investory
- budovat důvěru, odbornost a diskrétnost

Web není katalog nabídek.
Nezobrazuje veřejně konkrétní objekty, aby nešlo jednoduše dohledat, o jakou nemovitost jde.

## 2. Oblast a cílovka

Obor:

- komerční prostory
- činžovní domy
- investice do nemovitostí

Jazyky webu:

- čeština jako aktuální verze
- angličtina a vietnamština jako další fáze

URL struktura:

- `/` = Úvod
- `/komercni-prostory`
- `/cinzovni-domy`
- `/investice`
- `/o-mne`
- `/reference`
- `/kontakt`

Cílové skupiny:

- majitelé komerčních prostor
- majitelé činžovních domů
- investoři
- firmy hledající prostor pro retail, gastro nebo služby

## 3. Doporučený framework

### Volba

`Next.js` + `App Router` + `TypeScript`

### Proč

- vícestránkový web
- silná podpora routingu a layoutů
- dobrý fit pro obsahový web s CMS
- jednoduchý deploy na Vercel
- snadný SSR/SSG/ISR mix podle typu stránky

### Doporučený režim

- veřejné stránky jako statické nebo ISR
- admin a CMS odděleně od veřejného webu
- minimum klientského JavaScriptu

### Pozice značky

- premium
- fancy, ale pořád věcný tón
- VIP služba s osobním přístupem
- značka stojí na osobním jménu, ne na anonymní korporaci

## 4. Doporučený CMS

### Primární varianta

`Sanity`

Proč:

- free plan pro menší projekty
- hosted content backend
- editorům se dobře spravuje obsah
- dobrý fit pro page builder, texty, obrázky, metadata a reference
- preview a visual editing jsou pro prezentační web užitečné

### Alternativa

`Payload`

Proč ano:

- silný admin uvnitř Next.js
- plná kontrola nad CMS a daty
- hodí se, pokud budeš chtít vlastní admin logiku

Proč ne jako první volba:

- větší provozní tíha
- vyšší nárok na backend a databázi
- pro free Vercel stack je to méně pohodlné než Sanity

## 5. Hosting a deploy

### Vercel

Projekty běží na `Vercel Hobby`, který je free a má preview deploye pro každý push.

To sedí pro:

- prezentační web
- preview prostředí
- jednoduchý Git deploy

### Doména

- produkce: `tnrein.cz`
- preview: default Vercel URL

### Admin / CMS URL

Preferovaná varianta:

- `nguyen.tnrein.cz`

Možná varianta:

- `tnrein.cz/spravce`
- `admin.tnrein.cz`

Doporučení:

- `nguyen.tnrein.cz` pro CMS/admin

Proč:

- čistší oddělení veřejného webu a správy obsahu
- lepší bezpečnostní a provozní izolace
- jasnější UX pro správce
- méně konfliktů s routingem veřejného webu
- méně uhodnutelná URL než `admin.tnrein.cz` nebo `/spravce`

Poznámka:

- skrytější URL pomáhá snížit náhodné pokusy o přístup
- nesmí být jediná bezpečnostní vrstva
- CMS musí mít silné heslo, 2FA a omezený počet uživatelů

`/spravce` dává smysl jen když chceš administraci přímo pod jedním hostem a bez subdomény. Pro veřejný prezentační web s CMS je subdoména čistší. `admin.tnrein.cz` je srozumitelné, ale zbytečně snadno uhodnutelné.

## 6. Informační architektura

Navržené stránky:

- Úvod
- Komerční pronájmy
- Činžovní domy
- Investice
- O mně
- Reference
- Kontakt

Poznámka:

- Reference jsou součástí webu, ale bez veřejného katalogu
- Kontakt bez formuláře
- důraz na přímý kontakt přes telefon a e-mail
- vícejazyčnost přijde v další fázi

## 7. Obsahová pravidla

- žádný veřejný katalog konkrétních nabídek
- žádné adresy, pokud to není bezpečné
- anonymizované příklady místo detailních listingů
- krátké, věcné texty
- důkaz přes zkušenost, ne hype
- diskrétnost jako hlavní argument

## 8. Data model v CMS

### Global

- site settings
- kontakt
- sociální sítě
- metadata
- jazykové mutace (jako poslední krok, po dokončení CZ - výchozí jazyk webu)

### Pages

- homepage
- komerční prostory
- činžovní domy
- investice
- o mně
- reference
- kontakt

### Reusable blocks

- hero
- two-column intro
- services grid
- proof block
- CTA block
- FAQ

### Později

- reference / case studies
- vícejazyčné routy

## 9. Návrh technické stavby

- `app/` router
- `components/` pro sdílené bloky
- `lib/` pro CMS fetch a helpery
- `docs/html/` jako zdroj copy a layout reference
- route soubory jako dočasný zdroj obsahu
- `styles/` nebo CSS Modules

## 10. Nefunkční požadavky

- čistý kód
- vysoká rychlost načítání
- minimum klientského JavaScriptu
- statické generování tam, kde to jde
- rozumné cachování
- malá a stabilní mediální zátěž

Priorita:

1. rychlost
2. čitelnost kódu
3. čistý premium vizuál
4. efekty až potom

## 11. Média a embedy

### Fotografie

Všechny nahrané fotografie využívat přes `Cloudinary`.

Proč:

- optimalizace formátů a rozměrů
- menší zátěž vlastního serveru
- lepší řízení kvality, cropu a breakpointů
- snadnější práce s různými velikostmi pro CZ / EN / VI mutace

Pravidla:

- originály nahrávat do Cloudinary
- na web posílat jen správně zmenšené varianty
- používat moderní formáty tam, kde to dává smysl
- hero image načítat prioritně
- ostatní obrázky lazy-load

### YouTube

Web má podporovat vložení YouTube videa přes URL.

Požadavek:

- správce vloží URL videa
- web zobrazí video jako přehrávač s vlastním UI
- kliknutí spustí YouTube video

Doporučení:

- použít lehký embed režim
- nenačítat YouTube plně před kliknutím uživatele
- mít vlastní obal, náhled a tlačítko play
- držet výkon stránky i s více videi

## 12. Zálohy

Automatické zálohování:

- 1x denně

Co zálohovat:

- obsah CMS
- konfiguraci webu
- repo / zdrojový kód
- mediální metadata a odkazy
- deploy konfiguraci podle možností

Poznámka:

- záloha nemá být ruční disciplína
- má běžet automaticky
- obnova musí mít jasný postup

## 13. Motion a přechody

Web má působit moderně, premium a živě.

Ano:

- jemné fade / slide přechody
- hover mikrointerakce
- plynulý náběh sekcí
- decentní transition mezi stránkami
- animace podporující VIP dojem

Ne:

- těžké parallax efekty
- přehnané motion smyčky
- animace, které brzdí render
- efekty, které snižují čitelnost

Pravidlo:

- motion musí podporovat značku
- motion nesmí rozbít rychlost
- respektovat `prefers-reduced-motion`

## 14. Co není scope

- kontaktní formulář
- veřejný listing portál
- komplikované interakce
- marketingové pseudo-claims

## 15. Otevřené otázky

1. URL adminu potvrzeno: `nguyen.tnrein.cz`
2. Kontakty potvrdit jako primární CTA: telefon a e-mail?
3. Reference teď schovat, nebo přidat prázdnou stránku pro pozdější naplnění?
4. Chceš homepage víc osobní, nebo víc značkovou, když hlavní tah je premium osobní služba?
5. Do CMS dát i menu, footer a jazykový obsah?
6. Motion spíš ultrajemný, nebo výraznější v rámci premium feel?
7. Backup má pokrýt jen CMS, nebo CMS + repo + média + deploy konfiguraci?

## 16. Doporučený další krok

Nejdřív potvrdit:

- `Next.js` jako framework
- `Sanity` jako CMS
- strukturu stránek
- kontaktní kanály
- rozsah reference sekce
- media pipeline přes `Cloudinary`
- formu YouTube embedu
- způsob automatických záloh
- intenzitu motion

Stav po tvých odpovědích:

- jazykový web: CZ / EN / VI
- čeština je výchozí jazyk na `/`
- angličtina a vietnamština budou plné mutace webu
- EN a VI první draft připravím já z CZ verze
- kontakty: `+420 608 664 666`, `nguyen@tommyreality.cz`
- značka: osobní premium služba
- reference: zatím neřešit
- admin: `nguyen.tnrein.cz`
- jazykový switch: header
- jazykové mutace: plný web
- důraz na rychlost a čistý kód
- média přes `Cloudinary`
- YouTube embed s vlastním přehrávačem
- denní automatická záloha
- fancy motion jen pokud neubírá výkon

Pak teprve stavět projekt.
