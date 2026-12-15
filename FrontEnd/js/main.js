/* ==========================================================================
   GLIZZY FEST 2027 – interaktivní funkce webu
   Autor: David Bhuiyan

   Jeden soubor pro všechny stránky. Každá funkce se spustí jen na stránce,
   kde najde „svůj“ formulář nebo sekci, takže stačí jeden řádek v <head>:
   <script src="js/main.js" defer></script>

   HTML se NEMĚNÍ: skript čte údaje přímo z textu karet (den, čas, typ,
   místo…) a z Data/data.json (vyhledávání, „Právě probíhá“ na úvodu).

   Funkce ze specifikace (progress-02.md):
   F1  Filtr programu podle dne, místa a typu          → program.html
   F2  Vyhledávání účinkujících, programu, stánků…     → hledani.html
   F3  Můj program (uložení v prohlížeči, bez účtu)    → všechny stránky
   F4  Filtr stánků (typ, pálivost, cena, dieta)       → stanky.html
   F5  Upozornění na časové překrývání                 → muj-program.html
   F6  Dnes / Právě probíhá                            → index.html, program.html
   +   Filtr účinkujících                              → ucinkujici.html
   +   Vyhodnocení kvízu „Je hot dog sendvič?“         → kviz.html
   +   Detailní stránky podle ?id= (akce, účinkující, místa, stánky)
   +   Obrázky do zástupných <figure> a barvy podle typu akce a diety
   ========================================================================== */

