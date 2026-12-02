# Sprout Pal felhasználói dokumentáció

A Sprout Pal egy böngészőben futó virtuális háziállat-játék Tamagotchi-stílusban. Válassz háziállatot, tartsd jóllakottan, boldogan, kipihenten és tisztán, gyűjts csillagokat, és oldj fel új ruhákat a gardróbban.

## Az alkalmazás ismertetése

- Három választható háziállat: Pip, a róka, Tung Tung Tung Sahur és Ember, a sárkány.
- A háziállat állapota valós időben változik, akkor is, amikor az alkalmazás nincs megnyitva.
- A felület angolul és kínaiul érhető el; magyar felület jelenleg nincs.
- A játék teljesen a böngészőben menti az állást, fiók és internetkapcsolat nélkül.
- A játékmenetet minijátékok, zuhanyoztatás, öltöztetés és csillaggyűjtés teszi változatossá.

## Rendszerkövetelmények

A játék futtatásához modern böngészőre van szükség, például Chrome, Edge, Firefox vagy Safari használható.

Fejlesztői indításhoz szükséges:

- Node.js LTS
- npm

A betűtípusok letöltéséhez az első betöltéskor internetkapcsolat szükséges.

## Telepítés és indítás

A projekt könyvtárában futtasd:

```sh
npm install
npm run dev
```

Ezután nyisd meg a terminálban megjelenő helyi címet. Vite alatt ez általában:

```text
http://localhost:5173
```

### Éles build készítése

```sh
npm run build
```

A kész állományok a `dist` könyvtárba kerülnek.

### Típusellenőrzés

A projekt TypeScriptben készült. A típusok ellenőrzése:

```sh
npm run typecheck
```

Az `npm run build` is lefuttatja ezt az ellenőrzést.

### Éles build helyi ellenőrzése

```sh
npm run preview
```

## Első lépések

1. Indítsd el az alkalmazást.
2. Válassz egy háziállatot a három lehetőség közül.
3. Ha szeretnéd, a nyelvváltó gombbal válts angol és kínai felület között.
4. A főképernyőn figyeld a háziállat igényeit, és használd a gondoskodási gombokat.
5. Gyűjts csillagokat, majd költsd el azokat a gardróbban.

## A felület részei

### Home

A Home képernyő a játék központi nézete. Itt látható:

- a háziállat,
- a beszédbuborékban megjelenő aktuális üzenet,
- az összegyűlt csillagok száma,
- a négy igényjelző sáv,
- a gondoskodási gombok,
- a gardrób gyorsgombja.

A háziállatra koppintva vagy kattintva megölelheted. Tung Tung Tung Sahur csak akkor viszonozza az ölelést, ha megfelelően jóllakott és boldog.

### Closet

A Closet a gardrób. Itt lehet:

- megnézni az aktuális csillagmennyiséget,
- szűrni a ruhadarabokat testrész szerint,
- felpróbálni és levenni kiegészítőket,
- feloldott ruhákat viselni,
- megnézni, hány csillag szükséges az egyes zárolt darabokhoz.

Egy testrészen egyszerre csak egy kiegészítő viselhető. Ha például új fejre való tárgyat választasz, az lecseréli az előzőt.

### Me

A Me képernyőn látható:

- a háziállat profilja,
- a csillagok száma,
- a háziállat kora,
- a feloldott ruhák aránya,
- a nyelvváltó gomb,
- a háziállatcserét indító gomb.

## A háziállat igényei

A négy igény 0 és 100 közötti értékkel rendelkezik. Ha egy érték nagyon alacsony, a sáv pirosra vált, és a háziállat jelzi, hogy mire van szüksége.

