# Progress 04 – Glizzy Fest

Čtvrté průběžné odevzdání: verze webu připravená pro cross-review.

## 1. Aktuální stav

Web je kompletní a připravený k nezávislému hodnocení. Běží čistě v prohlížeči (HTML, CSS, JavaScript) bez serveru, instalace a build procesu. **Stačí otevřít `index.html` v prohlížeči.**

### Stránky

Hotových je všech 14 stránek ze sitemapy v projektové specifikaci: úvodní stránka, program a detail akce, účinkující a detail účinkujícího, místa a detail místa, stánky a detail stánku, Hot dog kvíz, Můj program, praktické informace, výsledky vyhledávání a O festivalu a kontakt.

### Interaktivní funkce

| ID | Funkce | Kde | Stav |
|---|---|---|---|
| F1 | Filtr programu podle dne, místa a typu | Program | hotovo |
| F2 | Vyhledávání (pole v záhlaví + stránka výsledků) | všechny stránky, `hledani.html` | hotovo |
| F3 | Můj program uložený v prohlížeči (localStorage) | Program, detail akce, Můj program | hotovo |
| F4 | Filtr stánků podle typu, pálivosti, ceny a stravovacích omezení | Stánky | hotovo |
| F5 | Upozornění na časové překrývání v Mém programu | Můj program | hotovo |
| F6 | Pohled „Dnes / Právě probíhá“ | Úvodní stránka | hotovo |
| F7 | Hot dog kvíz „Je hot dog sendvič?“ | Kvíz | hotovo |

**Poznámka pro hodnotitele:** festival se koná až v srpnu 2027. Aby šel pohled „Právě probíhá“ (F6) vyzkoušet už teď, web mimo dny festivalu používá simulovaný čas sobota 21. 8. 2027, 14:45. Na stránce je to označené textem „simulovaný čas“.

### Data

Data čte web z datové základny `data.json`: 3 dny, 4 místa, 70 účinkujících, 66 programových položek a 6 stánků. Prohlížeč nedovolí načíst JSON u stránky otevřené přímo ze souboru (`file://`), proto web v takovém případě použije záložní kopii `js/data.js` se stejnými daty.

### Co se změnilo od Progress 03

Od minulé etapy jsme na webu nic neměnili. Všechny nálezy z testů v Progress 03 jsme opravili už v rámci minulé etapy a web od té doby považujeme za hotový a stabilní. Tato verze je proto zároveň verzí pro cross-review.

### Scénáře k ověření

- **S1 – Sestavení osobního programu:** Program → vybrat sobotu a typy soutěž a koncert → přidat tři akce, dvě ve stejný čas → Můj program. Očekávaný výsledek: akce seřazené podle času a upozornění na překryv.
- **S2 – Nalezení vhodného stánku:** Stánky → zapnout vegan, bez lepku a pálivé → otevřít detail stánku. Očekávaný výsledek: nabídka, ceny, alergeny a poloha stánku.
- **S3 – Nalezení účinkujícího (doplňkový):** zadat jméno kapely do vyhledávání v záhlaví → otevřít detail účinkujícího. Očekávaný výsledek: den, čas a místo vystoupení.

## 2. Známé nedostatky

Neevidujeme žádné chyby, které by bránily použití webu nebo projití klíčových scénářů. Všechny povinné části, interaktivní funkce i scénáře S1–S3 fungují na mobilu i na desktopu a nálezy z minulého kola testů jsou opravené.

Do finálního odevzdání plánujeme už jen dvě drobná vylepšení:

| Vylepšení | Poznámka |
|---|---|
| Strukturovaná data (JSON-LD), Open Graph a `canonical` | doplníme pro SEO a AEO/GEO spolu s popisem v dokumentaci |
| Hlavní navigace na úzkém mobilu | na šířce 360 px se menu posouvá do strany, doplníme jasnější náznak, že obsahuje další položky |

## 3. Co jsme testovali a jak

Před odevzdáním jsme celou aktuální verzi znovu otestovali (regresní test). Web jsme otevřeli přímo ze souboru v prohlížeči Chromium a prošli všech 14 stránek na šířkách 360 px, 768 px a 1280 px. Detailní výsledky Lighthouse, W3C validace a kontrastu z minulého kola jsou v Progress 03 a screenshoty ve složce `tests/`.

| Kontrola | Jak | Výsledek |
|---|---|---|
| Přetékání obsahu | všech 14 stránek na 360, 768 a 1280 px | žádná stránka nepřetéká |
| Chyby JavaScriptu | konzole prohlížeče na všech stránkách a šířkách | 0 chyb |
| Metadata a struktura | title, meta description, favicon, jeden `h1` na stránku | v pořádku na všech stránkách |
| Formát času | `<time>` s atributem `datetime` | všechny `<time>` ho mají |
| F1 Filtr programu | výběr dne v programu | z 60 akcí zůstane 20 |
| F2 Vyhledávání | dotaz „vegan“ | stránka výsledků zobrazí nalezené položky |
| F3 + F5 Můj program | přidání akcí, z toho dvou ve stejný čas | akce uložené, upozornění na překryv se zobrazí |
| F4 Filtr stánků | vegan + bez lepku | ze 6 stánků zůstanou 2 |
| F7 Kvíz | vyplnění všech otázek a odeslání | výsledek se vyhodnotí |
| Klávesnice | Tab na úvodní stránce, mezerník na tlačítku „Přidat“ | první Tab ukáže „Přeskočit na hlavní obsah“, mezerník přidá akci do Mého programu |
| Kontrast | odkaz na kvíz na úvodní stránce | 5,29:1 (WCAG AA vyžaduje 4,5:1) |

## 4. Použití AI a ověření výstupů

- **Regresní test:** Claude jsme použili k automatizovanému průchodu webem (všechny stránky, tři šířky obrazovky, interaktivní funkce, klávesnice a kontrast). Test běžel v prohlížeči Chromium nad aktuální verzí z repozitáře. Výsledky navazují na ruční testy z Progress 03 a potvrzují, že web funguje bez chyb.
- **Dokumentace:** s pomocí Claude jsme sepsali tento progress podle výsledků testů. Obsah jsme zkontrolovali proti skutečnému stavu webu.

Záznam promptů je ve složce `Prompts/` (soubor pro každého člena týmu).
