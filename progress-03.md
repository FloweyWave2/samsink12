# Progress 03 – Glizzy Fest

Třetí průběžné odevzdání: první funkční implementace webu (složka `web/`).

## 1. Co je implementováno

Implementovali jsme všechny stránky z wireframu a sitemapy v projektové specifikaci:

| Stránka | Soubor |
|---|---|
| Úvodní stránka | `index.html` |
| Program | `program.html` |
| Detail programové položky | `program-detail.html` |
| Účinkující | `ucinkujici.html` |
| Detail účinkujícího | `ucinkujici-detail.html` |
| Místa a scény | `mista.html` |
| Detail místa | `misto-detail.html` |
| Stánky | `stanky.html` |
| Detail stánku | `stanek-detail.html` |
| Hot dog kvíz | `kviz.html` |
| Můj program | `muj-program.html` |
| Praktické informace | `prakticke-informace.html` |
| Výsledky vyhledávání | `hledani.html` |
| O festivalu a kontakt | `o-festivalu.html` |

Interaktivní funkce:

| ID | Funkce | Stav |
|---|---|---|
| F1 | Filtr programu podle dne, místa a typu | hotovo |
| F2 | Vyhledávání (pole v záhlaví + stránka výsledků) | hotovo |
| F3 | Můj program uložený v prohlížeči (localStorage) | hotovo |
| F4 | Filtr stánků podle typu, pálivosti, ceny a stravovacích omezení | hotovo |
| F5 | Upozornění na časové překrývání v Mém programu | hotovo |
| F6 | Pohled „Dnes / Právě probíhá“ | hotovo |
| F7 | Hot dog kvíz „Je hot dog sendvič?“ | hotovo |

Web běží čistě v prohlížeči (HTML, CSS, JavaScript) bez serveru, databáze a build procesu. Data se načítají z datové základny `data.json`.

## 2. Aktuální best practices a trendy v UX a designu

Při výběru jsme vycházeli z materiálů předmětu (UI best practices, Laws of UX).

### Animace pomocí CSS `@keyframes`
- **Co to je:** jemné animace (objevení obsahu, přechody, zvýraznění) napsané v CSS místo JavaScriptu.
- **Proč:** animace dává uživateli zpětnou vazbu a vede jeho pozornost. CSS animace jsou plynulejší a nezatěžují hlavní vlákno JavaScriptu.
- **Jak jsme to použili:** animace `live-pulse` u pohledu „Právě probíhá“ na úvodní stránce: pulzující červená tečka označuje akci, která právě běží (akce „Následuje“ má tečku bez pulzování). Plynulé přechody (`transition`) mají i hover stavy tlačítek a karet.
- **Přístupnost:** respektujeme `prefers-reduced-motion`: když má uživatel v systému omezené animace, CSS je všechny vypne.

### Pilulky (pill buttons / chips)
- **Co to je:** zaoblené štítky a tlačítka, typicky pro filtry a kategorie.
- **Proč:** jsou dobře rozpoznatelné jako ovladatelný prvek a mají velkou dotykovou plochu, což odpovídá Fittsovu zákonu. Na mobilu se pohodlně ovládají palcem.
- **Jak jsme to použili:** jednotná proměnná `--radius-pill` pro vyhledávací pole a tlačítko v záhlaví, odkaz „Můj program“, položky hlavní navigace, rychlé odkazy na sekce v Praktických informacích, datum na úvodní stránce a akční tlačítka.

### Hover efekty
- **Co to je:** vizuální změna prvku při najetí myší (barva, stín, posun).
- **Proč:** jasně ukazuje, že je prvek klikatelný, a dává okamžitou zpětnou vazbu.
- **Jak jsme to použili:** karty programu, účinkujících a stánků (u programu se zvýrazní okraj barvou typu akce), odkazy v navigaci, drobečkové navigaci a patičce, tlačítka, filtry (zaškrtávátka, výběry) a odpovědi v kvízu.
- **Přístupnost:** vedle hover efektů má web výrazný stav `:focus-visible`, takže je při ovládání klávesnicí vždy vidět, kde je fokus.

### Zaoblený design (rounded design)
- **Co to je:** zaoblené rohy karet, tlačítek a obrázků.
- **Proč:** působí přátelsky a moderně, což sedí k humornému tónu festivalu. Podle efektu estetické použitelnosti (Aesthetic-Usability Effect) uživatelé vnímají příjemně vypadající rozhraní jako snáze použitelné.
- **Jak jsme to použili:** tři úrovně zaoblení v CSS proměnných (`--radius-s` 8 px, `--radius-m` 14 px, `--radius-l` 22 px) plus `--radius-pill` pro pilulky, použité konzistentně na kartách, tlačítkách, polích a obrázcích.