| Igény | Mit jelent | Hogyan csökken vagy változik | Hogyan javítható |
| --- | --- | --- | --- |
| Food | Jóllakottság | Ébren gyorsabban csökken, alvás közben lassabban | Feed gomb |
| Fun | Boldogság és szórakozás | Alvás közben nem csökken, ébren igen | Play gomb és Block Drop játék |
| Energy | Energia és kipihentség | Ébren csökken | Sleep gombbal alvás közben töltődik |
| Clean | Tisztaság | Idővel csökken, a kupacok felgyorsítják a csökkenést | Wash gomb és zuhanyozás |

Ha a Food érték 0-ra csökken, és 30 percig nem adsz ennivalót, a háziállat meghal.

## Gondoskodási műveletek

### Feed

A Feed gomb megnöveli a jóllakottságot. Ha a háziállat már majdnem tele van, nem eszik tovább. Sikeres etetésért csillagot kapsz, ha az etetés ténylegesen segített az állapotán.

### Play

A Play gomb elindítja a Block Drop minijátékot. A játék után a háziállat boldogabb lesz, de energiát is használ. Ha nagyon fáradt, nem tud játszani.

### Sleep és Wake up

A Sleep gomb elaltatja a háziállatot. Alvás közben:

- az energia visszatöltődik,
- a jóllakottság lassabban csökken,
- a szórakozás nem csökken,
- a játék képernyő éjszakai megvilágítást kap.

Ha az energia teljesen feltöltődött, a háziállat magától felébred. Korábban is felébresztheted a Wake up gombbal.

### Wash

A Wash gomb megnyitja a zuhanyoztató nézetet. Mozgasd az egeret vagy az ujjadat a képernyőn, hogy a zuhanyfejet a foltok fölé irányítsd. Minden szennyeződést el kell távolítani. Ha a háziállat teljesen tiszta lett, a zuhany automatikusan véget ér, és a tisztaság 100-as értékre áll.

A zuhanyozást a bezárás gombbal bármikor megszakíthatod, de így nem kapod meg a teljes tisztítás előnyeit.

### Kupacok

Ébrenlét közben időnként kupacok jelennek meg a szobában. A kupacok felgyorsítják a tisztaság csökkenését. Csak a Wash művelet teljes befejezése távolítja el őket.

## Block Drop minijáték

A Play gomb egy leesőblokkos minijátékot nyit. Célod, hogy a leeső alakzatokat teljes sorokká rendezd. Minden teljes sor eltűnik, és minden eltüntetett sor csillagot ér.

A játék fokozatosan gyorsul a lerakott alakzatok és a törölt sorok számának növekedésével.

### Vezérlés

| Művelet | Billentyűk | Érintés vagy egér |
| --- | --- | --- |
| Mozgás balra | Balra nyíl vagy `A` | Balra gomb |
| Mozgás jobbra | Jobbra nyíl vagy `D` | Jobbra gomb |
| Forgatás | Felfelé nyíl vagy `W` | Forgatás gomb |
| Gyorsabb leereszkedés | Lefelé nyíl vagy `S` | Lefelé gomb |
| Azonnali leejtés | Szóköz | Zuhanás gomb |

A Quit gombbal kiléphetsz a minijátékból. Az addig törölt sorok után járó csillagokat és a játékból származó hatásokat ilyenkor is megkapod.

## Csillagok és ruhák

Csillagot szerezhetsz:

- eredményes etetéssel,
- teljes zuhanyozással,
- a Block Drop játékban törölt sorokkal.

A ruhadarabok csillagokkal oldhatók fel. Az alapdarabok ingyenesek, a ritkább darabok egyre több csillagot igényelnek.

| Ruhadarab | Hely | Szükséges csillagok |
| --- | --- | ---: |
| Bow | Fej | 0 |
| Glasses | Arc | 0 |
| Scarf | Nyak | 0 |
| Witch hat | Fej | 3 |
| Backpack | Hát | 5 |
| Shades | Arc | 8 |
| Flower | Fej | 10 |
| Crown | Fej | 15 |
| Medal | Nyak | 20 |

Ha egy zárolt ruhára kattintasz, az alkalmazás megmutatja, hány csillag kell a feloldásához.

