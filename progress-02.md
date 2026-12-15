# Progress 02 – Glizzy Fest

## 1. Seznam navržených funkcí

| ID | Funkce | Kde na webu |
|---|---|---|
| F1 | Filtr programu podle dne, místa a typu (soutěž, koncert, debata, workshop, ochutnávka) | Program |
| F2 | Vyhledávání účinkujících, programu a stánků (pole v záhlaví + stránka s výsledky) | Záhlaví, Výsledky vyhledávání |
| F3 | Můj program – uložení položek do osobního programu v prohlížeči (bez účtu) | Program, detail položky, Můj program |
| F4 | Filtr stánků podle typu hot dogu, pálivosti, ceny a stravovacích omezení | Stánky |
| F5 | Upozornění na časové překrývání položek v „Mém programu“ | Můj program |
| F6 | Pohled „Dnes / Právě probíhá“ | Úvodní stránka, Program |

## 2. Vazba funkcí na uživatelské potřeby

| Funkce | Cílová skupina | Potřeba, kterou řeší | Scénář |
|---|---|---|---|
| F1 Filtr programu | 3.2 Plánovač programu | Souběžný program na čtyřech místech je nepřehledný; uživatel chce vidět jen to, co ho zajímá | S1 |
| F2 Vyhledávání | 3.4 Fanoušek účinkujícího | Rychle zjistit, kdy a kde vystupuje konkrétní kapela nebo soutěžící, bez procházení celého programu | S3 |
| F3 Můj program | 3.2 Plánovač programu | Sestavit si vlastní plán a vrátit se k němu později, i v areálu | S1 |
| F4 Filtr stánků | 3.3 Hladový návštěvník s omezeními | Najít vhodný hot dog (vegan, bez lepku, pálivý) bez procházení všech stánků | S2 |
| F5 Upozornění na překrývání | 3.2 Plánovač programu | Odhalit, že dvě vybrané akce probíhají ve stejný čas na různých místech | S1 |
| F6 Dnes / Právě probíhá | 3.1 Nový zájemce, 3.2 Plánovač programu | Hned vidět, co se děje teď a co začne za chvíli | – |

## 3. co bylo ověřeno a jak

Každý pondělí máme analytickou a konzultační schůzku na projednaní porjektu pro web design, zde si týmově projednáváme veškeré záležitosti které byly vygenerovány buď za pomocí: Cloude/Gemini. Každý člen týmu projel náš výstup a schodli jsme se že se náš postup v projektu líbí, ovšem jsme zklamáni že nemůžeme přidat vzdálený backend API. 

## 4. použití AI a ověření AI výstupů

Byly použitý tyhle následovné modely: 
  Google:
    - Gemini flash 3.8
    - Gemini Argon 
  Anthropic:
    - Cloude Opus 5.5
    - Cloude Sonnet 5.5

Byly použity následné funkce: 
  Gemini:
    - Antigravity
    - Canvas
  Cloude:
    - Artifacts

Naše promtpy byly rozdělemé do jednotlivých souboru z důvodu organizace:
- [Boháček](./Prompts/Bohacek.md)
- [Hauptfleisch](./Prompts/Hauptfleisch.md)
- [Bhuiyan](./Prompts/Bhuiyan.md)
- [Židkov](./Prompts/Zidkov.md)
- [Hála](./Prompts/Hala.md)
