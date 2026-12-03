# Moziműsor – Web-programozás II gyakorlat beadandó (NodeJS)

Szerver oldali webalkalmazás NodeJS-ben (Express, EJS, Mongoose), a **Moziműsor** adatbázis alapján.
Tárhely: Render.com, adatbázis: MongoDB Atlas.

## Készítők

| Név | Neptun kód | GitHub |
| --- | --- | --- |
| Soltész-Kéri Gábor János | D0345Y | sollabong |
| Marton Tamás | S70LPH | TumzunAGozi |

## Jelenlegi állapot

A kiindulópont a gyakorlat **Autentikáció** fejezetének megoldása:

- regisztráció, bejelentkezés, kijelentkezés (bcrypt jelszó hash)
- szerepkörök: látogató, regisztrált felhasználó (`user`), `admin`
- munkamenetek tárolása MongoDB-ben (`connect-mongo`)

## Futtatás helyben

```bash
npm install
cp .env.example .env
npm start
```

A `.env` fájlban meg kell adni:

- `MONGO_URI` – a MongoDB kapcsolati sztring (helyi vagy Atlas)
- `SESSION_SECRET` – tetszőleges titkos szöveg

Az alkalmazás a `PORT` környezeti változón indul, alapértelmezetten: http://localhost:3000

## Útvonalak

| Útvonal | Leírás | Ki látja |
| --- | --- | --- |
| `/` | Főoldal | mindenki |
| `/register` | Regisztráció | mindenki |
| `/login` | Bejelentkezés | mindenki |
| `/logout` | Kijelentkezés | bejelentkezett |
| `/user` | Felhasználói oldal | bejelentkezett |
| `/admin` | Admin oldal | admin |
