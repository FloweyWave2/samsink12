## Testování webu (Progress 03)
Claude (Opus 5.5)

Claude jsem použil k automatizaci části testů z bodu 4 v `progress-03.md`:
W3C validace všech 14 stránek (Nu Html Checker, stejný validátor jako na validator.w3.org),
Lighthouse (Mobile) pro `index.html` a `program.html`, výpočet kontrastu barev podle WCAG,
test ovládání klávesnicí na `program.html` a scénáře S1 a S2 na mobilní šířce 360 px
(simulováno v Chromu). Vytvořil také screenshoty ve složce `tests/` a návrh tabulky výsledků.

Výsledky jsem průběžně kontroloval a schvaloval. Nalezené chyby jsme zatím neopravovali,
jen je zapsali do tabulky. Responzivitu testoval Dave, ta se tu neřešila.

### Prompty

```
Proveď testy webu podle zadání: 1. validita HTML (W3C validátor), 2. Lighthouse
(výkon, přístupnost, best practices, SEO), 3. kontrast barev, 4. ovládání klávesnicí,
6. scénář S1 – osobní program, 7. scénář S2 – nalezení stánku. Screenshoty ulož do
složky tests/ a výsledky zapiš do tabulky v progress-03.md. Pracuj ve vlastní branchi.
```

```
Než cokoli změníš nebo nahraješ, nech mě všechno zkontrolovat. Drž se zadání,
nic si nevymýšlej, a když ti něco nebude jasné, zeptej se.
```

```
Až budeš dělat screenshoty, jeden mi nejdřív ukaž, ať vím, jestli jsou v pořádku.
```

```
Než budeme pokračovat, vysvětli mi, jak bych jednu ze stránek s chybou zkontroloval
ve validátoru sám ručně.
```

```
Chyby zatím neopravuj, jen je zapiš.
```

```
V textu nad tabulkou oprav jméno na Matouš a větu uprav tak, aby byla pravdivá.
```

```
Do Prompts/Hala.md doplň, že byl Claude použit k automatizaci části testů.
```
