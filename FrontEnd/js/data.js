/* ==========================================================================
   GLIZZY FEST 2027 – ZÁLOŽNÍ KOPIE DAT (NEUPRAVOVAT RUČNĚ)

   Originál dat je Data/data.json. Tahle kopie existuje jen proto, aby web
   fungoval i po otevření dvojklikem ze složky (adresa file:///…), kde
   prohlížeč nedovolí JavaScriptu načíst JSON soubor.

   Po KAŽDÉ změně Data/data.json kopii obnov – v terminálu VS Code
   (PowerShell) v kořeni projektu spusť:

   $d = Get-Content Data/data.json -Raw -Encoding UTF8; [IO.File]::WriteAllText("$PWD/FrontEnd/js/data.js", "window.GLIZZY_DATA = $d;", [Text.UTF8Encoding]::new($false))

   (Poznámka: tímto příkazem se smaže i tahle hlavička – to nevadí.)
   ========================================================================== */
window.GLIZZY_DATA = {
  "$schema": "./data.schema.json",
  "festival": {
    "id": "glizzy-fest-2027",
    "name": "Glizzy Fest",
    "edition": 2027,
    "motto": "Festival, kde je párek v rohlíku středem vesmíru",
    "dates": "20. - 22. srpna 2027",
    "startDate": "2027-08-20T12:00:00+02:00",
    "endDate": "2027-08-22T23:30:00+02:00",
    "location": {
      "venue": "Areál Hořčičná louka",
      "city": "Praha",
      "country": "Česká republika",
      "countryCode": "CZ",
      "address": "Hořčičná louka, Praha"
    },
    "description": "Humorný gastronomicko-zábavní festival zasvěcený hot dogu. Tři dny profesionálního pojídání hot dogů na čas, koncertů kapel v kostýmech párků, filozofických debat v Sendvičovém tribunálu a více než 20 unikátních stánků s uzenářskými i veganskými specialitami.",
    "days": [
      {
        "id": "den-1",
        "name": "Pátek 20. 8.",
        "date": "2027-08-20",
        "label": "Pátek 20. 8. 2027",
        "openingHours": "12:00 - 23:30"
      },
      {
        "id": "den-2",
        "name": "Sobota 21. 8.",
        "date": "2027-08-21",
        "label": "Sobota 21. 8. 2027",
        "openingHours": "11:00 - 23:30"
      },
      {
        "id": "den-3",
        "name": "Neděle 22. 8.",
        "date": "2027-08-22",
        "label": "Neděle 22. 8. 2027",
        "openingHours": "11:00 - 23:30"
      }
    ]
  },
  "places": [
    {
      "id": "m1",
      "name": "Párková scéna",
      "zone": "Zóna Sever",
      "capacity": 3000,
      "capacityFormatted": "3 000 návštěvníků",
      "type": "Hlavní hudební stage",
      "description": "Hlavní open-air pódium ve tvaru rozevřené briošky. Vystupují zde výhradně hudební kapely v nadživotních kostýmech párků, klobás a dochucovadel."
    },
    {
      "id": "m2",
      "name": "Soutěžní aréna",
      "zone": "Zóna Střed",
      "capacity": 1500,
      "capacityFormatted": "1 500 diváků (tribuny)",
      "type": "Sportovní koloseum jedlíků",
      "description": "Adrenalinová aréna s digitálními časomírami a váhami. Zde probíhají profesionální i amatérské soutěže v pojídání hot dogů na čas a pálivost."
    },
    {
      "id": "m3",
      "name": "Sendvičový tribunál",
      "zone": "Zóna Východ (Klidová)",
      "capacity": 400,
      "capacityFormatted": "400 míst k sezení",
      "type": "Debatní stan a soudní síň",
      "description": "Šapitó upravené jako soudní síň, kde přední gastronomičtí teoretici, právníci a komici vedou vášnivé debaty na téma „Je hot dog sendvič?“."
    },
    {
      "id": "m4",
      "name": "Ulice stánků",
      "zone": "Zóna Jih (Gastronomie)",
      "capacity": 1000,
      "capacityFormatted": "Průchozí bulvár + gastro stage",
      "type": "Gastronomická zóna a workshopy",
      "description": "Srdce vůní a chutí. Kromě desítek stánků s hot dogy všech myslitelných stylů zde na malé kuchyňské scéně probíhají workshopy a řízené ochutnávky."
    }
  ],
  "performers": [
    {
      "id": "u1",
      "name": "Hořčiční Kejklíři",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u2",
      "name": "Křupavá Střívka",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u3",
      "name": "Párci v Rohlíku",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u4",
      "name": "Kečupový Masakr",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u5",
      "name": "Vídeňská Filharmonie Uzenin",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u6",
      "name": "Slaninová Kavalérie",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u7",
      "name": "Cibulové Slzy",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u8",
      "name": "Punková Brioška",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u9",
      "name": "Grilovací Rošt",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u10",
      "name": "Paprikový Syndicate",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u11",
      "name": "Křenová Vlna",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u12",
      "name": "Kariwurst Express",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u13",
      "name": "Uzené Duše",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u14",
      "name": "Relish & Roll",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u15",
      "name": "Tofu Párci",
      "category": "Kapela v kostýmu párku",
      "role": "Kapela v kostýmu párku",
      "bio": "Energická kapela vystupující výhradně v pěnových kostýmech obřích uzenin a rohlíků. Jejich repertoár kombinuje chytlavé melodie s texty o nočním hladu u stánku."
    },
    {
      "id": "u16",
      "name": "Takeru „Čelist“ Novák",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u17",
      "name": "Golem z Holešovic",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u18",
      "name": "Blesková Bára",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u19",
      "name": "Profesor Párkožrout",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u20",
      "name": "Bezedný Bedřich",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u21",
      "name": "Hurikán Honza",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u22",
      "name": "Valibuk z Vršovic",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u23",
      "name": "Železný Žaludek",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u24",
      "name": "Párková Kometa",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u25",
      "name": "Maxi-Čelist Marek",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u26",
      "name": "Kráčející Trávicí Trakt",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u27",
      "name": "Laminární Lukáš",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u28",
      "name": "Chilli Terminátor",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u29",
      "name": "Rohlíkový Přízrak",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u30",
      "name": "Briošková Královna",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Držitel(ka) několika národních rekordů v rychlojedení hot dogů. Trénuje technikou namáčení pečiva a dokáže spořádat tucet párků pod tři minuty."
    },
    {
      "id": "u31",
      "name": "JUDr. Otakar Kůrka",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u32",
      "name": "Doc. PhDr. Marie Střídková",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u33",
      "name": "Filozof Pečiva Květoslav",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u34",
      "name": "Advokát Taco Teorie",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u35",
      "name": "Soudce Dijonský",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u36",
      "name": "Ing. Geometr Škrobu",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u37",
      "name": "Puristka Pavlína",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u38",
      "name": "Rétor Rohlík",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u39",
      "name": "Strukturální Rebel",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u40",
      "name": "Děkan Sendvičové Fakulty",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u41",
      "name": "Analytička Alžběta",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u42",
      "name": "Skeptik ze Stánku",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u43",
      "name": "Taxonom Tomáš",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u44",
      "name": "Doktorka Definice",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u45",
      "name": "Ombudsman Uzenin",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Neúnavný řečník Sendvičového tribunálu, který pomocí diagramů a ústavního práva dokazuje pravdu o podstatě párku v rohlíku."
    },
    {
      "id": "u46",
      "name": "Šéfkuchař Zdeněk Uzenář",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u47",
      "name": "Mistr Fermentace Kimchi",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u48",
      "name": "Královna Bezlepkového Těsta",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u49",
      "name": "Alchymista Omáček",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u50",
      "name": "Vegan Mág Vojta",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u51",
      "name": "Řezník ze Staré Školy",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u52",
      "name": "Brioškový Pekař Pierre",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u53",
      "name": "Chilli Šaman Carlos",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u54",
      "name": "Lanýžová Lucie",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u55",
      "name": "Severský Hotdogář Sven",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u56",
      "name": "Uzenářský Dědeček",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u57",
      "name": "Molekulární Hořčičář",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u58",
      "name": "Král Křupavé Cibulky",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u59",
      "name": "Sladký Pekař Radek",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u60",
      "name": "Specialistka na Tofu Klára",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Gastronomický vizionář, který návštěvníkům na workshopech a ochutnávkách ukazuje, jak připravit dokonalý domácí párek, briošku i fermentované dochucovadlo."
    },
    {
      "id": "u61",
      "name": "DJ Rohlík & MC Párek",
      "category": "Hudební duo & DJs",
      "role": "Hudební duo & DJs",
      "bio": "Legendární festivalová dvojice kombinující electro-swing, bouncující párkové beaty a živý beatbox s megafonem ve tvaru hořčičné lahve."
    },
    {
      "id": "u62",
      "name": "Hořčičný Kvartet",
      "category": "Smyčcový soubor v kostýmech",
      "role": "Smyčcový soubor v kostýmech",
      "bio": "Klasické smyčcové těleso hrající v kostýmech dijonské, kremžské, plnotučné a francouzské hořčice. Virtuózní úpravy rockových i klasických melodií."
    },
    {
      "id": "u63",
      "name": "Blesková Žaneta",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Vycházející hvězda české scény extrémního jedení. Drží rekord v rychlosti spořádání pěti párků v rohlíku bez zapíjení za 42 sekund."
    },
    {
      "id": "u64",
      "name": "Žrout Dave „Kobliha“",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Americko-český veterán pojídacích soutěží, pověstný svou taktikou dvojitého stlačení briošky. Do Prahy přijíždí vyzvat místní mistry."
    },
    {
      "id": "u65",
      "name": "Hladový Hroznýš",
      "category": "Profesionální jedlík",
      "role": "Profesionální jedlík",
      "bio": "Záhadný maskovaný soutěžící, který hot dogy spíše polyká než kouše. Jeho vystoupení v aréně přitahují davy udivených diváků."
    },
    {
      "id": "u66",
      "name": "Prof. PhDr. Antonín Chlebíček, CSc.",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Emeritní profesor katedry kulinářské ontologie. Autor čtyřsetstránkového spisu „O hranicích rohlíku a sendvičovém imperialismu“."
    },
    {
      "id": "u67",
      "name": "Magistr Kečupovský",
      "category": "Debatér & filozof pečiva",
      "role": "Debatér & filozof pečiva",
      "bio": "Radikální polemik a mluvčí Kečupové ligy, který ve sporech před tribunálem nekompromisně obhajuje sladká rajčatová dochucovadla."
    },
    {
      "id": "u68",
      "name": "Bratwurst Baron Otto",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Hostující bavorský mistr řezník s třicetiletou rodinnou tradicí výroby klobás a uzenin na bukovém dřevě."
    },
    {
      "id": "u69",
      "name": "Tony „Coney“ Marinara",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Přední newyorský propagátor pouličních Coney Island hot dogů, jehož tajná hovězí chilli směs vyhrála tři mezinárodní gastro ceny."
    },
    {
      "id": "u70",
      "name": "Kimchi Ninja Lee",
      "category": "Šéfkuchař & mistr uzenář",
      "role": "Šéfkuchař & mistr uzenář",
      "bio": "Korejsko-český šéfkuchař specializující se na pálivé fermentované speciality, asijskou pouliční fúzi a křupavé hot dogy v panko strouhance."
    }
  ],
  "program": [
    {
      "id": "p1",
      "title": "Koncert v kostýmech: Hořčiční Kejklíři",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "13:00",
      "end": "14:00",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u1",
      "performerIds": [
        "u1"
      ],
      "description": "Živé vystoupení kapely Hořčiční Kejklíři v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p2",
      "title": "Duel jedlíků: Takeru „Čelist“ Novák vs. Blesková Žaneta (10 minut na maximum)",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "13:00",
      "end": "14:00",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u16",
      "performerIds": [
        "u16",
        "u63"
      ],
      "description": "Napínavý generační souboj v pojídání hot dogů na čas! Zkušený matador Takeru „Čelist“ Novák čelí mladé vyzyvatelce Bleskové Žanetě."
    },
    {
      "id": "p3",
      "title": "Tribunál: Je hot dog sendvič? Řeční JUDr. Otakar Kůrka",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "13:00",
      "end": "14:00",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u31",
      "performerIds": [
        "u31"
      ],
      "description": "Interaktivní debata s hlasováním publika. JUDr. Otakar Kůrka předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p4",
      "title": "Workshop: Domácí hot dog podle Šéfkuchař Zdeněk Uzenář",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "13:00",
      "end": "14:00",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u46",
      "performerIds": [
        "u46"
      ],
      "description": "Praktický workshop tvorby vlastního hot dogu, míchání domácí hořčice a správného opékání rohlíku."
    },
    {
      "id": "p5",
      "title": "Koncert v kostýmech: Křupavá Střívka",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "14:30",
      "end": "15:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u2",
      "performerIds": [
        "u2"
      ],
      "description": "Živé vystoupení kapely Křupavá Střívka v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p6",
      "title": "Duel jedlíků: Golem z Holešovic v akci (10 minut na maximum)",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "14:30",
      "end": "15:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u17",
      "performerIds": [
        "u17"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Golem z Holešovic překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p7",
      "title": "Tribunál: Je hot dog sendvič? Řeční Doc. PhDr. Marie Střídková",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "14:30",
      "end": "15:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u32",
      "performerIds": [
        "u32"
      ],
      "description": "Interaktivní debata s hlasováním publika. Doc. PhDr. Marie Střídková předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p8",
      "title": "Řízená ochutnávka: Speciály šéfkuchaře (Mistr Fermentace Kimchi)",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "14:30",
      "end": "15:30",
      "type": "ochutnávka",
      "placeId": "m4",
      "performerId": "u47",
      "performerIds": [
        "u47"
      ],
      "description": "Komentovaná degustace 4 netradičních úprav párků včetně rostlinných a bezlepkových variant."
    },
    {
      "id": "p9",
      "title": "Koncert v kostýmech: Párci v Rohlíku",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "16:30",
      "end": "17:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u3",
      "performerIds": [
        "u3"
      ],
      "description": "Živé vystoupení kapely Párci v Rohlíku v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p10",
      "title": "Duel jedlíků: Blesková Bára v akci (10 minut na maximum)",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "16:30",
      "end": "17:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u18",
      "performerIds": [
        "u18"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Blesková Bára překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p11",
      "title": "Tribunál: Je hot dog sendvič? Řeční Filozof Pečiva Květoslav",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "16:30",
      "end": "17:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u33",
      "performerIds": [
        "u33"
      ],
      "description": "Interaktivní debata s hlasováním publika. Filozof Pečiva Květoslav předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p12",
      "title": "Workshop: Domácí hot dog podle Královna Bezlepkového Těsta",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "16:30",
      "end": "17:30",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u48",
      "performerIds": [
        "u48"
      ],
      "description": "Praktický workshop tvorby vlastního hot dogu, míchání domácí hořčice a správného opékání rohlíku."
    },
    {
      "id": "p13",
      "title": "Koncert v kostýmech: Kečupový Masakr",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "18:30",
      "end": "19:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u4",
      "performerIds": [
        "u4"
      ],
      "description": "Živé vystoupení kapely Kečupový Masakr v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p14",
      "title": "Duel jedlíků: Profesor Párkožrout v akci (10 minut na maximum)",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "18:30",
      "end": "19:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u19",
      "performerIds": [
        "u19"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Profesor Párkožrout překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p15",
      "title": "Tribunál: Je hot dog sendvič? Řeční Advokát Taco Teorie",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "18:30",
      "end": "19:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u34",
      "performerIds": [
        "u34"
      ],
      "description": "Interaktivní debata s hlasováním publika. Advokát Taco Teorie předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p16",
      "title": "Řízená ochutnávka: Speciály šéfkuchaře (Alchymista Omáček)",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "18:30",
      "end": "19:30",
      "type": "ochutnávka",
      "placeId": "m4",
      "performerId": "u49",
      "performerIds": [
        "u49"
      ],
      "description": "Komentovaná degustace 4 netradičních úprav párků včetně rostlinných a bezlepkových variant."
    },
    {
      "id": "p17",
      "title": "Koncert v kostýmech: Vídeňská Filharmonie Uzenin",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "20:30",
      "end": "21:45",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u5",
      "performerIds": [
        "u5"
      ],
      "description": "Živé vystoupení kapely Vídeňská Filharmonie Uzenin v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p18",
      "title": "Duel těžkých vah: Bezedný Bedřich vs. Žrout Dave „Kobliha“",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "20:30",
      "end": "21:45",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u20",
      "performerIds": [
        "u20",
        "u64"
      ],
      "description": "Mezinárodní prestižní souboj dvou obrů jedlického sportu pod dohledem mezinárodních rozhodčích."
    },
    {
      "id": "p19",
      "title": "Tribunál: Je hot dog sendvič? Řeční Soudce Dijonský",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "20:30",
      "end": "21:45",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u35",
      "performerIds": [
        "u35"
      ],
      "description": "Interaktivní debata s hlasováním publika. Soudce Dijonský předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p20",
      "title": "Workshop: Domácí hot dog podle Vegan Mág Vojta",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "20:30",
      "end": "21:45",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u50",
      "performerIds": [
        "u50"
      ],
      "description": "Praktický workshop tvorby vlastního hot dogu, míchání domácí hořčice a správného opékání rohlíku."
    },
    {
      "id": "p21",
      "title": "Koncert v kostýmech: Slaninová Kavalérie",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "13:00",
      "end": "14:00",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u6",
      "performerIds": [
        "u6"
      ],
      "description": "Živé vystoupení kapely Slaninová Kavalérie v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p22",
      "title": "Duel jedlíků: Hurikán Honza v akci (10 minut na maximum)",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "13:00",
      "end": "14:00",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u21",
      "performerIds": [
        "u21"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Hurikán Honza překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p23",
      "title": "Velký spor Tribunálu: Ing. Geometr Škrobu vs. Prof. Antonín Chlebíček",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "13:00",
      "end": "14:00",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u36",
      "performerIds": [
        "u36",
        "u66"
      ],
      "description": "Vědecká debata dvou předních kapacit o ústavní definici sendviče a ontologii párku v rohlíku."
    },
    {
      "id": "p24",
      "title": "Workshop: Domácí hot dog podle Řezník ze Staré Školy",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "13:00",
      "end": "14:00",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u51",
      "performerIds": [
        "u51"
      ],
      "description": "Praktický workshop tvorby vlastního hot dogu, míchání domácí hořčice a správného opékání rohlíku."
    },
    {
      "id": "p25",
      "title": "Koncert v kostýmech: Cibulové Slzy",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "14:30",
      "end": "15:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u7",
      "performerIds": [
        "u7"
      ],
      "description": "Živé vystoupení kapely Cibulové Slzy v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p26",
      "title": "Duel jedlíků: Valibuk z Vršovic v akci (10 minut na maximum)",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "14:30",
      "end": "15:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u22",
      "performerIds": [
        "u22"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Valibuk z Vršovic překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p27",
      "title": "Soudní pře století: Puristka Pavlína vs. Magistr Kečupovský",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "14:30",
      "end": "15:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u37",
      "performerIds": [
        "u37",
        "u67"
      ],
      "description": "Vášnivý střet puristů a Kečupové ligy. Patří kečup na špičkový párek, nebo je to gastronomický zločin?"
    },
    {
      "id": "p28",
      "title": "Řízená ochutnávka: Speciály šéfkuchaře (Brioškový Pekař Pierre)",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "14:30",
      "end": "15:30",
      "type": "ochutnávka",
      "placeId": "m4",
      "performerId": "u52",
      "performerIds": [
        "u52"
      ],
      "description": "Komentovaná degustace 4 netradičních úprav párků včetně rostlinných a bezlepkových variant."
    },
    {
      "id": "p29",
      "title": "Koncert v kostýmech: Punková Brioška",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "16:30",
      "end": "17:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u8",
      "performerIds": [
        "u8"
      ],
      "description": "Živé vystoupení kapely Punková Brioška v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p30",
      "title": "Duel jedlíků: Železný Žaludek v akci (10 minut na maximum)",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "16:30",
      "end": "17:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u23",
      "performerIds": [
        "u23"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Železný Žaludek překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p31",
      "title": "Tribunál: Je hot dog sendvič? Řeční Rétor Rohlík",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "16:30",
      "end": "17:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u38",
      "performerIds": [
        "u38"
      ],
      "description": "Interaktivní debata s hlasováním publika. Rétor Rohlík předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p32",
      "title": "Workshop: Domácí hot dog podle Chilli Šaman Carlos",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "16:30",
      "end": "17:30",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u53",
      "performerIds": [
        "u53"
      ],
      "description": "Praktický workshop tvorby vlastního hot dogu, míchání domácí hořčice a správného opékání rohlíku."
    },
    {
      "id": "p33",
      "title": "Koncert v kostýmech: Grilovací Rošt",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "18:30",
      "end": "19:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u9",
      "performerIds": [
        "u9"
      ],
      "description": "Živé vystoupení kapely Grilovací Rošt v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p34",
      "title": "Duel jedlíků: Párková Kometa v akci (10 minut na maximum)",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "18:30",
      "end": "19:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u24",
      "performerIds": [
        "u24"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Párková Kometa překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p35",
      "title": "Tribunál: Je hot dog sendvič? Řeční Strukturální Rebel",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "18:30",
      "end": "19:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u39",
      "performerIds": [
        "u39"
      ],
      "description": "Interaktivní debata s hlasováním publika. Strukturální Rebel předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p36",
      "title": "Kulinářský Masterclass: Lanýžová Lucie & Bratwurst Baron Otto",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "18:30",
      "end": "19:30",
      "type": "ochutnávka",
      "placeId": "m4",
      "performerId": "u54",
      "performerIds": [
        "u54",
        "u68"
      ],
      "description": "Společný česko-bavorský workshop výroby tradičních uzenin a správného uzení na bukovém dřevě."
    },
    {
      "id": "p37",
      "title": "Koncert v kostýmech: Paprikový Syndicate",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "20:30",
      "end": "21:45",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u10",
      "performerIds": [
        "u10"
      ],
      "description": "Živé vystoupení kapely Paprikový Syndicate v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p38",
      "title": "Duel jedlíků: Maxi-Čelist Marek v akci (10 minut na maximum)",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "20:30",
      "end": "21:45",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u25",
      "performerIds": [
        "u25"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Maxi-Čelist Marek překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p39",
      "title": "Tribunál: Je hot dog sendvič? Řeční Děkan Sendvičové Fakulty",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "20:30",
      "end": "21:45",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u40",
      "performerIds": [
        "u40"
      ],
      "description": "Interaktivní debata s hlasováním publika. Děkan Sendvičové Fakulty předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p40",
      "title": "Fusion Battle: Severský Hotdogář Sven vs. Tony Marinara vs. Kimchi Ninja Lee",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "20:30",
      "end": "21:45",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u55",
      "performerIds": [
        "u55",
        "u69",
        "u70"
      ],
      "description": "Třístranný kuchařský souboj New York vs. Soul vs. Praha v přímém přenosu s komentovanou degustací pro publikum."
    },
    {
      "id": "p41",
      "title": "Koncert v kostýmech: Křenová Vlna",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "13:00",
      "end": "14:00",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u11",
      "performerIds": [
        "u11"
      ],
      "description": "Živé vystoupení kapely Křenová Vlna v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p42",
      "title": "Duel jedlíků: Kráčející Trávicí Trakt v akci (10 minut na maximum)",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "13:00",
      "end": "14:00",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u26",
      "performerIds": [
        "u26"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Kráčející Trávicí Trakt překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p43",
      "title": "Tribunál: Je hot dog sendvič? Řeční Analytička Alžběta",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "13:00",
      "end": "14:00",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u41",
      "performerIds": [
        "u41"
      ],
      "description": "Interaktivní debata s hlasováním publika. Analytička Alžběta předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p44",
      "title": "Workshop: Domácí hot dog podle Uzenářský Dědeček",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "13:00",
      "end": "14:00",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u56",
      "performerIds": [
        "u56"
      ],
      "description": "Praktický workshop tvorby vlastního hot dogu, míchání domácí hořčice a správného opékání rohlíku."
    },
    {
      "id": "p45",
      "title": "Koncert v kostýmech: Kariwurst Express",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "14:30",
      "end": "15:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u12",
      "performerIds": [
        "u12"
      ],
      "description": "Živé vystoupení kapely Kariwurst Express v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p46",
      "title": "Duel jedlíků: Laminární Lukáš v akci (10 minut na maximum)",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "14:30",
      "end": "15:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u27",
      "performerIds": [
        "u27"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Laminární Lukáš překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p47",
      "title": "Tribunál: Je hot dog sendvič? Řeční Skeptik ze Stánku",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "14:30",
      "end": "15:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u42",
      "performerIds": [
        "u42"
      ],
      "description": "Interaktivní debata s hlasováním publika. Skeptik ze Stánku předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p48",
      "title": "Řízená ochutnávka: Speciály šéfkuchaře (Molekulární Hořčičář)",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "14:30",
      "end": "15:30",
      "type": "ochutnávka",
      "placeId": "m4",
      "performerId": "u57",
      "performerIds": [
        "u57"
      ],
      "description": "Komentovaná degustace 4 netradičních úprav párků včetně rostlinných a bezlepkových variant."
    },
    {
      "id": "p49",
      "title": "Koncert v kostýmech: Uzené Duše",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "16:30",
      "end": "17:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u13",
      "performerIds": [
        "u13"
      ],
      "description": "Živé vystoupení kapely Uzené Duše v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p50",
      "title": "Duel jedlíků: Chilli Terminátor v akci (10 minut na maximum)",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "16:30",
      "end": "17:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u28",
      "performerIds": [
        "u28"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Chilli Terminátor překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p51",
      "title": "Tribunál: Je hot dog sendvič? Řeční Taxonom Tomáš",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "16:30",
      "end": "17:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u43",
      "performerIds": [
        "u43"
      ],
      "description": "Interaktivní debata s hlasováním publika. Taxonom Tomáš předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p52",
      "title": "Workshop: Domácí hot dog podle Král Křupavé Cibulky",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "16:30",
      "end": "17:30",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u58",
      "performerIds": [
        "u58"
      ],
      "description": "Praktický workshop tvorby vlastního hot dogu, míchání domácí hořčice a správného opékání rohlíku."
    },
    {
      "id": "p53",
      "title": "Koncert v kostýmech: Relish & Roll",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "18:30",
      "end": "19:30",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u14",
      "performerIds": [
        "u14"
      ],
      "description": "Živé vystoupení kapely Relish & Roll v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p54",
      "title": "Duel jedlíků: Rohlíkový Přízrak v akci (10 minut na maximum)",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "18:30",
      "end": "19:30",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u29",
      "performerIds": [
        "u29"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Rohlíkový Přízrak překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p55",
      "title": "Tribunál: Je hot dog sendvič? Řeční Doktorka Definice",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "18:30",
      "end": "19:30",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u44",
      "performerIds": [
        "u44"
      ],
      "description": "Interaktivní debata s hlasováním publika. Doktorka Definice předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p56",
      "title": "Řízená ochutnávka: Speciály šéfkuchaře (Sladký Pekař Radek)",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "18:30",
      "end": "19:30",
      "type": "ochutnávka",
      "placeId": "m4",
      "performerId": "u59",
      "performerIds": [
        "u59"
      ],
      "description": "Komentovaná degustace 4 netradičních úprav párků včetně rostlinných a bezlepkových variant."
    },
    {
      "id": "p57",
      "title": "Koncert v kostýmech: Tofu Párci",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "20:30",
      "end": "21:45",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u15",
      "performerIds": [
        "u15"
      ],
      "description": "Živé vystoupení kapely Tofu Párci v plné párkové zbroji na hlavní Párkové scéně. Chybět nebude křest nového alba hořčicí."
    },
    {
      "id": "p58",
      "title": "Duel jedlíků: Briošková Královna v akci (10 minut na maximum)",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "20:30",
      "end": "21:45",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u30",
      "performerIds": [
        "u30"
      ],
      "description": "Profesionální soutěž v pojídání klasických hot dogů na čas. Dokáže Briošková Královna překonat hranici 45 hot dogů za 10 minut pod dohledem rozhodčích?"
    },
    {
      "id": "p59",
      "title": "Tribunál: Je hot dog sendvič? Řeční Ombudsman Uzenin",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "20:30",
      "end": "21:45",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u45",
      "performerIds": [
        "u45"
      ],
      "description": "Interaktivní debata s hlasováním publika. Ombudsman Uzenin předkládá argumenty o geometrii pečiva a historii pojídání uzenin."
    },
    {
      "id": "p60",
      "title": "Workshop: Domácí hot dog podle Specialistka na Tofu Klára",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "20:30",
      "end": "21:45",
      "type": "workshop",
      "placeId": "m4",
      "performerId": "u60",
      "performerIds": [
        "u60"
      ],
      "description": "Praktický workshop tvorby vlastního hot dogu, míchání domácí hořčice a správného opékání rohlíku."
    },
    {
      "id": "p61",
      "title": "Párková Noční Afterparty: DJ Rohlík & MC Párek",
      "day": "Pátek 20. 8.",
      "date": "2027-08-20",
      "start": "22:00",
      "end": "23:15",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u61",
      "performerIds": [
        "u61"
      ],
      "description": "Noční electro-swingová tancovačka na hlavní Párkové scéně. Párkové beaty, hořčičná děla a taneční soutěže až do půlnoci."
    },
    {
      "id": "p62",
      "title": "Slavnostní ranní matiné: Hořčičný Kvartet",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "12:00",
      "end": "12:45",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u62",
      "performerIds": [
        "u62"
      ],
      "description": "Akustický koncert smyčcového tělesa v kostýmech hořčic k zahájení sobotního festivalového dne."
    },
    {
      "id": "p63",
      "title": "Noční aréna výzev: Hladový Hroznýš & Blesková Žaneta",
      "day": "Sobota 21. 8.",
      "date": "2027-08-21",
      "start": "22:00",
      "end": "23:15",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u65",
      "performerIds": [
        "u65",
        "u63"
      ],
      "description": "Noční exhibice záhadného Hroznýše a Bleskové Žanety proti nejodvážnějším jedlíkům z řad návštěvníků festivalu."
    },
    {
      "id": "p64",
      "title": "Nedělní disputace: Hranice rohlíku pod lupou (Chlebíček & Kečupovský)",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "12:00",
      "end": "12:45",
      "type": "debata",
      "placeId": "m3",
      "performerId": "u66",
      "performerIds": [
        "u66",
        "u67"
      ],
      "description": "Ranní debata s kávou a brioškou o tom, zda má pečivo duši a jaké jsou limity hořčičné tolerance."
    },
    {
      "id": "p65",
      "title": "Superfinále o Zlatý Párek 2027: All-Star Duel jedlíků",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "22:00",
      "end": "23:00",
      "type": "soutěž",
      "placeId": "m2",
      "performerId": "u16",
      "performerIds": [
        "u16",
        "u17",
        "u64",
        "u65"
      ],
      "description": "Vrchol festivalových soutěží! Čtyři nejlepší jedlíci víkendu bojují o hlavní trofej festivalu a putovní Zlatý Párek."
    },
    {
      "id": "p66",
      "title": "Velkolepé finále & Jam Session: Hořčiční Kejklíři & DJ Rohlík & Hosté",
      "day": "Neděle 22. 8.",
      "date": "2027-08-22",
      "start": "22:00",
      "end": "23:15",
      "type": "koncert",
      "placeId": "m1",
      "performerId": "u1",
      "performerIds": [
        "u1",
        "u61",
        "u62"
      ],
      "description": "Závěrečný společný megakoncert se všemi kapelami na pódiu, velkým kečupovým ohňostrojem a vyhlášením vítězů festivalu."
    }
  ],
  "stalls": [
    {
      "id": "s1",
      "name": "Zelený Plamen (Vegan & Gluten-Free Chilli Dogs)",
      "placeId": "m4",
      "hotdogType": "Rostlinný speciál",
      "spiciness": "Pálivé",
      "spicinessLevel": "3/3 (Habanero & Jalapeño)",
      "price": 145,
      "vegan": true,
      "vegetarian": true,
      "glutenFree": true,
      "allergens": [
        "6 (Sója)",
        "10 (Hořčice)",
        "11 (Sezam)"
      ],
      "menu": [
        {
          "item": "Ohnivý Habanero Bezlepkáč (100% vegan párek z hrachu, certifikovaná bezlepková brioška, salsa)",
          "price": "145 Kč"
        },
        {
          "item": "Uzený Chipotle Dog (vegan klobáska, kukuřičný bezlepkový rohlík, nakládané jalapeño)",
          "price": "135 Kč"
        }
      ],
      "description": "Specializovaný stánek pro náročné strávníky: kompletně rostlinná (vegan) a 100% bezlepková kuchyně s odděleným grilem, zaměřená na milovníky pálivých chilli omáček."
    },
    {
      "id": "s2",
      "name": "Staropražský Vídeňák z Udírny",
      "placeId": "m4",
      "hotdogType": "Klasický",
      "spiciness": "Nepálivé",
      "spicinessLevel": "0/3 (Nepálivé)",
      "price": 95,
      "vegan": false,
      "vegetarian": false,
      "glutenFree": false,
      "allergens": [
        "1 (Lepek - pšenice)",
        "10 (Hořčice)"
      ],
      "menu": [
        {
          "item": "Tradiční vídeňský párek v křupavém rohlíku (plnotučná hořčice nebo kečup)",
          "price": "95 Kč"
        },
        {
          "item": "Dvojitý debrecínský párek s křenem",
          "price": "110 Kč"
        }
      ],
      "description": "Poctivá česká a rakouská klasika. Párky s 92 % masa ve skopovém střívku, které při nakousnutí hlasitě křupnou."
    },
    {
      "id": "s3",
      "name": "Kimchi & Lanýž Fusion Lab",
      "placeId": "m1",
      "hotdogType": "Gourmet & Fusion",
      "spiciness": "Jemně pikantní",
      "spicinessLevel": "1/3 (Fermentované kimchi)",
      "price": 185,
      "vegan": false,
      "vegetarian": true,
      "glutenFree": false,
      "allergens": [
        "1 (Lepek)",
        "3 (Vejce)",
        "6 (Sója)",
        "7 (Mléko)",
        "11 (Sezam)"
      ],
      "menu": [
        {
          "item": "Seoul Glizzy (hovězí nebo vegetariánský párek, domácí kimchi, koriandr, sezamová mayo)",
          "price": "185 Kč"
        },
        {
          "item": "Lanýžový Aristokrat (máslová brioška, sýr Gruyère, lanýžová majonéza)",
          "price": "195 Kč"
        }
      ],
      "description": "Gourmet stánek hned u Párkové scény spojující francouzské máslové briošky s asijskou fermentací. Všechny položky lze připravit i ve vegetariánské verzi."
    },
    {
      "id": "s4",
      "name": "Bezlepkové Nebe u Arény",
      "placeId": "m2",
      "hotdogType": "Klasický",
      "spiciness": "Nepálivé",
      "spicinessLevel": "0/3 (Nepálivé)",
      "price": 130,
      "vegan": false,
      "vegetarian": true,
      "glutenFree": true,
      "allergens": [
        "3 (Vejce)",
        "7 (Mléko)",
        "10 (Hořčice)"
      ],
      "menu": [
        {
          "item": "Bezlepkový Klasik (krůtí párek bez lepku, domácí rýžovo-pohanková bulka)",
          "price": "130 Kč"
        },
        {
          "item": "Sýrový Veggie Bezlepkáč (grilovaný halloumi váleček v bezlepkovém rohlíku)",
          "price": "140 Kč"
        }
      ],
      "description": "Certifikovaný bezlepkový stánek u Soutěžní arény. Vhodné pro celiaky - v celém stánku se nenachází žádné pšeničné pečivo."
    },
    {
      "id": "s5",
      "name": "Pekelná Hořčice (Extreme Chili Station)",
      "placeId": "m2",
      "hotdogType": "Gourmet & Fusion",
      "spiciness": "Pálivé",
      "spicinessLevel": "3/3 (Carolina Reaper & Trinidad Moruga)",
      "price": 160,
      "vegan": true,
      "vegetarian": true,
      "glutenFree": false,
      "allergens": [
        "1 (Lepek)",
        "6 (Sója)",
        "10 (Hořčice)"
      ],
      "menu": [
        {
          "item": "Reaperova Pomsta (uzený seitanový párek, pšeničná bagetka, hořčice s Carolina Reaper)",
          "price": "160 Kč"
        }
      ],
      "description": "Stánek pro milovníky extrémního pálivého jídla. Nabízí veganské seitanové klobásy s nejpálivějšími papričkami světa."
    },
    {
      "id": "s6",
      "name": "Sladký Rohlík (Dezerty v kostýmu hot dogu)",
      "placeId": "m3",
      "hotdogType": "Sladký dezertní",
      "spiciness": "Nepálivé",
      "spicinessLevel": "0/3 (Sladké)",
      "price": 105,
      "vegan": true,
      "vegetarian": true,
      "glutenFree": true,
      "allergens": [
        "6 (Sója)"
      ],
      "menu": [
        {
          "item": "Banán v bezlepkovém piškotovém rohlíku (malinový „kečup“ a mangová „hořčice“)",
          "price": "105 Kč"
        }
      ],
      "description": "Vtipná tečka po debatě u Sendvičového tribunálu. Vypadá jako párek s hořčicí a kečupem, ale je to 100% ovocný, veganský a bezlepkový dezert."
    }
  ]
};