## 3. Co se změnilo proti prototypu a proč

| Změna | Proč |
|---|---|
| Přidán JavaScript | Prototyp interaktivitu jen naznačoval. Ve webu filtry, vyhledávání a Můj program skutečně fungují nad daty z `data.json`. |
| Celý vzhled v CSS | Wireframe byl bez finálního vzhledu. Doplnili jsme barvy, typografii, rozložení pro mobil i desktop a prvky z kapitoly 2. |
| Funkční interaktivita | Interaktivní prvky z prototypu jsou teď funkční, ne jen proklikávací. |
| Data načítaná z `data.json` | Web čte data přímo z odevzdané datové základny. Prohlížeč ale nedovolí načíst JSON u stránky otevřené přímo ze souboru (`file://`), proto máme záložní kopii `js/data.js` se stejnými daty, kterou web v takovém případě použije. |

Obsah a informační architektura se oproti specifikaci nezměnily.

## 4. Testy a kontroly

Testování provedl Matouš (role UX tester), responzivitu otestoval Dave. Žádný z nálezů neblokuje použití webu. Drobné chyby, které jsme našli (formát elementu `<time>` ve statickém HTML, nízký kontrast jednoho odkazu, ovládání tlačítka „Přidat do Mého programu“ mezerníkem a chybějící favicon), jsou uvedené v tabulce a všechny jsme ještě před odevzdáním opravili. Screenshoty ke všem kontrolám jsou ve složce `tests/`.

| Kontrola | Nástroj | Výsledek | Co jsme opravili |
|---|---|---|---|
| Validita HTML | W3C validátor (Nu Html Checker, stejný jako na validator.w3.org) | 9 ze 14 stránek bez chyb i varování. Na 5 stránkách je 68 chyb stejného typu: `<time>` bez atributu `datetime` (program 60, misto-detail 3, muj-program 3, program-detail 1, ucinkujici-detail 1). | doplnili jsme atribut `datetime` ve strojovém formátu, všechny `<time>` ho teď mají |
| Výkon, přístupnost, SEO | Lighthouse 13.6, Mobile | `index.html`: Performance 98, Accessibility 96, Best Practices 96, SEO 100. `program.html`: 96, 100, 96, 100. Body ubírá nízký kontrast odkazu na kvíz a chybějící favicon. | obě příčiny opraveny (viz kontrast a favicon) |
| Kontrast barev | Lighthouse + výpočet podle WCAG (stejný vzorec jako WebAIM) | Text na pozadí 13,52:1 a hořčicová tlačítka 9,96:1 jsou v pořádku. Odkaz „Spustit Hot dog kvíz →“ na `index.html` má jen 2,98:1 (min. 4,5:1). | barvy odkazu upraveny, nově 5,29:1 |
| Ovládání klávesnicí | test jen klávesnicí (Tab, Shift+Tab, Enter, mezerník) na `program.html`, simulovaný v Chromu | Skip link se objeví na první Tab, fokus je vždy vidět a nikde neuvízne, filtr jde ovládat. „+ Přidat do Mého programu“ funguje Enterem, ale ne mezerníkem. | doplnili jsme obsluhu mezerníku, tlačítko teď reaguje na Enter i mezerník |
| Responzivita | DevTools, šířky 360 px, 768 px, 1280 px a skutečný telefon | v pořádku, jedna drobnost: na `prakticke-informace.html` při šířce 360 px přesahuje tabulka vstupenek o 14 px a stránku jde mírně posunout do strany | tabulka se na mobilu posouvá uvnitř své sekce (`overflow-x: auto`), stránka už nepřetéká |
| Scénář S1 – osobní program | emulace mobilu, šířka 360 px | v pořádku: akce seřazené podle času, upozornění na překryv se zobrazí | bez úprav |
| Scénář S2 – nalezení stánku | emulace mobilu, šířka 360 px | v pořádku: je vidět nabídka, ceny, alergeny i poloha | bez úprav |

### Shrnutí a provedené opravy

Klíčové scénáře S1 a S2 fungují a Lighthouse hodnotí web vysoko (výkon 96–98, přístupnost 96–100, SEO 100). Žádný z nálezů nebránil použití webu, přesto jsme je všechny opravili ještě před odevzdáním:

