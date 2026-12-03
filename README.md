# Moziműsor

Web-programozás II gyakorlat beadandó. Szerver oldali webalkalmazás NodeJS-ben (Express + EJS + Mongoose),
a Moziműsor adatbázisra építve. Az oldal a Render.com-on fut, az adatbázis MongoDB Atlasban van.

Élő oldal: https://webprogramozas-2-gyakorlat-nodejs.onrender.com

Készítők:

- Soltész-Kéri Gábor János (D0345Y) - GitHub: sollabong
- Marton Tamás (S70LPH) - GitHub: TumzunAGozi

## Mappaszerkezet

Egy Express alkalmazás, szerver oldali rendereléssel (EJS), de a kódot szétválasztottuk:

```
backend/
  app.js          Express app, session, útvonalak bekötése
  config/         adatbázis kapcsolat
  controllers/    oldalak logikája
  middleware/     jogosultság ellenőrzés
  models/         Mongoose modellek
  routes/         útvonalak
  scripts/        seed és admin létrehozó script
  data/           a Moziműsor adatfájljai
frontend/
  views/          EJS sablonok (partials: fejléc, lábléc, üzenetek)
  public/         CSS, JS, képek
```

A `package.json` a gyökérben van, az `npm start` a `backend/app.js`-t indítja.

## Kiindulás

A gyakorlat Autentikáció fejezetének megoldásából indultunk: regisztráció, bejelentkezés, kijelentkezés
bcrypt-tel hashelt jelszóval, `user` és `admin` szerepkör, a sessionök a MongoDB-ben tárolódnak (connect-mongo).

## Téma

[Start Bootstrap - Creative](https://startbootstrap.com/theme/creative) (Bootstrap 5, MIT licenc).
A lefordított CSS a `frontend/public/css/styles.css`, a saját módosítások (piros színvilág, aloldalak elrendezése)
a `frontend/public/css/custom.css`-ben vannak, hogy a téma fájlját ne kelljen átírni.
A navbar a főoldalon átlátszó, az aloldalakon fehér, ezt a `frontend/public/js/scripts.js` állítja.

A képek az Unsplash-ről vannak (ingyenes Unsplash licenc), a `frontend/public/img` mappában:

- háttérkép (`mozi-hatter.jpg`): https://images.unsplash.com/photo-1489599849927-2ee91cede3ba
- galéria (`galeria/`): photo-1440404653325-ab127d49abc1, photo-1478720568477-152d9b164e26,
  photo-1517604931442-7e0c8ed2963c, photo-1536440136628-849c177e76a1, photo-1585647347483-22b66260dfff,
  photo-1595769816263-9b910be24d5f (mind `https://images.unsplash.com/` alatt)

## Főoldal

A téma felépítését követi: teljes képernyős fejléc, piros "Miről szól az oldal?" sáv, statisztikák, képgaléria,
a menüpontok rövid bemutatása, végül a legtöbb filmet vetítő 5 mozi.

A számok és a top lista élőben jönnek az adatbázisból (`backend/controllers/mainController.js`):
a darabszámok `countDocuments()` / `distinct()` hívásokkal, a top mozik egy aggregációval
(a `helyek` csoportosítása mozinként, majd `$lookup` a `mozik` kollekcióra). A lekérdezések `Promise.all`-lal
párhuzamosan futnak.

Minden oldal alján ott vannak a készítők nevei és Neptun kódjai (`frontend/views/partials/footer.ejs`).

## Adatbázis

A Moziműsor adatbázis 3 táblája, Mongoose modellekkel:

- `Mozi` (`mozik` kollekció): moziazon, mozinev, irszam, cim, telefon
- `Film` (`filmek` kollekció): fkod, filmcim, szines, szinkron, szarmazas, mufaj, hossz
- `Hely` (`helyek` kollekció): fkod, moziazon, valamint `film` és `mozi` hivatkozás

A `Hely` köti össze a filmeket a mozikkal (melyik moziban melyik filmet adják), a hivatkozások miatt
`populate()`-tel le lehet kérdezni.

### Adatok importálása

Az eredeti tabulátorral tagolt fájlok UTF-8-ra konvertálva a `backend/data/` mappában vannak. Importálás:

```
npm run seed
```

A `backend/scripts/seed.js` kiüríti a 3 kollekciót és újratölti őket (42 mozi, 154 film, 355 hely).
Az eredeti `szines` mező Accessből jött (-1 / 0), ebből `true` / `false` lett.

## Futtatás helyben

```
npm install
cp .env.example .env
npm start
```

A `.env`-be a `MONGO_URI` (MongoDB kapcsolati sztring) és a `SESSION_SECRET` kell.
Alapból a 3000-es porton indul, ez a `PORT` változóval átírható.

## Telepítés

- MongoDB Atlas: ingyenes M0 cluster, `mozimusor` adatbázis. A Network Access-ben a 0.0.0.0/0 engedélyezve van,
  különben a Render nem éri el.
- Render.com: Web Service a GitHub repóból (`main` branch), Free csomag, Frankfurt.
  Build: `npm install`, Start: `npm start`, környezeti változók: `MONGO_URI`, `SESSION_SECRET`.
- A `main`-re pusholva a Render magától újratelepít.

## Kapcsolat

A `/kapcsolat` oldalon bárki küldhet üzenetet (név, e-mail, tárgy, üzenet). Bejelentkezve a név előre ki van töltve.
Az üzenetek a `Message` modellen keresztül az `uzenetek` kollekcióba kerülnek, a küldés idejét a Mongoose
`timestamps` opciója menti (`createdAt`). Ha bejelentkezett felhasználó küldte, a `user` mezőben ott a hivatkozása.

A validáció szerver oldali (`backend/controllers/contactController.js`):

- név: 2-50 karakter
- e-mail: formailag helyes cím
- tárgy: 3-100 karakter
- üzenet: 10-1000 karakter

Az űrlapon `novalidate` van, hogy a böngésző ne fogja meg előre, így tényleg a szerver ellenőriz.
Hiba esetén az oldal 400-as státusszal újra megjelenik a beírt adatokkal, a hibás mezők alatt a hibaüzenettel.

## Szerepkörök

Három szint van: látogató (nincs bejelentkezve), regisztrált felhasználó (`user`) és `admin`.
A menü szerepkör szerint jelenik meg (`frontend/views/partials/header.ejs`), de a védelem a szerveren van,
a `backend/middleware/auth.js`-ben:

- `isLoggedIn` - csak bejelentkezve (pl. Profil, később Üzenetek)
- `isAdmin` - csak adminnak (később CRUD)
- `isGuest` - bejelentkezve a login és a regisztráció oldal nem érhető el

Regisztrációkor mindig `user` szerepkör jön létre. Admint scripttel lehet létrehozni
(ha már létezik ilyen nevű felhasználó, adminná teszi és átírja a jelszavát):

```
npm run create-admin -- <felhasznalonev> <jelszo>
```

A regisztráció szerver oldalon ellenőrzi az adatokat: felhasználónév 3-20 karakter (betű, szám, pont, aláhúzás),
jelszó legalább 6 karakter, a két jelszónak egyeznie kell, a név nem lehet foglalt.
Bejelentkezéskor új session id-t kap a felhasználó (`req.session.regenerate`).

## Oldalak

- `/` - főoldal (mindenki)
- `/register`, `/login` - regisztráció, bejelentkezés (csak látogató)
- `/kapcsolat` - kapcsolat űrlap (mindenki)
- `/profil` - saját adatok (bejelentkezett felhasználó)
- `/logout` - kijelentkezés
