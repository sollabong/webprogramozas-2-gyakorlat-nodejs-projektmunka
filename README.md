# Moziműsor

Web-programozás II gyakorlat beadandó. Szerver oldali webalkalmazás NodeJS-ben (Express + EJS + Mongoose),
a Moziműsor adatbázisra építve. Az oldal a Render.com-on fut, az adatbázis MongoDB Atlasban van.

Élő oldal: https://webprogramozas-2-gyakorlat-nodejs.onrender.com

Készítők:

- Soltész-Kéri Gábor János (D0345Y) - GitHub: sollabong
- Marton Tamás (S70LPH) - GitHub: TumzunAGozi

## Kiindulás

A gyakorlat Autentikáció fejezetének megoldásából indultunk: regisztráció, bejelentkezés, kijelentkezés
bcrypt-tel hashelt jelszóval, `user` és `admin` szerepkör, a sessionök a MongoDB-ben tárolódnak (connect-mongo).

## Téma

[Start Bootstrap - Creative](https://startbootstrap.com/theme/creative) (Bootstrap 5, MIT licenc).
A lefordított CSS a `public/css/styles.css`, a saját módosítások (piros színvilág, aloldalak elrendezése)
a `public/css/custom.css`-ben vannak, hogy a téma fájlját ne kelljen átírni.
A navbar a főoldalon átlátszó, az aloldalakon fehér, ezt a `public/js/scripts.js` állítja.

A főoldali háttérkép az Unsplash-ről van (ingyenes Unsplash licenc):
https://images.unsplash.com/photo-1489599849927-2ee91cede3ba

Minden oldal alján ott vannak a készítők nevei és Neptun kódjai (`views/partials/footer.ejs`).

## Adatbázis

A Moziműsor adatbázis 3 táblája, Mongoose modellekkel:

- `Mozi` (`mozik` kollekció): moziazon, mozinev, irszam, cim, telefon
- `Film` (`filmek` kollekció): fkod, filmcim, szines, szinkron, szarmazas, mufaj, hossz
- `Hely` (`helyek` kollekció): fkod, moziazon, valamint `film` és `mozi` hivatkozás

A `Hely` köti össze a filmeket a mozikkal (melyik moziban melyik filmet adják), a hivatkozások miatt
`populate()`-tel le lehet kérdezni.

### Adatok importálása

Az eredeti tabulátorral tagolt fájlok UTF-8-ra konvertálva a `data/` mappában vannak. Importálás:

```
npm run seed
```

A `seed.js` kiüríti a 3 kollekciót és újratölti őket (42 mozi, 154 film, 355 hely).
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

## Szerepkörök

Három szint van: látogató (nincs bejelentkezve), regisztrált felhasználó (`user`) és `admin`.
A menü szerepkör szerint jelenik meg (`views/partials/header.ejs`), de a védelem a szerveren van,
a `middleware/auth.js`-ben:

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
- `/profil` - saját adatok (bejelentkezett felhasználó)
- `/logout` - kijelentkezés
