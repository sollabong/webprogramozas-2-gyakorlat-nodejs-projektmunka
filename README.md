# Moziműsor – Web-programozás II gyakorlat beadandó (NodeJS)

Szerver oldali webalkalmazás NodeJS-ben (Express, EJS, Mongoose), a **Moziműsor** adatbázis alapján.
Tárhely: Render.com, adatbázis: MongoDB Atlas.

**Élő oldal:** https://webprogramozas-2-gyakorlat-nodejs.onrender.com

## Telepítés (Render.com + MongoDB Atlas)

- **MongoDB Atlas:** ingyenes M0 cluster (AWS, `mozimusor` projekt), adatbázis neve: `mozimusor`.
  A Network Access listában a `0.0.0.0/0` engedélyezve van, hogy a Render is elérje.
- **Render.com:** Web Service a GitHub repóból (`main` branch), Free csomag, Frankfurt régió.
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Környezeti változók: `MONGO_URI`, `SESSION_SECRET`
- Minden push a `main` branchre automatikusan újratelepíti az oldalt.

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
