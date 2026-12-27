# ATEAMS Web

> Web komunity ATEAMS, Discord serveru, který spojuje admin-týmy českých a slovenských Minecraft serverů.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)
![Chakra UI](https://img.shields.io/badge/Chakra%20UI-2-319795?logo=chakraui&logoColor=white)
![Yarn](https://img.shields.io/badge/Yarn-4-2C8EBB?logo=yarn&logoColor=white)
![Blender](https://img.shields.io/badge/3D%20sc%C3%A9ny-Blender-E87D0D?logo=blender&logoColor=white)
![Textury](https://img.shields.io/badge/textury-Faithful%2032x-6aa84f)
![Licence](https://img.shields.io/badge/licence-v%C5%A1echna%20pr%C3%A1va%20vyhrazena-lightgrey)

[![Portál se znakem ATEAMS v Netheru a členové týmu](public/assets/img/og.jpg)](http://ateams.cz/)

**[Web](http://ateams.cz/)** · **[Discord](https://discord.com/invite/9QkwCR2)** · **[Přidat server](https://docs.google.com/forms/d/e/1FAIpQLSf5Igw_euENs9LtnXFRO7bcUKfZRQapvJylUOEGCnZMDECGhg/viewform)**

---

## Obsah

- [Co je ATEAMS](#co-je-ateams)
- [O webu](#o-webu)
- [Co na webu najdete](#co-na-webu-najdete)
- [Tech stack](#tech-stack)
- [Jak to funguje](#jak-to-funguje)
- [Spuštění](#spuštění)
- [Příkazy](#příkazy)
- [Struktura projektu](#struktura-projektu)
- [Časté úpravy](#časté-úpravy)
- [Pravidla pro vývoj](#pravidla-pro-vývoj)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Jak přispět](#jak-přispět)
- [Kontakt](#kontakt)
- [Licence a autorství](#licence-a-autorství)

---

## Co je ATEAMS

Když vedete Minecraft server, řešíte podobné věci jako ostatní admini, jen o sobě často navzájem nevíte. ATEAMS je Discord server, kde se admin-týmy českých a slovenských serverů potkávají na jednom místě. Propojují své komunity, pomáhají si, sdílejí, co vytvořily, a hrají spolu hry. Projekt začal v roce 2020.

| | |
| --- | --- |
| **Pro koho** | Členové admin-týmů českých a slovenských Minecraft serverů |
| **Kde** | [Discord server ATEAMS](https://discord.com/invite/9QkwCR2) |
| **Role na Discordu** | Členové admin-týmů zapojených serverů mohou mít roli podle serveru, na kterém působí |
| **Kdo za tím stojí** | Tým dobrovolníků, všichni to dělají zdarma pro komunitu |

**Zapojené servery:** [Trenend](https://trenend.eu/), [BasicLand](https://basicland.cz/), [Minicraft](https://minicraft.cz/), [KastrolCraft](https://kastrolcraft.cz/), [Mythara](https://mythara.cz/), [Czech-Survival](https://czech-survival.cz/) a [MineHub](https://minehub.cz/).

Chcete mezi ně přidat i svůj? Vyplňte [formulář](https://docs.google.com/forms/d/e/1FAIpQLSf5Igw_euENs9LtnXFRO7bcUKfZRQapvJylUOEGCnZMDECGhg/viewform).

## O webu

Jednostránkový web, který představuje komunitu, zapojené servery a tým. Celý se odehrává v Netheru: scény jsou vyrenderované v Blenderu, postavy mají skutečné skiny členů týmu a skoro všechno se hýbe.

| | |
| --- | --- |
| **Adresa** | [ateams.cz](http://ateams.cz/) |
| **Typ** | Statický web bez backendu a bez env variables |
| **Jazyk** | Čeština |
| **Hosting** | GitHub Pages, deploy z branche `master` |

## Co na webu najdete

| Část | Popis |
| --- | --- |
| **Hero** | Cesta k portálu se znakem ATEAMS, jmenovky nad postavami a tlačítko na Discord |
| **Menu** | Na hover ožijí malé pixel art scény: loga serverů, tým u táboráku a strider na lávě |
| **Minecraft servery** | Loga serverů s odkazy, na hover mají enchant glint. Kolem žijí mobové a teleportuje se enderman |
| **Tým** | Členové v jeskyni, na desktopu na hover zamávají. Jeden z nich má psa |
| **Footer** | Mobové nesou cedule s odkazy na Discord, GitHub a e-mail |
| **404** | Před portálem stojí pokaždé náhodně vybraný člen týmu |

## Tech stack

| Část | Technologie |
| --- | --- |
| Framework | React 18, Create React App (`react-scripts` 5) |
| Jazyk | TypeScript 4.9 |
| UI | Chakra UI 2, Emotion, ikony Font Awesome 6 |
| Animace | CSS animations a canvas, bez 3D knihovny v prohlížeči |
| Grafika | Blender, výstup v AVIF a WebP |
| Fonty | Baloo 2 a Rubik z Google Fonts |
| Package manager | Yarn 4 (je přímo v repozitáři) |
| Linting | ESLint s Google configem |

## Jak to funguje

3D scény se nerenderují v prohlížeči. Web dostane hotové obrázky a rozhýbe je přes CSS a canvas.

```mermaid
flowchart LR
    Blend["Scény v Blenderu<br/>design/blender"] --> Images["Obrázky a sprite sheets<br/>public/assets"]
    Images --> Components["Komponenty<br/>src/components"]
    Data["Servery, tým, pozice<br/>src/data"] --> Components
    Components --> Page["ateams.cz"]
```

| Princip | Jak je udělaný |
| --- | --- |
| **Static hero shell** | `public/index.html` obsahuje statickou kopii hero scény, takže je vidět dřív, než se načte React |
| **Lazy loading** | Komponenta `Stage` stáhne obrázky týmu a footeru, až když se k nim návštěvník blíží |
| **Pause mimo viewport** | `Stage` pozastaví CSS animations v sekcích, které nejsou vidět |
| **Puppets** | Postavy a mobové jsou rozdělení na layers (hlava, ruce, tělo), pivot points jsou v `src/data/puppets.json` |
| **Wave animace** | Sprite sheet se 120 framy na 2 sekundy (60 FPS), stahuje se až na hover |
| **Reduced motion** | Web respektuje `prefers-reduced-motion` |

## Spuštění

### Co potřebujete

| Požadavek | Poznámka |
| --- | --- |
| Node.js 18.12 nebo novější | Vyžaduje ho Yarn 4 |
| Yarn | Správnou verzi si projekt načte sám z `.yarn/releases` |

### 1. Stáhněte repozitář

```bash
git clone https://github.com/ATEAMS-CZ/Web.git ateams-web
```

```bash
cd ateams-web
```

### 2. Nainstalujte dependencies

```bash
yarn install
```

### 3. Spusťte dev server

```bash
yarn start
```

Web poběží na [localhost:3000](http://localhost:3000) a po uložení změny se sám obnoví (hot reload).

## Příkazy

| Příkaz | Co dělá |
| --- | --- |
| `yarn start` | Spustí dev server |
| `yarn build` | Udělá type check a production build do složky `build` |
| `yarn eslint src --ext .ts,.tsx` | Spustí lint |
| `yarn tsc --noEmit` | Spustí jen type check |
| `yarn test` | Spustí testy přes Jest, zatím ale žádné nejsou |
| `yarn eject` | Nevratně vytáhne config z Create React App, běžně ho nepotřebujete |

## Struktura projektu

```text
.
├── design/blender/        # Zdrojové 3D scény (.blend)
├── public/
│   ├── assets/            # Vyrenderované scény, postavy, loga a textury
│   ├── 404.html           # Samostatná stránka 404, nepoužívá React
│   └── index.html         # Meta tagy a static hero shell
└── src/
    ├── components/        # Komponenty, každá ve své složce
    ├── constants/         # Odkazy a barvy particles
    ├── data/              # Servery, tým a pozice postav, mobů a lávy
    ├── hooks/             # React hooks
    ├── scenes/            # Canvas scény v menu
    ├── styles/            # Globální CSS
    ├── utils/             # Helper funkce
    └── theme.ts           # Chakra UI theme
```

## Časté úpravy

### Změnit server

1. Uložte čtvercové logo do `public/assets/servers/<key>/logo.webp`, ideálně 320 x 320 px.
2. Upravte záznam v `src/data/servers.ts`:

```ts
{name: 'MineHub', url: 'https://minehub.cz/', logo: 'minehub'},
```

**Scéna má přesně osm míst** (7 serverů a „Přidat server“) a všechna jsou obsazená. Pro další server je potřeba upravit layout v `src/components/Server/index.tsx` a znovu vyrenderovat scénu.

### Změnit jméno, roli nebo odkaz člena týmu

1. Upravte záznam v `src/data/team.ts`.
2. Stejné jméno a roli změňte i v `public/404.html`, stránka 404 má vlastní kopii seznamu.

### Přidat člena týmu

Kromě obou seznamů výše potřebuje nový člen záznam v `src/data/puppets.json` a čtyři obrázky v `public/assets/team/<key>/`:

| Soubor | Kde se používá |
| --- | --- |
| `idle.webp` | Layers pro idle animaci |
| `wave-60.webp` | Sprite sheet pro wave animaci |
| `camper.webp` | Postavička u táboráku v menu |
| `back.webp` | Pohled zezadu na stránce 404 |

Obrázky se renderují v Blenderu. Skripty, které je generují, v tomto repozitáři nejsou, takže se nejdřív ozvěte v [issues](https://github.com/ATEAMS-CZ/Web/issues).

### Změnit odkazy

Discord, GitHub, e-mail i formulář pro přidání serveru jsou v `src/constants/links.ts`. Odkaz na Discord, GitHub a e-mail je navíc ve structured data v `public/index.html`.

### Upravit 3D scénu

Přehled souborů `.blend` je v [design/blender/README.md](design/blender/README.md).

## Pravidla pro vývoj

- **Používejte Yarn, ne npm.** Pull request s `package-lock.json` nepřijmeme.
- **Necommitujte config editoru.** Složky `.idea` a `.vscode` do repozitáře nepatří.
- **Data patří do `src/data`.** Servery a členy týmu nepište přímo do komponent.
- **Hero měňte na dvou místech.** Když upravíte pozadí nebo rozměry v `src/components/Hero` či `src/components/HeroScene`, upravte i kopii v `public/index.html`, jinak vznikne layout shift.
- **Změněný obrázek přejmenujte.** Obrázky mohou zůstat v cache prohlížeče a pod starým názvem by se míchaly se starou verzí.
- **Myslete na reduced motion.** Nová animace musí respektovat `prefers-reduced-motion`.

## Deployment

| Trigger | Výsledek |
| --- | --- |
| Push do `master` | Workflow `.github/workflows/ci.yml` spustí build a výsledek pushne do branche `gh-pages`, odkud ho GitHub Pages zveřejní na [ateams.cz](http://ateams.cz/) |
| Push do jiné branche nebo pull request | Žádný deploy ani CI check, proto před pushnutím spusťte `yarn build` |

Branch `gh-pages` se při každém deployi přepisuje (force push), ručně ji neupravujte.

## Troubleshooting

| Problém | Příčina a řešení |
| --- | --- |
| Yarn při spuštění hlásí nepodporovanou verzi Node.js | Máte Node.js starší než 18.12, aktualizujte ho |
| `yarn test` skončí chybou `No tests found` | Projekt zatím nemá žádné testy |
| `yarn tsc --noEmit` hlásí chyby v balíčcích, které projekt nepoužívá | TypeScript načítá typy z `node_modules` v nadřazené složce. Spusťte `yarn tsc --noEmit --types node,jest` |
| Člen týmu na hover nemává | Wave animace běží jen na desktopu (od 1240 px, s myší) a s vypnutým reduced motion. Jinak zkontrolujte, že existuje `wave-60.webp` |
| Po změně obrázku je vidět starý | Prohlížeč ho má v cache. Udělejte hard refresh, pro produkci soubor přejmenujte |

## Jak přispět

Budeme rádi za každou opravu i vylepšení.

1. Chybu nebo nápad popište v [issues](https://github.com/ATEAMS-CZ/Web/issues).
2. Vytvořte fork a v něm branch se svou změnou.
3. Ověřte, že projde `yarn eslint src --ext .ts,.tsx` a `yarn build`.
4. Otevřete pull request do `master`. U vizuálních změn přidejte screenshot.

## Kontakt

| | |
| --- | --- |
| **Discord** | [discord.com/invite/9QkwCR2](https://discord.com/invite/9QkwCR2) |
| **E-mail** | [management@ateams.cz](mailto:management@ateams.cz) |
| **GitHub** | [ATEAMS-CZ](https://github.com/ATEAMS-CZ) |
| **Chyby a nápady** | [Issues v tomto repozitáři](https://github.com/ATEAMS-CZ/Web/issues) |

## Licence a autorství

- **Kód a design:** © 2020 - 2026 ATEAMS, všechna práva vyhrazena. Bez našeho písemného souhlasu je nesmíte kopírovat, upravovat, šířit ani použít jinde. Fork si můžete udělat jen kvůli pull requestu sem. Celé znění je v souboru [LICENSE](LICENSE), o souhlas si napište na [management@ateams.cz](mailto:management@ateams.cz).
- **Textury bloků a mobů:** [Faithful 32x](https://faithfulpack.net/), [licence](https://faithfulpack.net/license) je také v [design/blender/FAITHFUL-LICENSE.txt](design/blender/FAITHFUL-LICENSE.txt). Odkaz na autory musí na webu zůstat.
- **Skiny a loga:** patří členům týmu a jednotlivým serverům.

ATEAMS není spojen s Mojang AB.