(function () {
    "use strict";

    /* ----------------------------------------------------------------------
       0. KONFIGURACE
       ---------------------------------------------------------------------- */
    var DATA_URL = "../Data/data.json";
    // Záložní kopie dat pro web otevřený přímo ze souboru (dvojklikem).
    // Prohlížeč u adres file:/// zakáže načíst JSON, ale <script> povolí.
    // Po každé změně Data/data.json je potřeba kopii obnovit – viz js/data.js.
    var DATA_SCRIPT_URL = "js/data.js";
    var STORAGE_KEY = "glizzyfest-muj-program";

    // Dny festivalu → datum (pro řazení a výpočet „teď“)
    var DAYS = {
        "pátek": { label: "Pátek 20. 8.", date: "2027-08-20" },
        "sobota": { label: "Sobota 21. 8.", date: "2027-08-21" },
        "neděle": { label: "Neděle 22. 8.", date: "2027-08-22" }
    };

    var TYPES = ["koncert", "soutěž", "debata", "workshop", "ochutnávka"];

    // Mimo festival web „předstírá“ tento čas, aby šlo funkci F6 ukázat.
    // Jiný čas lze vyzkoušet přes adresu, např. index.html?cas=2027-08-20T13:30
    var SIMULATED_NOW = "2027-08-21T14:45";


    /* ----------------------------------------------------------------------
       0b. VÝŠKA ZÁHLAVÍ PRO SKOKY NA KOTVY
       Záhlaví se lepí k hornímu okraji a má různou výšku (mobil 3 řádky,
       desktop 2). Skutečnou výšku uložíme do CSS proměnné --header-h,
       podle které style.css nastaví scroll-padding-top.
       ---------------------------------------------------------------------- */
    function initHeaderOffset() {
        var header = document.querySelector("body > header");
        if (!header) {
            return;
        }
        function update() {
            document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
        }
        update();
        window.addEventListener("resize", update);
        if (window.ResizeObserver) {
            new ResizeObserver(update).observe(header);
        }
        // Když se stránka otevře rovnou s kotvou (např. odkaz z jiné stránky),
        // po nastavení výšky na sekci doskočíme znovu.
        if (location.hash.length > 1) {
            var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
            if (target) {
                requestAnimationFrame(function () {
                    target.scrollIntoView({ block: "start" });
                });
            }
        }
    }


    /* ----------------------------------------------------------------------
       1. POMOCNÉ FUNKCE
       ---------------------------------------------------------------------- */

    // Text bez diakritiky a malými písmeny → „Hořčiční“ najde i „horcicni“
    function norm(text) {
        return String(text || "")
            .normalize("NFD")
            .replace(/[̀-ͯ]/g, "")
            .toLowerCase()
            .replace(/\s+/g, " ")
            .trim();
    }

    // "14:30" → 870 (minuty od půlnoci)
    function toMinutes(hhmm) {
        var parts = String(hhmm).split(":");
        return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    }

    // 870 → "14:30"
    function fromMinutes(min) {
        var h = Math.floor(min / 60);
        var m = min % 60;
        return h + ":" + (m < 10 ? "0" : "") + m;
    }

    // Najde v textu den festivalu („Sobota 21. 8.“) → { label, date }
    function parseDay(text) {
        var match = String(text).match(/(pátek|sobota|neděle)/i);
        return match ? DAYS[match[1].toLowerCase()] : null;
    }

    // Najde v textu časový rozsah „13:00–14:00“ nebo „13:00 – 14:00“
    function parseTimeRange(text) {
        var match = String(text).match(/(\d{1,2}:\d{2})\s*[–—-]\s*(\d{1,2}:\d{2})/);
        return match ? { start: match[1], end: match[2] } : null;
    }

    // Najde v textu typ akce
    function parseType(text) {
        var lower = String(text).toLowerCase();
        for (var i = 0; i < TYPES.length; i++) {
            if (lower.indexOf(TYPES[i]) !== -1) {
                return TYPES[i];
            }
        }
        return "";
    }

    // "Párková scéna (Zóna Sever)" → "Párková scéna"
    function stripParens(text) {
        return String(text || "").replace(/\s*\(.*$/, "").trim();
    }

    // Krátký zápis pro vytvoření elementu: el("p", { href: "…" }, ["text", jinýElement])
    // Text se vkládá přes textContent → žádné riziko vložení cizího HTML.
    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function (key) {
            if (attrs[key] !== null && attrs[key] !== undefined) {
                node.setAttribute(key, attrs[key]);
            }
        });
        (children || []).forEach(function (child) {
            if (child === null || child === undefined) {
                return;
            }
            node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
        });
        return node;
    }

    // Aktuální čas v areálu. Během festivalu skutečný, jinak simulovaný.
    function getFestivalNow() {
        var override = new URLSearchParams(location.search).get("cas");
        var real = new Date();
        var pad = function (n) { return (n < 10 ? "0" : "") + n; };
        var realIso = real.getFullYear() + "-" + pad(real.getMonth() + 1) + "-" + pad(real.getDate());
        var duringFestival = realIso >= "2027-08-20" && realIso <= "2027-08-22";

        var source = override || (duringFestival ? null : SIMULATED_NOW);
        if (!source) {
            return {
                date: realIso,
                minutes: real.getHours() * 60 + real.getMinutes(),
                simulated: false
            };
        }
        var parts = source.split("T");
        return { date: parts[0], minutes: toMinutes(parts[1] || "12:00"), simulated: true };
    }

    function dayLabelForDate(date) {
        var keys = Object.keys(DAYS);
        for (var i = 0; i < keys.length; i++) {
            if (DAYS[keys[i]].date === date) {
                return DAYS[keys[i]].label;
            }
        }
        return date;
    }

    function describeNow(now) {
        return dayLabelForDate(now.date) + " (" + fromMinutes(now.minutes) + ")" +
            (now.simulated ? " – simulovaný čas" : "");
    }

    // Načtení data.json (jen jednou, výsledek se pamatuje)
    var dataPromise = null;
    // Načte js/data.js přes <script> (funguje i ze souboru) → window.GLIZZY_DATA
    function loadDataScript() {
        return new Promise(function (resolve, reject) {
            if (window.GLIZZY_DATA) {
                resolve(window.GLIZZY_DATA);
                return;
            }
            var script = document.createElement("script");
            script.src = DATA_SCRIPT_URL;
            script.onload = function () {
                if (window.GLIZZY_DATA) {
                    resolve(window.GLIZZY_DATA);
                } else {
                    reject(new Error("js/data.js neobsahuje data"));
                }
            };
            script.onerror = function () {
                reject(new Error("js/data.js nenalezen"));
            };
            document.head.appendChild(script);
        });
    }

    // Na serveru (GitHub Pages, Live Server) čte originál Data/data.json,
    // ze souboru (file:///) rovnou záložní kopii js/data.js.
    function loadData() {
        if (!dataPromise) {
            if (location.protocol === "file:") {
                dataPromise = loadDataScript();
            } else {
                dataPromise = fetch(DATA_URL).then(function (response) {
                    if (!response.ok) {
                        throw new Error("HTTP " + response.status);
                    }
                    return response.json();
                }).catch(loadDataScript);
            }
        }
        return dataPromise;
    }

    // Pomocné vyhledávání v datech podle id
    function indexById(list) {
        var map = {};
        (list || []).forEach(function (item) { map[item.id] = item; });
        return map;
    }


    /* ----------------------------------------------------------------------
       2. MŮJ PROGRAM – ÚLOŽIŠTĚ (F3)
       Ukládá se do localStorage prohlížeče, takže není potřeba účet.
       ---------------------------------------------------------------------- */
    var MyProgram = {
        load: function () {
            try {
                var raw = localStorage.getItem(STORAGE_KEY);
                var list = raw ? JSON.parse(raw) : [];
                return Array.isArray(list) ? list : [];
            } catch (e) {
                return []; // např. soukromý režim nebo poškozená data
            }
        },
        save: function (list) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
            } catch (e) {
                /* úložiště není dostupné – web funguje dál, jen si nic nepamatuje */
            }
        },
        has: function (key) {
            return this.load().some(function (item) { return item.key === key; });
        },
        add: function (item) {
            var list = this.load();
            if (!list.some(function (i) { return i.key === item.key; })) {
                list.push(item);
                this.save(list);
            }
        },
        remove: function (key) {
            this.save(this.load().filter(function (item) { return item.key !== key; }));
        }
    };

    // Jednoznačný klíč akce: den + začátek + místo (na jednom místě nemohou
    // začínat dvě akce naráz). Název se nepoužívá, protože se v HTML a v
    // data.json u některých akcí liší.
    function makeKey(item) {
        return norm(item.date + "|" + item.start + "|" + (item.place || item.title));
    }

    // Seřazení podle dne a času začátku
    function sortByTime(list) {
        return list.slice().sort(function (a, b) {
            if (a.date !== b.date) {
                return a.date < b.date ? -1 : 1;
            }
            return toMinutes(a.start) - toMinutes(b.start);
        });
    }

    /* Přečte údaje o akci z karty (article) na jakékoli stránce.
       Funguje pro: program, úvod, detail akce, detail místa, detail účinkujícího. */
    function readEventFromCard(card) {
        var header = card.querySelector("header") || card;
        var headerText = header.textContent;
        var allText = card.textContent;
        var heading = card.querySelector("h1, h2, h3, h4");
        var title = heading ? heading.textContent.replace(/\s+/g, " ").trim() : "";

        // Den: z karty, jinak (úvodní stránka) z „Simulovaný čas v areálu: Sobota…“
        var day = parseDay(headerText) || parseDay(allText);
        if (!day) {
            var nowInfo = document.querySelector("#now-playing-heading ~ p");
            day = parseDay(nowInfo ? nowInfo.textContent : "") || DAYS["sobota"];
        }

        var time = parseTimeRange(headerText) || parseTimeRange(allText) || { start: "00:00", end: "00:00" };

        // Místo: odkaz na detail místa, jinak název stránky místa (misto-detail.html)
        var placeLink = card.querySelector('a[href^="misto-detail.html"], a[href^="mista.html"]');
        var place = placeLink ? stripParens(placeLink.textContent) : "";
        if (!place && document.getElementById("place-detail-title")) {
            place = document.getElementById("place-detail-title").textContent.trim();
        }
        if (!place) {
            // úvodní stránka: „… | Párková scéna · koncert“
            var placeMatch = headerText.match(/\|\s*([^·|]+?)\s*·/);
            place = placeMatch ? placeMatch[1].trim() : "";
        }

        // Účinkující: odkaz na detail účinkujícího, jinak název stránky účinkujícího
        var performerLink = card.querySelector('a[href^="ucinkujici"]');
        var performer = performerLink ? performerLink.textContent.trim() : "";
        if (!performer && document.getElementById("performer-title")) {
            performer = document.getElementById("performer-title").textContent.trim();
        }

        // Odkaz na detail akce (program-detail.html?id=p12), pokud id známe
        var url = "program-detail.html";
        var headingHref = heading && heading.querySelector("a") ? heading.querySelector("a").getAttribute("href") : "";
        if (card.id && /^p\d+$/.test(card.id)) {
            url = "program-detail.html?id=" + card.id;
        } else if (card.dataset.programId) {
            url = "program-detail.html?id=" + card.dataset.programId;
        } else if (/program-detail\.html\?id=/.test(headingHref)) {
            url = headingHref;
        } else if (/program-detail\.html\?id=/.test(location.href) && card.matches("main > article")) {
            url = "program-detail.html" + location.search;
        }

        var item = {
            title: title,
            day: day.label,
            date: day.date,
            start: time.start,
            end: time.end,
            type: parseType(headerText) || parseType(allText),
            place: place,
            performer: performer,
            url: url
        };
        item.key = makeKey(item);
        return item;
    }

    // Je odkaz tlačítkem „+ Přidat do Mého programu“?
    function isAddLink(link) {
        return /^\s*\+?\s*přidat/i.test(link.dataset.label || link.textContent) &&
            link.getAttribute("href") === "muj-program.html";
    }

    // Aktualizuje počet v záhlaví: „Můj program (3)“
    function updateHeaderCount() {
        var count = MyProgram.load().length;
        document.querySelectorAll('body > header a[href="muj-program.html"]').forEach(function (link) {
            link.textContent = "Můj program (" + count + ")";
            link.setAttribute("aria-label", "Můj program, uloženo akcí: " + count);
        });
    }

    // Přepne vzhled a text tlačítka podle toho, zda je akce uložená
    function updateAddButton(link) {
        var card = link.closest("article");
        if (!card) {
            return;
        }
        if (!link.dataset.label) {
            link.dataset.label = link.textContent.trim(); // původní text si zapamatujeme
        }
        var saved = MyProgram.has(readEventFromCard(card).key);
        link.textContent = saved ? "✓ V Mém programu" : link.dataset.label;
        link.setAttribute("role", "button");
        link.setAttribute("aria-pressed", saved ? "true" : "false");
        link.title = saved ? "Kliknutím odeberete z Mého programu" : "";
    }

    function updateAllAddButtons() {
        document.querySelectorAll('main a[href="muj-program.html"]').forEach(function (link) {
            if (isAddLink(link)) {
                updateAddButton(link);
            }
        });
    }

    // Jedno „poslouchání“ kliknutí pro celou stránku (funguje i pro karty
    // vytvořené později JavaScriptem, např. na úvodní stránce)
    function initMyProgramButtons() {
        document.addEventListener("click", function (event) {
            var link = event.target.closest('main a[href="muj-program.html"]');
            if (!link || !isAddLink(link)) {
                return;
            }
            var card = link.closest("article");
            if (!card) {
                return;
            }
            event.preventDefault(); // nezobrazovat stránku Můj program, jen uložit

            var item = readEventFromCard(card);
            if (MyProgram.has(item.key)) {
                MyProgram.remove(item.key);
                announce("Akce „" + item.title + "“ byla odebrána z Mého programu.");
            } else {
                MyProgram.add(item);
                announce("Akce „" + item.title + "“ byla přidána do Mého programu.");
            }
            updateAllAddButtons();
            updateHeaderCount();
        });

        // role="button" musí fungovat i mezerníkem (odkaz reaguje jen na Enter)
        document.addEventListener("keydown", function (event) {
            if (event.key !== " " && event.key !== "Spacebar") {
                return;
            }
            var link = event.target.closest && event.target.closest('main a[href="muj-program.html"]');
            if (link && isAddLink(link)) {
                event.preventDefault(); // nescrollovat stránku
                link.click();
            }
        });

        // změna v jiné záložce prohlížeče → aktualizovat i tuto
        window.addEventListener("storage", function (event) {
            if (event.key === STORAGE_KEY) {
                updateAllAddButtons();
                updateHeaderCount();
            }
        });

        updateAllAddButtons();
        updateHeaderCount();
    }

    // Krátké hlášení pro čtečky obrazovky a „toast“ pro ostatní
    var liveRegion = null;
    var toastTimer = null;
    function announce(message) {
        if (!liveRegion) {
            liveRegion = el("p", { role: "status", "aria-live": "polite", "data-toast": "" });
            document.body.appendChild(liveRegion);
        }
        liveRegion.textContent = message;
        liveRegion.setAttribute("data-visible", "true");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            liveRegion.setAttribute("data-visible", "false");
        }, 2600);
    }


    /* ----------------------------------------------------------------------
       3. STRÁNKA MŮJ PROGRAM + UPOZORNĚNÍ NA PŘEKRÝVÁNÍ (F3 + F5)
       ---------------------------------------------------------------------- */

    // Najde dvojice akcí, které se ve stejný den časově překrývají
    function findConflicts(list) {
        var conflicts = [];
        for (var i = 0; i < list.length; i++) {
            for (var j = i + 1; j < list.length; j++) {
                var a = list[i];
                var b = list[j];
                var overlap = a.date === b.date &&
                    toMinutes(a.start) < toMinutes(b.end) &&
                    toMinutes(b.start) < toMinutes(a.end);
                if (overlap) {
                    conflicts.push([a, b]);
                }
            }
        }
        return conflicts;
    }

    function initMyProgramPage() {
        var listSection = document.querySelector('section[aria-labelledby="saved-events-heading"]');
        if (!listSection) {
            return;
        }
        var alertBox = document.querySelector('section[aria-labelledby="conflict-alert-heading"]');
        var listHeading = document.getElementById("saved-events-heading");

        function render() {
            var items = sortByTime(MyProgram.load());
            var conflicts = findConflicts(items);
            var conflictKeys = {};
            conflicts.forEach(function (pair) {
                conflictKeys[pair[0].key] = true;
                conflictKeys[pair[1].key] = true;
            });

            // Smazat ukázkové karty z wireframu a vše kromě nadpisu
            Array.prototype.slice.call(listSection.children).forEach(function (child) {
                if (child !== listHeading) {
                    child.remove();
                }
            });
            listHeading.textContent = "Uložené festivalové akce (" + items.length + ")";

            if (items.length === 0) {
                listSection.appendChild(el("p", { "data-empty": "" }, [
                    "Zatím nemáte uloženou žádnou akci. V ",
                    el("a", { href: "program.html" }, ["programu festivalu"]),
                    " klikněte u vybraných akcí na „+ Přidat do Mého programu“."
                ]));
            }

            items.forEach(function (item) {
                var isConflict = !!conflictKeys[item.key];
                var metaChildren = [];
                if (isConflict) {
                    metaChildren.push(el("strong", {}, ["[KOLIZE]"]), " ");
                }
                metaChildren.push(
                    item.day + " 2027 | ",
                    el("time", { datetime: item.start }, [item.start + "–" + item.end]),
                    item.type ? " · " + item.type : ""
                );

                var info = [];
                if (item.place) {
                    info.push("Místo: ", el("a", { href: "misto-detail.html" }, [item.place]));
                }
                if (item.performer) {
                    info.push(info.length ? " | Účinkující: " : "Účinkující: ",
                        el("a", { href: "ucinkujici-detail.html" }, [item.performer]));
                }

                var removeLink = el("a", { href: "muj-program.html", role: "button" }, ["Odebrat z programu"]);
                removeLink.addEventListener("click", function (event) {
                    event.preventDefault();
                    MyProgram.remove(item.key);
                    announce("Akce „" + item.title + "“ byla odebrána.");
                    render();
                    updateHeaderCount();
                });

                // starší uložené položky mohou mít jiný odkaz → odkaz doplní linkDetails()
                var detailUrl = /\?id=/.test(item.url || "") ? item.url : "program-detail.html";
                listSection.appendChild(el("article", { "data-type": item.type || null }, [
                    el("header", {}, [
                        el("p", {}, metaChildren),
                        el("h3", {}, [el("a", { href: detailUrl }, [item.title])])
                    ]),
                    info.length ? el("p", {}, info) : null,
                    el("p", {}, [
                        el("a", { href: detailUrl }, ["Detail akce"]),
                        " | ",
                        removeLink
                    ])
                ]));
            });

            linkDetails(listSection);

            // F5 – upozornění na překrývání
            if (alertBox) {
                if (conflicts.length === 0) {
                    alertBox.hidden = true;
                } else {
                    alertBox.hidden = false;
                    var heading = alertBox.querySelector("h2");
                    var text = alertBox.querySelector("p") || alertBox.appendChild(el("p"));
                    heading.textContent = conflicts.length === 1
                        ? "Pozor: Dvě vaše akce se časově překrývají!"
                        : "Pozor: Ve vašem programu je " + conflicts.length + " časových překryvů!";
                    text.textContent = conflicts.map(function (pair) {
                        return pair[0].day + ": „" + pair[0].title + "“ (" + pair[0].start + "–" + pair[0].end +
                            ") a „" + pair[1].title + "“ (" + pair[1].start + "–" + pair[1].end + ")";
                    }).join("; ") + ". Doporučujeme jednu z kolidujících akcí odebrat.";
                }
            }
        }

        render();
        window.addEventListener("storage", function (event) {
            if (event.key === STORAGE_KEY) {
                render();
            }
        });
    }


    /* ----------------------------------------------------------------------
       4. SPOLEČNÁ LOGIKA FILTRŮ
       Filtruje karty „naživo“ při každé změně, formulář už nenačítá stránku
       znovu. Stav filtru se propisuje do adresy (dá se poslat odkazem).
       ---------------------------------------------------------------------- */
    function createFilter(options) {
        var form = options.form;
        var cards = options.cards; // [{ el, data }]
        var list = options.listSection;
        var listHeading = list.querySelector("h2, h3");

        // Řádek „Zobrazeno X z Y“ (role=status → čtečka ho přečte)
        var status = el("p", { role: "status", "aria-live": "polite", "data-filter-status": "" });
        listHeading.insertAdjacentElement("afterend", status);

        var empty = el("p", { "data-empty": "", hidden: "" }, [options.emptyText]);
        status.insertAdjacentElement("afterend", empty);

        function apply() {
            var state = options.readState();
            var shown = 0;
            cards.forEach(function (card) {
                var visible = options.matches(card.data, state);
                card.el.hidden = !visible;
                if (visible) {
                    shown++;
                }
            });
            status.textContent = shown === cards.length
                ? "Zobrazeno všech " + cards.length + " " + options.noun + "."
                : "Zobrazeno " + shown + " z " + cards.length + " " + options.noun + ".";
            empty.hidden = shown !== 0;
            if (options.afterApply) {
                options.afterApply(state, shown);
            }
        }

        // Uložení stavu formuláře do adresy (bez znovunačtení stránky)
        function syncUrl() {
            var params = new URLSearchParams();
            new FormData(form).forEach(function (value, key) {
                var field = form.elements[key];
                var isDefault = field && field.tagName === "SELECT" && field.selectedIndex === 0;
                if (value !== "" && !isDefault) {
                    params.append(key, value);
                }
            });
            var query = params.toString();
            history.replaceState(null, "", location.pathname + (query ? "?" + query : "") + location.hash);
        }

        // Načtení stavu z adresy (např. po odeslání z jiné stránky)
        function restoreFromUrl() {
            var params = new URLSearchParams(location.search);
            Array.prototype.forEach.call(form.elements, function (field) {
                if (!field.name || !params.has(field.name)) {
                    return;
                }
                var values = params.getAll(field.name);
                if (field.type === "checkbox" || field.type === "radio") {
                    field.checked = values.indexOf(field.value) !== -1;
                } else {
                    field.value = values[0];
                }
            });
        }

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            apply();
            syncUrl();
            list.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        form.addEventListener("input", function () { apply(); syncUrl(); });
        form.addEventListener("change", function () { apply(); syncUrl(); });

        // „Resetovat filtry“ / „Zobrazit všechny“ – bez znovunačtení
        form.querySelectorAll("p > a").forEach(function (link) {
            if (link.closest("p").querySelector("button")) {
                link.setAttribute("role", "button");
                link.addEventListener("click", function (event) {
                    event.preventDefault();
                    form.reset();
                    apply();
                    syncUrl();
                });
            }
        });

        restoreFromUrl();
        apply();
        return { apply: apply };
    }


    /* ----------------------------------------------------------------------
       5. FILTR PROGRAMU (F1) + PRÁVĚ PROBÍHÁ V PROGRAMU (F6)
       ---------------------------------------------------------------------- */
    function initProgramFilter() {
        var form = document.querySelector('form[aria-label="Filtry programu"]');
        var list = document.querySelector('section[aria-labelledby="schedule-heading"]');
        if (!form || !list) {
            return;
        }
        var now = getFestivalNow();

        // Přečíst údaje ze všech 60 karet jednou na začátku
        var cards = Array.prototype.map.call(list.querySelectorAll(":scope > article"), function (article) {
            var item = readEventFromCard(article);
            return { el: article, data: item };
        });

        // F6: štítky „Právě probíhá“ / „Za chvíli“ přímo na kartách
        cards.forEach(function (card) {
            var d = card.data;
            var start = toMinutes(d.start);
            var end = toMinutes(d.end);
            var label = null;
            if (d.date === now.date && start <= now.minutes && now.minutes < end) {
                label = "Právě probíhá";
                d.live = true;
            } else if (d.date === now.date && start > now.minutes && start - now.minutes <= 120) {
                label = "Za chvíli";
                d.soon = true;
            }
            if (label) {
                var meta = card.el.querySelector("header > p");
                if (meta) {
                    meta.insertBefore(el("mark", { "data-state": d.live ? "live" : "soon" }, [label]), meta.firstChild);
                }
            }
        });

        // F6: přepínač „Jen právě probíhá a za chvíli“ (vložený do formuláře)
        var typeFieldset = form.querySelector("fieldset fieldset");
        var nowToggle = el("input", { type: "checkbox", name: "ted", value: "1" });
        var nowWrap = el("p", {}, [
            el("label", { title: "Čas v areálu: " + describeNow(now) }, [nowToggle, " Právě probíhá a za chvíli"])
        ]);
        if (typeFieldset) {
            typeFieldset.insertAdjacentElement("afterend", nowWrap);
        }

        var daySelect = form.querySelector('select[name="day"]');
        var placeSelect = form.querySelector('select[name="place"]');

        createFilter({
            form: form,
            listSection: list,
            cards: cards,
            noun: "akcí",
            emptyText: "Žádná akce neodpovídá zvoleným filtrům. Zkuste vybrat jiný den nebo typ akce.",
            readState: function () {
                var placeOption = placeSelect.options[placeSelect.selectedIndex];
                return {
                    day: daySelect.value,
                    // hodnota je „m1“, ale na kartách je název → vezmeme text možnosti
                    place: placeSelect.value === "all" ? "all" : stripParens(placeOption.textContent),
                    types: Array.prototype.map.call(
                        form.querySelectorAll('input[name="type"]:checked'),
                        function (box) { return box.value; }
                    ),
                    onlyNow: nowToggle.checked
                };
            },
            matches: function (d, s) {
                return (s.day === "all" || d.day === s.day) &&
                    (s.place === "all" || norm(d.place) === norm(s.place)) &&
                    (s.types.length === 0 || s.types.indexOf(d.type) !== -1) &&
                    (!s.onlyNow || d.live || d.soon);
            }
        });
    }


    /* ----------------------------------------------------------------------
       6. FILTR STÁNKŮ (F4)
       ---------------------------------------------------------------------- */
    function initStallFilter() {
        var form = document.querySelector('form[aria-label="Filtry stánků s jídlem"]');
        var list = document.querySelector('section[aria-labelledby="stalls-list-heading"]');
        if (!form || !list) {
            return;
        }

        var cards = Array.prototype.map.call(list.querySelectorAll(":scope > article"), function (article) {
            var meta = (article.querySelector("header > p") || article).textContent.replace(/\s+/g, " ");
            var typeEl = article.querySelector("header strong");
            var spice = meta.match(/Pálivost:\s*([^·]+)/);
            var price = meta.match(/do\s*(\d+)\s*Kč/);
            var diet = norm((meta.match(/Dieta:\s*(.+)$/) || ["", ""])[1]);
            return {
                el: article,
                data: {
                    type: typeEl ? typeEl.textContent.trim() : "",
                    spice: spice ? spice[1].trim() : "",
                    price: price ? parseInt(price[1], 10) : 0,
                    vegan: diet.indexOf("vegan") !== -1,
                    vegetarian: diet.indexOf("vegetarian") !== -1,
                    glutenFree: diet.indexOf("bez lepku") !== -1
                }
            };
        });

        createFilter({
            form: form,
            listSection: list,
            cards: cards,
            noun: "stánků",
            emptyText: "Této kombinaci neodpovídá žádný stánek. Zkuste uvolnit cenu nebo pálivost.",
            readState: function () {
                return {
                    type: form.elements.type.value,
                    spice: form.elements.spice.value,
                    maxPrice: parseInt(form.elements.maxPrice.value, 10),
                    vegan: form.elements.vegan.checked,
                    vegetarian: form.elements.vegetarian.checked,
                    glutenFree: form.elements.glutenFree.checked
                };
            },
            matches: function (d, s) {
                return (s.type === "all" || d.type === s.type) &&
                    (s.spice === "all" || d.spice === s.spice) &&
                    d.price <= s.maxPrice &&
                    (!s.vegan || d.vegan) &&
                    (!s.vegetarian || d.vegetarian) &&
                    (!s.glutenFree || d.glutenFree);
            }
        });
    }


    /* ----------------------------------------------------------------------
       7. FILTR ÚČINKUJÍCÍCH
       ---------------------------------------------------------------------- */
    function initPerformerFilter() {
        var form = document.querySelector('form[aria-label="Filtr účinkujících"]');
        var list = document.querySelector('section[aria-labelledby="performers-list-heading"]');
        if (!form || !list) {
            return;
        }

        var cards = Array.prototype.map.call(list.querySelectorAll(":scope > article"), function (article) {
            var heading = article.querySelector("h2, h3");
            var meta = (article.querySelector("header > p") || article).textContent;
            return {
                el: article,
                data: {
                    name: norm(heading ? heading.textContent : ""),
                    category: meta.replace(/^\s*Kategorie:\s*/, "").trim(),
                    text: norm(article.textContent)
                }
            };
        });

        createFilter({
            form: form,
            listSection: list,
            cards: cards,
            noun: "účinkujících",
            emptyText: "Nikoho takového jsme nenašli. Zkontrolujte jméno nebo zvolte jinou kategorii.",
            readState: function () {
                return { q: norm(form.elements.q.value), role: form.elements.role.value };
            },
            matches: function (d, s) {
                return (s.role === "all" || d.category === s.role) &&
                    (!s.q || d.name.indexOf(s.q) !== -1 || d.text.indexOf(s.q) !== -1);
            }
        });
    }


    /* ----------------------------------------------------------------------
       8. VYHLEDÁVÁNÍ (F2) – hledani.html
       Prohledává Data/data.json: účinkující, program, stánky a místa.
       ---------------------------------------------------------------------- */
    function initSearchPage() {
        var input = document.getElementById("page-search-input");
        var resultsSection = document.querySelector('section[aria-labelledby="results-title"]');
        if (!input || !resultsSection) {
            return;
        }
        var resultsTitle = document.getElementById("results-title");
        var query = (new URLSearchParams(location.search).get("q") || "").trim();
        input.value = query;

        // Hledání v záhlaví i na stránce doplní stejný dotaz
        var headerInput = document.getElementById("header-search-input");
        if (headerInput) {
            headerInput.value = query;
        }

        var groups = {
            performers: resultsSection.querySelector('section[aria-labelledby="found-performers-heading"]'),
            program: resultsSection.querySelector('section[aria-labelledby="found-program-heading"]'),
            stalls: resultsSection.querySelector('section[aria-labelledby="found-stalls-heading"]'),
            places: resultsSection.querySelector('section[aria-labelledby="found-places-heading"]')
        };
        var groupTitles = {
            performers: "Nalezení účinkující",
            program: "Nalezené programové položky",
            stalls: "Nalezené stánky s jídlem",
            places: "Nalezená místa a scény"
        };

        function clearGroups() {
            Object.keys(groups).forEach(function (key) {
                var section = groups[key];
                if (!section) {
                    return;
                }
                section.querySelectorAll("article, p").forEach(function (node) { node.remove(); });
                section.hidden = true;
            });
        }

        function showMessage(text) {
            clearGroups();
            var old = resultsSection.querySelector(":scope > p[data-empty]");
            if (old) {
                old.remove();
            }
            resultsTitle.insertAdjacentElement("afterend", el("p", { "data-empty": "" }, [text]));
        }

        // Všechna slova dotazu musí být v textu (pořadí nehraje roli)
        function matchesQuery(haystack, words) {
            var text = norm(haystack);
            return words.every(function (word) { return text.indexOf(word) !== -1; });
        }

        function card(heading, link, lines, linkText) {
            var children = [el("h4", {}, [el("a", { href: link }, [heading])])];
            lines.forEach(function (line) {
                if (line) {
                    children.push(el("p", {}, [line]));
                }
            });
            children.push(el("p", {}, [el("a", { href: link }, [linkText + " →"])]));
            return el("article", {}, children);
        }

        function fillGroup(key, cards) {
            var section = groups[key];
            if (!section) {
                return;
            }
            var heading = section.querySelector("h3");
            heading.textContent = groupTitles[key] + " (" + cards.length + ")";
            cards.forEach(function (c) { section.appendChild(c); });
            section.hidden = cards.length === 0;
        }

        if (!query) {
            resultsTitle.textContent = "Zadejte, co hledáte";
            showMessage("Napište jméno kapely, soutěžícího, název stánku nebo třeba „vegan“.");
            return;
        }

        resultsTitle.textContent = "Hledám „" + query + "“…";
        clearGroups();

        loadData().then(function (data) {
            var words = norm(query).split(" ").filter(Boolean);
            var places = indexById(data.places);
            var performers = indexById(data.performers);

            var foundPerformers = (data.performers || []).filter(function (p) {
                return matchesQuery([p.name, p.category, p.role].join(" "), words);
            });

            var foundProgram = sortByTime((data.program || []).filter(function (p) {
                var names = (p.performerIds || [p.performerId]).map(function (id) {
                    return performers[id] ? performers[id].name : "";
                }).join(" ");
                var place = places[p.placeId] ? places[p.placeId].name : "";
                return matchesQuery([p.title, p.type, p.day, place, names].join(" "), words);
            }));

            var foundStalls = (data.stalls || []).filter(function (s) {
                var tags = [
                    s.vegan ? "vegan veganský" : "",
                    s.vegetarian ? "vegetarián vegetariánský" : "",
                    s.glutenFree ? "bez lepku bezlepkový gluten free" : ""
                ].join(" ");
                return matchesQuery([s.name, s.hotdogType, s.spiciness, s.description, tags].join(" "), words);
            });

            var foundPlaces = (data.places || []).filter(function (p) {
                return matchesQuery([p.name, p.zone, p.type].join(" "), words);
            });

            var total = foundPerformers.length + foundProgram.length + foundStalls.length + foundPlaces.length;
            resultsTitle.textContent = "Výsledky pro dotaz „" + query + "“ (" + total + ")";
            document.title = "Hledání: " + query + " | Glizzy Fest 2027";

            if (total === 0) {
                showMessage("Pro tento dotaz jsme nic nenašli. Zkuste kratší výraz nebo zkontrolujte překlep.");
                return;
            }

            fillGroup("performers", foundPerformers.map(function (p) {
                return card(p.name, "ucinkujici-detail.html?id=" + p.id, ["Kategorie: " + p.category, p.bio], "Zobrazit účinkujícího");
            }));

            fillGroup("program", foundProgram.map(function (p) {
                var place = places[p.placeId] ? places[p.placeId].name : "";
                return card(p.title, "program-detail.html?id=" + p.id,
                    [p.day + " (" + p.start + "–" + p.end + ") · " + place + " · " + p.type],
                    "Detail akce v programu");
            }));

            fillGroup("stalls", foundStalls.map(function (s) {
                var place = places[s.placeId] ? places[s.placeId].zone : "";
                return card(s.name, "stanek-detail.html?id=" + s.id,
                    [s.hotdogType + " · " + s.spiciness + " · do " + s.price + " Kč" + (place ? " · " + place : "")],
                    "Detail stánku a menu");
            }));

            fillGroup("places", foundPlaces.map(function (p) {
                return card(p.name, "misto-detail.html?id=" + p.id, [p.zone + " · " + p.type], "Detail scény");
            }));
        }).catch(function () {
            resultsTitle.textContent = "Vyhledávání teď není dostupné";
            showMessage("Nepodařilo se načíst data festivalu. Zkontrolujte, že ve složce FrontEnd/js " +
                "je soubor data.js (nebo Data/data.json na serveru).");
        });
    }


    /* ----------------------------------------------------------------------
       9. ÚVODNÍ STRÁNKA – PRÁVĚ PROBÍHÁ A NEJBLIŽŠÍ AKCE (F6)
       Když se podaří načíst data, sekce se sestaví podle aktuálního času.
       Když ne, zůstane ukázkový obsah z HTML.
       ---------------------------------------------------------------------- */
    function initNowPlaying() {
        var heading = document.getElementById("now-playing-heading");
        if (!heading) {
            return;
        }
        var section = heading.closest("section");
        var timeInfo = section.querySelector(":scope > p");
        var now = getFestivalNow();

        loadData().then(function (data) {
            var places = indexById(data.places);
            var performers = indexById(data.performers);
            var today = sortByTime((data.program || []).filter(function (p) {
                return p.date === now.date;
            }));

            var live = today.filter(function (p) {
                return toMinutes(p.start) <= now.minutes && now.minutes < toMinutes(p.end);
            });
            var next = today.filter(function (p) {
                return toMinutes(p.start) > now.minutes;
            });
            // dorovnat na 4 karty nejbližšími akcemi
            var shown = live.concat(next.slice(0, Math.max(0, 4 - live.length)));

            if (timeInfo) {
                timeInfo.textContent = "Čas v areálu: " + describeNow(now);
            }
            section.querySelectorAll(":scope > article, :scope > p[data-empty]").forEach(function (n) { n.remove(); });

            if (shown.length === 0) {
                section.appendChild(el("p", { "data-empty": "" }, [
                    "Dnes už se nic dalšího nekoná. ",
                    el("a", { href: "program.html" }, ["Podívejte se na celý program →"])
                ]));
                return;
            }

            shown.forEach(function (p) {
                var isLive = live.indexOf(p) !== -1;
                var place = places[p.placeId] ? places[p.placeId].name : "";
                var names = (p.performerIds || [p.performerId]).filter(function (id) {
                    return performers[id];
                });

                var performerLine = ["Účinkující: "];
                names.forEach(function (id, i) {
                    if (i > 0) {
                        performerLine.push(", ");
                    }
                    performerLine.push(el("a", { href: "ucinkujici-detail.html?id=" + id }, [performers[id].name]));
                });

                var article = el("article", { "data-program-id": p.id, "data-type": p.type }, [
                    el("header", {}, [
                        el("p", {}, [
                            el("strong", {}, ["Stav:"]),
                            " " + (isLive ? "Právě probíhá" : "Následuje") + " · " + p.day +
                            " (" + p.start + "–" + p.end + ") | " + place + " · " + p.type
                        ]),
                        el("h3", {}, [el("a", { href: "program-detail.html?id=" + p.id }, [p.title])])
                    ]),
                    names.length ? el("p", {}, performerLine) : null,
                    el("p", {}, [
                        el("a", { href: "program-detail.html?id=" + p.id }, ["Detail akce"]),
                        " | ",
                        el("a", { href: "muj-program.html" }, ["+ Přidat do Mého programu"])
                    ])
                ]);
                if (!isLive) {
                    article.setAttribute("data-state", "soon");
                }
                section.appendChild(article);
            });
            updateAllAddButtons();
        }).catch(function () {
            /* data nejsou k dispozici (soubor otevřený z disku) → necháme ukázku z HTML */
        });
    }


    /* ----------------------------------------------------------------------
       10. KVÍZ „JE HOT DOG SENDVIČ?“
       ---------------------------------------------------------------------- */
    function initQuiz() {
        var firstRadio = document.querySelector('input[name="q1"]');
        var form = firstRadio ? firstRadio.form : null;
        var overview = document.querySelector('section[aria-labelledby="results-overview-heading"]');
        if (!form || !overview) {
            return;
        }
        var schools = Array.prototype.slice.call(overview.querySelectorAll(":scope > article"));
        var order = ["purist", "sandwich", "taco"]; // pořadí odpovídá kartám v HTML

        var resultBox = el("section", { role: "status", "aria-live": "polite", "data-quiz-result": "", hidden: "" });
        form.insertAdjacentElement("afterend", resultBox);

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!form.reportValidity()) {
                return; // prohlížeč sám ukáže, která otázka chybí
            }

            var score = { purist: 0, sandwich: 0, taco: 0 };
            form.querySelectorAll('input[type="radio"]:checked').forEach(function (radio) {
                if (score.hasOwnProperty(radio.value)) {
                    score[radio.value]++;
                }
            });

            // vítěz = nejvíc odpovědí; při remíze vyhrává dřívější v pořadí
            var winner = order.reduce(function (best, key) {
                return score[key] > score[best] ? key : best;
            }, order[0]);
            var index = order.indexOf(winner);
            var school = schools[index];

            schools.forEach(function (article, i) {
                if (i === index) {
                    article.setAttribute("data-result", "true");
                } else {
                    article.removeAttribute("data-result");
                }
            });

            var title = school ? school.querySelector("h3").textContent.replace(/^\d+\.\s*/, "") : winner;
            var body = school ? school.querySelector("p").textContent.trim() : "";
            var link = school ? school.querySelector("a") : null;

            resultBox.textContent = "";
            resultBox.appendChild(el("h2", {}, ["Váš tábor: " + title]));
            resultBox.appendChild(el("p", {}, [body]));
            resultBox.appendChild(el("p", {}, [
                "Skóre – Purista: " + score.purist + " · Sendvič: " + score.sandwich + " · Taco: " + score.taco
            ]));
            if (link) {
                resultBox.appendChild(el("p", {}, [el("a", { href: link.getAttribute("href") }, [link.textContent])]));
            }
            resultBox.hidden = false;
            resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
        });

        form.addEventListener("reset", function () {
            resultBox.hidden = true;
            schools.forEach(function (a) { a.removeAttribute("data-result"); });
        });
    }


    /* ----------------------------------------------------------------------
       11. OBRÁZKY
       HTML má jen zástupné <figure><figcaption>[MAPA …]</figcaption></figure>.
       Skript do nich vloží ilustraci ze složky img/ podle toho, co popisují.
       ---------------------------------------------------------------------- */
    var PLACE_NAMES = {
        m1: "Párková scéna",
        m2: "Soutěžní aréna",
        m3: "Sendvičový tribunál",
        m4: "Ulice stánků"
    };

    function mapImage(placeId) {
        return "img/mapa-" + (placeId || "areal") + ".svg";
    }

    // Ilustrace podle kategorie účinkujícího
    function performerImage(category) {
        var c = norm(category);
        if (c.indexOf("jedlik") !== -1) {
            return "img/ucinkujici-jedlik.svg";
        }
        if (c.indexOf("debat") !== -1 || c.indexOf("filozof") !== -1) {
            return "img/ucinkujici-debater.svg";
        }
        if (c.indexOf("kuchar") !== -1 || c.indexOf("uzenar") !== -1) {
            return "img/ucinkujici-kuchar.svg";
        }
        return "img/ucinkujici-kapela.svg"; // kapely, DJs, smyčcový soubor…
    }

    // Najde id místa podle názvu v textu („Párková scéna (Zóna Sever)“ → m1)
    function placeIdFromText(text) {
        var t = norm(text);
        var ids = Object.keys(PLACE_NAMES);
        for (var i = 0; i < ids.length; i++) {
            if (t.indexOf(norm(PLACE_NAMES[ids[i]])) !== -1) {
                return ids[i];
            }
        }
        return null;
    }

    // Vloží obrázek do <figure> (nebo vymění stávající) a upraví popisek
    function setFigureImage(figure, src, alt, caption) {
        if (!figure) {
            return;
        }
        var img = figure.querySelector("img");
        if (!img) {
            img = el("img", { loading: "lazy", decoding: "async" });
            figure.insertBefore(img, figure.firstChild);
        }
        img.src = src;
        img.alt = alt;
        var figcaption = figure.querySelector("figcaption");
        if (figcaption && caption) {
            figcaption.textContent = caption;
        }
    }

    // Obrázky, které jdou určit i bez data.json (podle textu na stránce)
    function initStaticImages() {
        document.querySelectorAll("main figure").forEach(function (figure) {
            var caption = figure.textContent;
            var c = norm(caption);
            var hero = document.getElementById("hero-heading");
            if (hero && figure.closest("section") === hero.parentElement) {
                setFigureImage(figure, "img/hero.svg",
                    "Obří hot dog s mikrofonem na pódiu, kapela v kostýmech párků a jásající dav",
                    "Glizzy Fest 2027 – Areál Hořčičná louka");
            } else if (c.indexOf("foto ucinkujiciho") !== -1) {
                var meta = document.querySelector("main > article > header > p");
                var category = meta ? meta.textContent.replace(/^\s*Kategorie:\s*/, "") : "";
                var name = document.getElementById("performer-title");
                setFigureImage(figure, performerImage(category),
                    "Ilustrace účinkujícího" + (name ? ": " + name.textContent.trim() : ""),
                    name ? name.textContent.trim() + " – " + category.trim() : null);
            } else if (c.indexOf("mapa") !== -1) {
                var placeId = c.indexOf("orientacni mapa arealu") !== -1 ? null : placeIdFromText(caption);
                setFigureImage(figure, mapImage(placeId),
                    placeId ? "Mapa areálu se zvýrazněným místem " + PLACE_NAMES[placeId] : "Orientační mapa areálu Hořčičná louka se 4 scénami a vstupem",
                    placeId ? "Mapa areálu – zvýrazněno: " + PLACE_NAMES[placeId] : "Orientační mapa areálu Hořčičná louka – 4 scény, gastro zóna a hlavní vstup (Zóna Západ)");
            }
        });
    }

    // Malé obrázky v kartách (účinkující, místa)
    function addCardThumbnails() {
        // účinkující: ilustrace podle kategorie
        document.querySelectorAll('section[aria-labelledby="performers-list-heading"] > article, ' +
            'section[aria-labelledby="featured-performers-heading"] > article').forEach(function (article) {
            if (article.querySelector(":scope > figure")) {
                return;
            }
            var category = (article.textContent.match(/Kategorie:\s*([^\n]+)/) || ["", ""])[1];
            article.insertBefore(el("figure", {}, [
                el("img", { src: performerImage(category), alt: "", loading: "lazy", decoding: "async" })
            ]), article.firstChild);
        });
        // místa: výřez mapy se zvýrazněným místem
        document.querySelectorAll('section[aria-labelledby="venues-list-heading"] > article').forEach(function (article) {
            if (article.querySelector(":scope > figure") || !/^m\d+$/.test(article.id)) {
                return;
            }
            article.insertBefore(el("figure", {}, [
                el("img", { src: mapImage(article.id), alt: "", loading: "lazy", decoding: "async" })
            ]), article.firstChild);
        });
    }


    /* ----------------------------------------------------------------------
       12. BAREVNÉ ODLIŠENÍ TYPŮ AKCÍ
       Každá karta akce dostane atribut data-type="koncert" atd.,
       barvu a ikonu pak určí CSS (sekce 21 ve style.css).
       ---------------------------------------------------------------------- */
    function tagEventTypes(root) {
        (root || document).querySelectorAll("main article").forEach(function (article) {
            if (article.dataset.type) {
                return;
            }
            var header = article.querySelector(":scope > header");
            if (!header || !parseTimeRange(header.textContent)) {
                return; // není to karta akce (stánek, účinkující…)
            }
            var heading = article.querySelector("h1, h2, h3, h4");
            var type = parseType(header.textContent) ||
                parseType(heading ? heading.textContent : "") ||
                (/duel|jedlík|výzv/i.test(heading ? heading.textContent : "") ? "soutěž" : "") ||
                (/tribunál|spor|pře/i.test(heading ? heading.textContent : "") ? "debata" : "");
            if (type) {
                article.dataset.type = type;
            }
        });
    }


    /* ----------------------------------------------------------------------
       12b. BAREVNÉ ŠTÍTKY DIET U STÁNKŮ
       Text „· Dieta: Vegan, Vegetarián, Bez lepku“ v kartě stánku nahradí
       barevné štítky <ul data-diets><li data-diet="vegan">…; barvy určí CSS.
       ---------------------------------------------------------------------- */
    var DIETS = [
        { key: "vegan", label: "Vegan", test: "vegan" },
        { key: "vegetarian", label: "Vegetarián", test: "vegetarian" },
        { key: "gluten-free", label: "Bez lepku", test: "bez lepku" }
    ];

    // Seznam štítků z objektu { vegan: true, vegetarian: false, glutenFree: true }
    function dietList(flags) {
        var items = DIETS.filter(function (d) {
            return d.key === "gluten-free" ? flags.glutenFree : flags[d.key];
        }).map(function (d) {
            return el("li", { "data-diet": d.key }, [d.label]);
        });
        return items.length ? el("ul", { "data-diets": "", "aria-label": "Dieta" }, items) : null;
    }

    // Převede textový údaj o dietě v kartách stánků na barevné štítky
    function decorateDiets(root) {
        (root || document).querySelectorAll("main article > header > p").forEach(function (p) {
            if (p.parentNode.querySelector("ul[data-diets]")) {
                return;
            }
            var match = p.textContent.match(/Dieta:\s*([^\n]+)/);
            if (!match) {
                return;
            }
            var text = norm(match[1]);
            var list = dietList({
                vegan: text.indexOf("vegan") !== -1,
                vegetarian: text.indexOf("vegetarian") !== -1,
                glutenFree: text.indexOf("bez lepku") !== -1
            });
            if (!list) {
                return;
            }
            // z textu odstraníme „· Dieta: …“ (informace je teď ve štítcích)
            Array.prototype.forEach.call(p.childNodes, function (node) {
                if (node.nodeType === 3) {
                    node.textContent = node.textContent.replace(/\s*·?\s*Dieta:[\s\S]*$/, "");
                }
            });
            p.insertAdjacentElement("afterend", list);
        });
    }


    /* ----------------------------------------------------------------------
       13. ODKAZY NA DETAILY (oprava „otevře se pořád to samé“)
       V HTML vedou všechny odkazy na program-detail.html, ucinkujici-detail.html…
       bez určení, o kterou položku jde. Skript ke každému odkazu najde správné
       id (z id karty, z názvu v odkazu nebo z dne/času/místa) a doplní ?id=…
       ---------------------------------------------------------------------- */
    var DETAIL_PAGES = {
        "program-detail.html": "p",
        "ucinkujici-detail.html": "u",
        "misto-detail.html": "m",
        "stanek-detail.html": "s"
    };

    // Najde položku podle jména: přesná shoda, jinak shoda začátků slov
    // (aby „Přejít na profil JUDr. Otakara Kůrky“ našlo „JUDr. Otakar Kůrka“)
    function findByName(list, texts) {
        var i, j;
        for (i = 0; i < texts.length; i++) {
            var t = norm(stripParens(texts[i]));
            for (j = 0; j < list.length; j++) {
                if (t && norm(list[j].name || list[j].title) === t) {
                    return list[j];
                }
            }
        }
        var best = null;
        var bestScore = 0;
        texts.forEach(function (text) {
            var t = norm(text);
            list.forEach(function (item) {
                var words = norm(item.name || item.title).split(" ").filter(function (w) {
                    return w.replace(/[^a-z]/g, "").length >= 4;
                });
                if (!words.length) {
                    return;
                }
                var all = words.every(function (w) { return t.indexOf(w.slice(0, 4)) !== -1; });
                if (all && words.length > bestScore) {
                    best = item;
                    bestScore = words.length;
                }
            });
        });
        return best;
    }

    function findProgramForCard(data, card) {
        if (/^p\d+$/.test(card.id)) {
            return card.id;
        }
        if (card.dataset.programId) {
            return card.dataset.programId;
        }
        var item = readEventFromCard(card);
        var places = indexById(data.places);
        var match = (data.program || []).filter(function (p) {
            return p.date === item.date && p.start === item.start &&
                (!item.place || (places[p.placeId] && norm(places[p.placeId].name) === norm(item.place)));
        })[0];
        if (!match) {
            match = findByName(data.program || [], [item.title]);
        }
        return match ? match.id : null;
    }

    function linkDetails(root) {
        loadData().then(function (data) {
            var lists = { u: data.performers || [], m: data.places || [], s: data.stalls || [] };
            (root || document).querySelectorAll("a[href]").forEach(function (link) {
                var href = link.getAttribute("href");
                var page = href.split("?")[0].split("#")[0];
                var prefix = DETAIL_PAGES[page];
                if (!prefix || /[?&]id=/.test(href)) {
                    return; // není odkaz na detail, nebo už id má
                }
                var card = link.closest("article");
                var id = null;

                // 1) karta sama je ta položka (např. <article id="u12"> v seznamu účinkujících)
                if (card && new RegExp("^" + prefix + "\\d+$").test(card.id)) {
                    id = card.id;
                } else if (prefix === "p") {
                    // 2) akce: podle dne, času a místa v kartě
                    if (card) {
                        id = findProgramForCard(data, card);
                    }
                } else {
                    // 3) ostatní: podle textu odkazu, jinak podle nadpisu karty
                    var heading = card ? card.querySelector("h1, h2, h3, h4") : null;
                    var found = findByName(lists[prefix], [link.textContent, heading ? heading.textContent : ""]);
                    id = found ? found.id : null;
                }
                if (id) {
                    link.setAttribute("href", page + "?id=" + id);
                }
            });
        }).catch(function () {
            /* bez dat zůstanou původní odkazy */
        });
    }


    /* ----------------------------------------------------------------------
       14. DETAILNÍ STRÁNKY – vykreslení podle ?id= z data.json
       Bez ?id= (nebo bez dat) zůstane ukázkový obsah z HTML.
       ---------------------------------------------------------------------- */
    function setPageName(name) {
        document.title = name + " | Glizzy Fest 2027";
        var crumb = document.querySelector('nav[aria-label="Drobečková navigace"] [aria-current="page"]');
        if (crumb) {
            crumb.textContent = name;
        }
    }

    // Vyprázdní <article>, ponechá jen jeho atributy
    function resetArticle(article) {
        while (article.firstChild) {
            article.removeChild(article.firstChild);
        }
        return article;
    }

    function notFound(article, what, listUrl, listName) {
        resetArticle(article);
        article.appendChild(el("header", {}, [el("h1", {}, [what])]));
        article.appendChild(el("p", { "data-empty": "" }, [
            "Tuto položku jsme v datech festivalu nenašli. ",
            el("a", { href: listUrl }, ["Zpět na " + listName + " →"])
        ]));
    }

    function placeLabel(place) {
        return place ? place.name + " (" + place.zone + ")" : "";
    }

    // Karta akce v seznamu (detail účinkujícího / místa)
    function eventCard(p, places, performers, options) {
        var place = places[p.placeId];
        var children = [
            el("header", {}, [
                el("p", {}, [
                    el("strong", {}, [p.day + " 2027"]), " | ",
                    el("time", { datetime: p.date + "T" + p.start }, [p.start + "–" + p.end]),
                    " · " + p.type
                ]),
                el("h3", {}, [el("a", { href: "program-detail.html?id=" + p.id }, [p.title])])
            ])
        ];
        if (options.showPlace && place) {
            children.push(el("p", {}, ["Místo konání: ",
                el("a", { href: "misto-detail.html?id=" + place.id }, [placeLabel(place)])]));
        }
        if (options.showPerformers) {
            var ids = (p.performerIds || [p.performerId]).filter(function (id) { return performers[id]; });
            if (ids.length) {
                var line = ["Účinkující: "];
                ids.forEach(function (id, i) {
                    if (i) {
                        line.push(", ");
                    }
                    line.push(el("a", { href: "ucinkujici-detail.html?id=" + id }, [performers[id].name]));
                });
                children.push(el("p", {}, line));
            }
        }
        children.push(el("p", {}, [
            el("a", { href: "program-detail.html?id=" + p.id }, ["Detail akce"]), " | ",
            el("a", { href: "muj-program.html" }, ["+ Přidat do Mého programu"])
        ]));
        return el("article", { "data-program-id": p.id, "data-type": p.type }, children);
    }

    function renderProgramDetail(article, data, id) {
        var p = indexById(data.program)[id];
        if (!p) {
            return notFound(article, "Akce nenalezena", "program.html", "program");
        }
        var places = indexById(data.places);
        var performers = indexById(data.performers);
        var place = places[p.placeId];
        var ids = (p.performerIds || [p.performerId]).filter(function (pid) { return performers[pid]; });

        resetArticle(article);
        article.setAttribute("data-type", p.type);
        article.appendChild(el("header", {}, [
            el("p", {}, [
                el("strong", {}, [p.day + " 2027"]), " · ",
                el("time", { datetime: p.date + "T" + p.start }, [p.start + " – " + p.end]),
                " | Typ akce: " + p.type
            ]),
            el("h1", { id: "program-detail-title" }, [p.title])
        ]));
        article.appendChild(el("p", {}, [p.description || ""]));
        article.appendChild(el("p", {}, [el("a", { href: "muj-program.html" }, ["+ Přidat tuto akci do Mého programu"])]));

        var perfSection = el("section", { "aria-labelledby": "performer-info-heading" }, [
            el("h2", { id: "performer-info-heading" }, ["Vystupující účinkující"])
        ]);
        ids.forEach(function (pid) {
            var u = performers[pid];
            perfSection.appendChild(el("h3", {}, [el("a", { href: "ucinkujici-detail.html?id=" + u.id }, [u.name])]));
            perfSection.appendChild(el("p", {}, [el("strong", {}, ["Kategorie:"]), " " + u.category]));
            perfSection.appendChild(el("p", {}, [u.bio || ""]));
            perfSection.appendChild(el("p", {}, [el("a", { href: "ucinkujici-detail.html?id=" + u.id }, ["Přejít na profil účinkujícího →"])]));
        });
        article.appendChild(perfSection);

        if (place) {
            var figure = el("figure", {}, [el("figcaption", {}, [""])]);
            article.appendChild(el("section", { "aria-labelledby": "place-info-heading" }, [
                el("h2", { id: "place-info-heading" }, ["Místo konání v areálu"]),
                el("h3", {}, [el("a", { href: "misto-detail.html?id=" + place.id }, [placeLabel(place)])]),
                el("p", {}, [el("strong", {}, ["Typ scény:"]), " " + place.type + " | ",
                    el("strong", {}, ["Kapacita:"]), " " + place.capacityFormatted]),
                el("p", {}, [place.description || ""]),
                figure,
                el("p", {}, [el("a", { href: "misto-detail.html?id=" + place.id }, ["Přejít na detail místa a jeho program →"])])
            ]));
            setFigureImage(figure, mapImage(place.id), "Mapa areálu se zvýrazněným místem " + place.name,
                "Mapa areálu – zvýrazněno: " + placeLabel(place));
        }
        setPageName(p.title);
    }

    function renderPerformerDetail(article, data, id) {
        var u = indexById(data.performers)[id];
        if (!u) {
            return notFound(article, "Účinkující nenalezen", "ucinkujici.html", "seznam účinkujících");
        }
        var places = indexById(data.places);
        var performers = indexById(data.performers);
        var shows = sortByTime((data.program || []).filter(function (p) {
            return (p.performerIds || [p.performerId]).indexOf(u.id) !== -1;
        }));

        resetArticle(article);
        var figure = el("figure", {}, [el("figcaption", {}, [""])]);
        article.appendChild(el("header", {}, [
            el("p", {}, [el("strong", {}, ["Kategorie:"]), " " + u.category]),
            el("h1", { id: "performer-title" }, [u.name])
        ]));
        article.appendChild(figure);
        setFigureImage(figure, performerImage(u.category), "Ilustrace účinkujícího: " + u.name, u.name + " – " + u.category);

        article.appendChild(el("section", { "aria-labelledby": "bio-heading" }, [
            el("h2", { id: "bio-heading" }, ["O účinkujícím"]),
            el("p", {}, [u.bio || ""])
        ]));

        var schedule = el("section", { "aria-labelledby": "perf-schedule-heading" }, [
            el("h2", { id: "perf-schedule-heading" }, ["Termíny vystoupení na Glizzy Festu 2027 (" + shows.length + ")"])
        ]);
        if (!shows.length) {
            schedule.appendChild(el("p", { "data-empty": "" }, ["Tento účinkující zatím nemá v programu žádné vystoupení."]));
        }
        shows.forEach(function (p) {
            schedule.appendChild(eventCard(p, places, performers, { showPlace: true }));
        });
        article.appendChild(schedule);
        setPageName(u.name);
    }

    function renderPlaceDetail(article, data, id) {
        var m = indexById(data.places)[id];
        if (!m) {
            return notFound(article, "Místo nenalezeno", "mista.html", "přehled míst");
        }
        var places = indexById(data.places);
        var performers = indexById(data.performers);
        var stalls = (data.stalls || []).filter(function (s) { return s.placeId === m.id; });
        var shows = sortByTime((data.program || []).filter(function (p) { return p.placeId === m.id; }));

        resetArticle(article);
        article.appendChild(el("header", {}, [
            el("p", {}, [el("strong", {}, [m.zone]), " · " + m.type + " · Kapacita: " + m.capacityFormatted]),
            el("h1", { id: "place-detail-title" }, [m.name])
        ]));
        article.appendChild(el("p", {}, [m.description || ""]));
        var figure = el("figure", {}, [el("figcaption", {}, [""])]);
        article.appendChild(figure);
        setFigureImage(figure, mapImage(m.id), "Mapa areálu se zvýrazněným místem " + m.name,
            "Mapa areálu – zvýrazněno: " + placeLabel(m));

        var stallSection = el("section", { "aria-labelledby": "nearby-stalls-heading" }, [
            el("h2", { id: "nearby-stalls-heading" }, ["Stánky s občerstvením u tohoto místa (" + stalls.length + ")"])
        ]);
        if (!stalls.length) {
            stallSection.appendChild(el("p", { "data-empty": "" }, ["U tohoto místa nejsou žádné stánky. Nejvíc jídla najdete v Ulici stánků."]));
        }
        stalls.forEach(function (s) {
            stallSection.appendChild(el("article", {}, [
                el("h3", {}, [el("a", { href: "stanek-detail.html?id=" + s.id }, [s.name])]),
                el("p", {}, ["Typ: " + s.hotdogType + " · Pálivost: " + s.spiciness + " · do " + s.price + " Kč"]),
                dietList(s),
                el("p", {}, [el("a", { href: "stanek-detail.html?id=" + s.id }, ["Detail stánku a menu →"])])
            ]));
        });
        article.appendChild(stallSection);

        var programSection = el("section", { "aria-labelledby": "place-program-heading" }, [
            el("h2", { id: "place-program-heading" }, ["Program na místě " + m.name + " (" + shows.length + ")"])
        ]);
        shows.forEach(function (p) {
            programSection.appendChild(eventCard(p, places, performers, { showPerformers: true }));
        });
        article.appendChild(programSection);
        setPageName(m.name);
    }

    function renderStallDetail(article, data, id) {
        var s = indexById(data.stalls)[id];
        if (!s) {
            return notFound(article, "Stánek nenalezen", "stanky.html", "seznam stánků");
        }
        var place = indexById(data.places)[s.placeId];

        resetArticle(article);
        article.appendChild(el("header", {}, [
            el("p", {}, [el("strong", {}, [s.hotdogType]),
                " · Pálivost: " + (s.spicinessLevel || s.spiciness)]),
            dietList(s),
            el("h1", { id: "stall-title" }, [s.name])
        ]));
        article.appendChild(el("p", {}, [s.description || ""]));

        var tbody = el("tbody", {}, (s.menu || []).map(function (row) {
            return el("tr", {}, [el("td", {}, [row.item]), el("td", {}, [row.price])]);
        }));
        article.appendChild(el("section", { "aria-labelledby": "stall-menu-heading" }, [
            el("h2", { id: "stall-menu-heading" }, ["Menu a ceník stánku"]),
            el("table", {}, [
                el("thead", {}, [el("tr", {}, [
                    el("th", { scope: "col" }, ["Položka menu"]),
                    el("th", { scope: "col" }, ["Cena"])
                ])]),
                tbody
            ])
        ]));

        article.appendChild(el("section", { "aria-labelledby": "stall-allergens-heading" }, [
            el("h2", { id: "stall-allergens-heading" }, ["Oficiální přehled alergenů v nabídce stánku"]),
            el("p", {}, [el("strong", {}, ["Alergeny dle EU legislativy:"]),
                " " + ((s.allergens || []).join(", ") || "bez hlavních alergenů")]),
            el("p", {}, ["Informace o prevenci křížové kontaminace najdete v sekci ",
                el("a", { href: "prakticke-informace.html#sec-alergeny" }, ["Praktické informace – Alergeny a stravování"]), "."])
        ]));

        var figure = el("figure", {}, [el("figcaption", {}, [""])]);
        var location = el("section", { "aria-labelledby": "stall-location-heading" }, [
            el("h2", { id: "stall-location-heading" }, ["Poloha stánku v areálu"])
        ]);
        if (place) {
            location.appendChild(el("p", {}, [el("strong", {}, ["Scéna / Zóna:"]), " ",
                el("a", { href: "misto-detail.html?id=" + place.id }, [placeLabel(place)]), " – Stánek #" + s.id.toUpperCase()]));
            location.appendChild(figure);
            setFigureImage(figure, mapImage(place.id), "Mapa areálu se zvýrazněným místem " + place.name,
                "Stánek najdete u místa " + placeLabel(place));
            location.appendChild(el("p", {}, [el("a", { href: "misto-detail.html?id=" + place.id }, ["Zobrazit program v okolí stánku →"])]));
        }
        article.appendChild(location);
        setPageName(s.name);
    }

    function initDetailPage() {
        var id = new URLSearchParams(location.search).get("id");
        var article = document.querySelector("main > article");
        if (!id || !article) {
            return;
        }
        var renderers = {
            "program-detail-title": renderProgramDetail,
            "performer-title": renderPerformerDetail,
            "place-detail-title": renderPlaceDetail,
            "stall-title": renderStallDetail
        };
        var render = null;
        Object.keys(renderers).forEach(function (headingId) {
            if (document.getElementById(headingId)) {
                render = renderers[headingId];
            }
        });
        if (!render) {
            return;
        }
        loadData().then(function (data) {
            render(article, data, id);
            tagEventTypes(article);
            updateAllAddButtons();
            linkDetails(article);
        }).catch(function () {
            /* bez dat zůstane ukázka z HTML */
        });
    }


    /* ----------------------------------------------------------------------
       15. SPUŠTĚNÍ
       ---------------------------------------------------------------------- */
    function init() {
        initHeaderOffset();       // místo pro záhlaví při skoku na kotvu
        initStaticImages();       // obrázky do zástupných <figure>
        addCardThumbnails();      // malé obrázky v kartách účinkujících a míst
        tagEventTypes(document);  // barvy podle typu akce
        initDetailPage();         // detail podle ?id=…
        linkDetails(document);    // doplnění ?id=… do odkazů na detaily
        initMyProgramButtons();   // F3 – na všech stránkách
        initMyProgramPage();      // F3 + F5
        initProgramFilter();      // F1 + F6
        initStallFilter();        // F4 (musí číst text diet dřív, než ho nahradí štítky)
        decorateDiets(document);  // barevné štítky diet
        initPerformerFilter();
        initSearchPage();         // F2
        initNowPlaying();         // F6
        initQuiz();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();