# Projektová specifikace – Glizzy Fest

## 1. Identita festivalu

| Položka | Hodnota |
|---|---|
| Název | Glizzy Fest |
| Ročník | 1. ročník (2027) |
| Lokalita | Areál Hořčičná louka, Praha (fiktivní areál) |
| Datumový rozsah | 20. – 22. srpna 2027 (pátek – neděle, 3 dny) |
| Charakter festivalu | Humorný gastronomicko-zábavní festival zasvěcený hot dogu. Spojuje soutěže, hudbu, debaty, workshopy a stánky s novými způsoby přípravy a jedení hot dogů. |
| Hlavní žánry a témata | Profesionální soutěže v jedení hot dogů, koncerty v kostýmech párků, hot dog stánky a ochutnávky, workshopy tvorby hot dogů, debaty „Je hot dog sendvič?“ |

## 2. Účel webu

### 2.1 K čemu web slouží
Web je hlavním informačním kanálem festivalu. Návštěvníkům pomáhá zjistit, co všechno festival nabízí, vybrat si z programu, najít správný stánek podle chuti nebo stravovacích omezení a zorientovat se v areálu.

### 2.2 Hlavní cíle
1. **Představit festival a jeho humorný tón** tak, aby bylo hned jasné, že jde o hot dogy, soutěže a zábavu, a také kdy a kde se festival koná.
2. **Zpřehlednit souběžný program** na čtyřech místech (koncerty, soutěže, debaty, stánky).
3. **Pomoci s výběrem jídla** – najít stánek podle typu hot dogu, pálivosti, ceny a stravovacích omezení (vegan, vegetarián, bez lepku).
4. **Umožnit osobní plánování** – uložit si koncerty, soutěže a debaty do vlastního programu.
5. **Fungovat jako mobile-first web** použitelný přímo v areálu.

### 2.3 Důležité akce uživatele
- zjistit základní informace (kdy, kde, co, za kolik),
- filtrovat program podle dne, místa a typu (soutěž, koncert, debata, workshop, ochutnávka),
- vyhledat účinkujícího (kapelu, soutěžícího, debatéra, kuchaře),
- najít stánek podle typu hot dogu a stravovacích omezení,
- uložit si programové položky do „Mého programu“,
- zjistit, kde je které místo v areálu, jak se tam dostat a jaká platí pravidla.

## 3. Cílové skupiny

### 3.1 Nový zájemce (hot dog nadšenec)
- **Kdo:** člověk, který o festivalu slyšel poprvé a láká ho netradiční téma.
- **Potřeby:** rychle pochopit, co festival nabízí, a rozhodnout se, zda jet.
- **Očekávání:** výrazná úvodní stránka, jasné datum a místo, ukázky toho nejzábavnějšího z programu.
- **Informace a funkce:** úvodní stránka, vybraní účinkující, ukázka programu, vstupenky, doprava.
- **Zařízení:** převážně mobil (odkaz ze sociálních sítí).

### 3.2 Plánovač programu
- **Kdo:** návštěvník se vstupenkou, který chce stihnout co nejvíc soutěží, koncertů a debat.
- **Potřeby:** poskládat si program a vyhnout se překrývání souběžných akcí.
- **Očekávání:** rychlé filtry, přehledný časový rozpis, možnost uložit si výběr.
- **Informace a funkce:** program s filtry, detail položky, „Můj program“, upozornění na překrývání.
- **Zařízení:** mobil i počítač (plánuje doma, upravuje v areálu).

### 3.3 Hladový návštěvník s omezeními
- **Kdo:** člověk, který v areálu hledá jídlo a potřebuje respektovat stravu (vegan, vegetarián, bez lepku, alergie) nebo chuť (pálivé, klasické).
- **Potřeby:** rychle najít stánek s vhodným hot dogem, jeho cenou a informací o alergenech.
- **Očekávání:** jasné filtry stánků, čitelné informace o složení, mapa umístění.
- **Informace a funkce:** přehled a filtr stánků, detail stánku, alergeny, mapa areálu.
- **Zařízení:** mobil přímo v areálu.

### 3.4 Fanoušek konkrétního účinkujícího
- **Kdo:** člověk, který jede kvůli konkrétní kapele, soutěžícímu nebo debatérovi.
- **Potřeby:** rychle zjistit, kdy a kde daný účinkující vystupuje nebo soutěží.
- **Očekávání:** vyhledávání podle jména, detail s popisem a termíny.
- **Informace a funkce:** vyhledávání, seznam účinkujících s filtrem podle typu, detail účinkujícího.
- **Zařízení:** mobil i počítač.

### 3.5 Média, partneři a stánkaři (vedlejší skupina)
- **Kdo:** novinář, partner festivalu nebo provozovatel stánku, který se zajímá o spolupráci nebo účast.
- **Potřeby:** ověřit fakta o festivalu, získat kontakt a zjistit podmínky účasti.
- **Očekávání:** přehledné základní údaje, jasné kontaktní informace a stručné představení festivalu.
- **Informace a funkce:** stránka „O festivalu a kontakt“, informace o stáncích.
- **Zařízení:** převážně počítač.

## 4. Informační architektura

