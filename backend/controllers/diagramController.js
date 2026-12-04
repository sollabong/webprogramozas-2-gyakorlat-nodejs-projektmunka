const Mozi = require("../models/Mozi");
const Film = require("../models/Film");
const Hely = require("../models/Hely");

exports.diagramIndex = async (req, res) => {
    const filmek = await Film.find();
    const mozik = await Mozi.find();
    const helyek = await Hely.find();

    // filmek mufajonkent
    const mufajok = {};
    for (let i = 0; i < filmek.length; i++) {
        let mufaj = filmek[i].mufaj;
        if (!mufaj) {
            mufaj = "nincs megadva";
        }
        if (mufajok[mufaj]) {
            mufajok[mufaj]++;
        } else {
            mufajok[mufaj] = 1;
        }
    }

    const mufajLista = [];
    for (const nev in mufajok) {
        mufajLista.push({ nev: nev, db: mufajok[nev] });
    }
    mufajLista.sort((a, b) => b.db - a.db);

    // szinkronos / feliratos
    let szinkronos = 0;
    let feliratos = 0;
    let egyeb = 0;
    for (let i = 0; i < filmek.length; i++) {
        if (filmek[i].szinkron == "mb") {
            szinkronos++;
        } else if (filmek[i].szinkron == "fel") {
            feliratos++;
        } else {
            egyeb++;
        }
    }

    // top 10 mozi
    const moziFilmek = {};
    for (let i = 0; i < helyek.length; i++) {
        const azon = helyek[i].moziazon;
        if (moziFilmek[azon]) {
            moziFilmek[azon]++;
        } else {
            moziFilmek[azon] = 1;
        }
    }
    const moziLista = [];
    for (let i = 0; i < mozik.length; i++) {
        moziLista.push({
            nev: mozik[i].mozinev,
            db: moziFilmek[mozik[i].moziazon] || 0
        });
    }
    moziLista.sort((a, b) => b.db - a.db);
    const top10 = moziLista.slice(0, 10);

    res.render("diagram", {
        title: "Diagram",
        mufajNevek: mufajLista.map(m => m.nev),
        mufajDb: mufajLista.map(m => m.db),
        szinkron: [szinkronos, feliratos, egyeb],
        topMoziNevek: top10.map(m => m.nev),
        topMoziDb: top10.map(m => m.db)
    });
};