| Nález | Závažnost | Provedená oprava |
|---|---|---|
| `<time>` bez atributu `datetime` (68 chyb na 5 stránkách) | drobný | doplněn `datetime` ve strojovém formátu, např. `<time datetime="2027-08-21T13:00">13:00</time>` |
| Odkaz „Spustit Hot dog kvíz →“ má kontrast 2,98:1 | významný (WCAG AA) | upravena barva odkazu, kontrast je nově 5,29:1 |
| „+ Přidat do Mého programu“ nejde aktivovat mezerníkem | významný (přístupnost) | odkaz s `role="button"` doplněn o obsluhu mezerníku |
| Tabulka vstupenek přesahuje na 360 px o 14 px | drobný | sekce s tabulkou má `overflow-x: auto` |
| Chybí favicon | drobný | přidána ikona `img/favicon.svg` do `<head>` všech stránek |

## 5. Použití AI a ověření výstupů

### Použité nástroje
- **Google Gemini** (Gemini Argon, Gemini Flash; funkce Antigravity a Canvas)
- **Anthropic Claude** (Claude Opus, Claude Sonnet; funkce Artifacts)

Podrobný záznam promptů je ve složce `Prompts/` (soubor pro každého člena týmu).

### K čemu jsme AI v této etapě použili
- **Implementace CSS a JavaScriptu:** z HTML stránek a wireframu jsme s pomocí AI dopsali vzhled (`css/style.css`) a interaktivní funkce (`js/main.js`): filtry programu a stánků, vyhledávání, Můj program a kvíz.
- **Ilustrace:** obrázky do úvodní stránky, k účinkujícím a mapy míst (SVG ve složce `img/`), jak zadání vyžaduje.
- **Ladění chyb a úpravy vzhledu:** chyby nalezené při ručním procházení webu jsme AI popsali a nechali opravit.
- **Data:** kontrola, že `data.json` odpovídá aktualizované projektové specifikaci.
- **Testování:** Matouš použil Claude k automatizaci části testů z kapitoly 4 (W3C validace všech 14 stránek, Lighthouse, výpočet kontrastu, test klávesnicí a průchod scénáři S1 a S2) a k pořízení screenshotů. Každý krok i výsledek sám schvaloval, nechal si vysvětlit, jak chybu ve validátoru ověřit ručně, a zakázal AI cokoli opravovat nebo si vymýšlet. Nalezené chyby AI jen zapsala, opravili jsme je sami.

### Jak jsme výstupy ověřovali
Každou změnu od AI jsme si otevřeli v prohlížeči a prošli ručně, na mobilní i desktopové šířce. Tímto procházením jsme našli chyby, které AI sama neodhalila:
- filtr programu podle dne a typu akce zpočátku nic nefiltroval, zobrazovaly se pořád všechny akce,
- odkaz na detail akce, účinkujícího nebo místa otevíral vždy stejnou položku (např. klik na „Duel jedlíků“ otevřel „Koncert v kostýmech“),
- obrázek v hero sekci byl posunutý tak, že se tlačítka zalomila pod sebe,
- datum v hero sekci bylo na mobilu příliš velké a nevešlo se na jeden řádek,
- rychlý přechod na sekci v Praktických informacích odscrolloval tak daleko, že nebyl vidět nadpis sekce.

Všechny tyto chyby jsme vrátili AI k opravě a výsledek znovu ověřili v prohlížeči. Dále jsme zkontrolovali, že záložní kopie dat `js/data.js` obsahuje přesně stejná data jako `data.json`, a provedli testy popsané v kapitole 4.

### Co jsme změnili nebo odmítli
- **Odmítnuto:** AI při úpravě dat sama od sebe změnila i HTML wireframu a vložila JSON soubory do frontendu, což nebylo v zadání. Tyto změny jsme nepřijali a požadovali úpravu jen v rozsahu dat.
- **Doplněno vlastním návrhem:** barevné rozlišení typů akcí v programu (soutěž, koncert, debata…) jsme si vymysleli sami a AI jsme ho zadali. Stejný princip jsme pak rozšířili i na stravovací preference u stánků, aby byl web konzistentní.
- **Ruční doladění:** u posunu obrázku v hero sekci jsme si od AI nechali vysvětlit, které řádky CSS mění, abychom mohli pozici dolaďovat sami.

### Zhodnocení
AI výrazně urychlila psaní CSS a JavaScriptu i tvorbu ilustrací. Zároveň se ukázalo, že její výstupy nejsou spolehlivé bez kontroly: funkční chyby ve filtrech a odkazech jsme odhalili až ručním testováním. Za výsledek odpovídá tým a každou změnu jsme proto sami ověřili v prohlížeči.