### 4.1 Struktura webu (sitemap)

```mermaid
graph TD
    Home["Úvodní stránka"]

    subgraph Navigace["Hlavní sekce webu"]
        Prog["Program"]
        Ucink["Účinkující"]
        Mista["Místa a scény"]
        Stanky["Stánky"]
        MujProg["Můj program"]
        Prakticke["Praktické informace"]
        Hledani["Výsledky vyhledávání"]
    end

    subgraph Detaily["Detailní stránky a podsekce"]
        ProgDetail["Detail programové položky"]
        UcinkDetail["Detail účinkujícího"]
        MistaDetail["Detail místa"]
        StankyDetail["Detail stánku"]

        Prakt1["Doprava a příjezd"]
        Prakt2["Vstupenky"]
        Prakt3["Alergeny a stravování"]
        Prakt4["Pravidla soutěží a areálu"]
        Prakt5["Často kladené otázky"]
        Prakt6["O festivalu a kontakt"]
    end

    %% Hlavní vazby z Úvodní stránky
    Home --> Prog
    Home --> Ucink
    Home --> Mista
    Home --> Stanky
    Home --> MujProg
    Home --> Prakticke
    Home --> Hledani

    %% Vazby na detaily
    Prog --> ProgDetail
    Ucink --> UcinkDetail
    Mista --> MistaDetail
    Stanky --> StankyDetail

    %% Vazby na praktické informace
    Prakticke --> Prakt1
    Prakticke --> Prakt2
    Prakticke --> Prakt3
    Prakticke --> Prakt4
    Prakticke --> Prakt5
    Prakticke --> Prakt6
```

### 4.2 Hlavní navigace
**Program · Účinkující · Místa · Stánky · Praktické informace · Můj program** a vyhledávací pole.
- Na mobilu je navigace v rozbalovacím menu, vyhledávání a „Můj program“ zůstávají vždy viditelné v záhlaví.
- Na detailních stránkách je **drobečková navigace** (např. Úvod › Stánky › Název stánku).
- Patička opakuje hlavní odkazy, kontakt a „O festivalu“.

### 4.3 Vztahy mezi hlavními částmi
- Detail účinkujícího → jeho programové položky → místo.
- Detail programové položky → účinkující, místo, tlačítko „Přidat do mého programu“.
- Detail místa → program na daném místě a případně stánky v jeho blízkosti.
- Detail stánku → místo v areálu, nabídka a alergeny.
- Vyhledávání → výsledky z účinkujících, programu, míst a stánků.
- Úvodní stránka → všechny hlavní sekce a pohled „Dnes“.

### 4.4 Účel jednotlivých částí

| Část | Účel |
|---|---|
| Úvodní stránka | Představit festival, jeho tón a nasměrovat uživatele k hlavním úkolům |
| Program | Ukázat všechny akce a umožnit filtrování a ukládání |
| Účinkující | Přehled a detail kapel, soutěžících, debatérů a kuchařů |
| Místa a scény | Popsat místa konání a co se na nich děje |
| Stánky | Pomoci vybrat jídlo podle chuti a stravovacích omezení |
| Můj program | Osobní plán uživatele uložený v prohlížeči |
| Praktické informace | Odpovědět na organizační otázky, alergeny, pravidla a kontakty|
| Výsledky vyhledávání | Zobrazit nalezené účinkující, program, místa a stánky |

## 5. Uživatelské scénáře

Tyto 3 klíčové scénáře budeme dále používat při prototypování, implementaci a ověřování.

### Scénář S1 – Sestavení osobního programu
- **Typ uživatele:** plánovač programu (3.2)
- **Cíl:** sestavit si program na sobotu tak, aby stihl soutěž v jedení a večerní koncert.
- **Výchozí situace:** je doma na mobilu a otevře úvodní stránku.
- **Postup:** otevře Program, vyfiltruje sobotu a typy „soutěž“ a „koncert“, přidá tři položky, z nichž dvě se časově překrývají.
- **Očekávaný výsledek:** v „Mém programu“ vidí vybrané položky seřazené podle času a upozornění na překrývání.

### Scénář S2 – Nalezení vhodného stánku
- **Typ uživatele:** hladový návštěvník s omezeními (3.3)
- **Cíl:** najít veganský a pálivý hot dog, který je bez lepku.
- **Výchozí situace:** stojí v areálu, používá mobil a má hlad.
- **Postup:** otevře Stánky, zapne filtry „vegan“, „bez lepku“ a „pálivé“ a otevře detail vybraného stánku.
- **Očekávaný výsledek:** vidí nabídku, cenu, alergeny a polohu stánku v areálu.

### Scénář S3 – Nalezení oblíbeného účinkujícího
- **Typ uživatele:** fanoušek účinkujícího (3.4)
- **Cíl:** zjistit, kdy a kde vystupuje konkrétní kapela v kostýmech párků.
- **Výchozí situace:** zná jen jméno kapely, je na počítači a nezná strukturu webu.
- **Postup:** zadá jméno do vyhledávacího pole, zobrazí výsledky a otevře detail účinkujícího.
- **Očekávaný výsledek:** vidí den, čas a místo vystoupení a může ho přidat do svého programu.