## Alvás, idő múlása és háttérben eltelt idő

Az alkalmazás másodpercenként frissíti a háziállat állapotát. Ha bezárod a böngészőt vagy a lapot, a háziállat állapota nem áll le: a következő megnyitáskor a program kiszámolja, mennyi idő telt el, és ennek megfelelően módosítja az értékeket.

Ez azt jelenti, hogy egy hosszabb távollét során a háziállat éhezhet, fáradhat vagy koszos lehet. Ha nagyon sokáig nem eteted meg, elpusztulhat.

## A háziállat halála és új háziállat

Ha a Food érték 30 percen keresztül 0 marad, a háziállat meghal. Ekkor a sírnál és a képernyőn megjelenik, hogy mennyi ideig élt.

A Choose a new pet gombbal új háziállatot választhatsz. Új háziállat választásakor a csillagok és a ruhafeloldások megmaradnak, de az új háziállat állapota alaphelyzetből indul.

A Me képernyő Change pet gombja szintén visszavisz a háziállatválasztó képernyőre.

## Nyelvválasztás

Az alkalmazás az első indításkor a böngésző nyelvét veszi alapul. Ha a böngésző kínai nyelvet használ, a felület kínaiul nyílik meg, egyébként angolul.

A nyelvet két helyen válthatod:

- a háziállatválasztó képernyőn,
- a Me lapon.

A nyelvválasztás mentésre kerül a többi játékadattal együtt.

## Mentés és adatkezelés

A Sprout Pal a játék állását a böngésző helyi tárhelyében, a `localStorage` szolgáltatásban menti. Ennek következményei:

- a mentés ugyanabban a böngészőben és ugyanazon a készüléken marad meg,
- nincs felhőszinkron és nincs felhasználói fiók,
- más böngészőben vagy más készüléken a mentés nem jelenik meg,
- a böngészőadatok törlése a játékmentést is törölheti,
- privát vagy inkognitó módban a mentés nem feltétlenül marad meg az ablak bezárása után.

Az alkalmazás nem küldi el a játékállást külső szerverre.

## Mentés törlése

A játéknak nincs külön teljes visszaállító gombja. Ha teljesen új állást szeretnél, töröld az oldalhoz tartozó helyi tárhelyet vagy webhelyadatokat a böngésző beállításaiban.

Általános útmutató:

1. Nyisd meg az oldalt a böngészőben.
2. Keresd meg a böngésző webhelyadat- vagy fejlesztői beállításait.
3. Töröld az oldalhoz tartozó helyi tárhelyet.
4. Frissítsd az oldalt.

A lépések böngészőnként eltérhetnek.

## Hibaelhárítás

### Az alkalmazás nem indul fejlesztői módban

Ellenőrizd, hogy:

- a megfelelő könyvtárban állsz,
- futtattad az `npm install` parancsot,
- telepítve van a Node.js és az npm,
- a 5173-as portot nem használja más program.

Ha a port foglalt, a Vite általában másik szabad portot kínál, és kiírja azt a terminálba.

### Az oldal betölt, de a mentés eltűnik

Ennek gyakori okai:

- privát vagy inkognitó böngészőablakot használsz,
- a böngésző letiltja a helyi tárhelyet,
- automatikus webhelyadat-törlés van beállítva,
- másik böngészőt vagy másik eszközt használsz.

### A háziállat hirtelen nagyon koszos vagy éhes lett

Ez nem hiba. Az alkalmazás a bezárás vagy inaktivitás alatt eltelt időt is beszámítja a következő megnyitáskor.

### A háziállat nem akar játszani

Ha az Energy értéke nagyon alacsony, előbb aludnia kell. Altasd el, és várd meg, amíg kipiheni magát.

### Tung Tung Tung Sahur nem viszonozza az ölelést

Ez a karakter sajátossága. Előbb gondoskodj arról, hogy jóllakott és boldog legyen, utána próbáld újra.
