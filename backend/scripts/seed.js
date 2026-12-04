require("dotenv").config({ path: __dirname + "/../../.env" });

const fs = require("fs");
const mongoose = require("mongoose");
const Mozi = require("../models/Mozi");
const Film = require("../models/Film");
const Hely = require("../models/Hely");

function beolvas(fajlnev) {
    const sorok = fs.readFileSync(__dirname + "/../data/" + fajlnev, "utf8").split(/\r?\n/);
    const fejlec = sorok[0].split("\t");
    const eredmeny = [];
    for (let i = 1; i < sorok.length; i++) {
        if (sorok[i].trim() === "") continue;
        const mezok = sorok[i].split("\t");
        const sor = {};
        for (let j = 0; j < fejlec.length; j++) {
            let ertek = (mezok[j] || "").trim();
            if (ertek.startsWith('"') && ertek.endsWith('"')) {
                ertek = ertek.slice(1, -1);
                ertek = ertek.replace(/; /g, ", ");
                ertek = ertek.replace(/;$/, "");
            }
            sor[fejlec[j]] = ertek;
        }
        eredmeny.push(sor);
    }
    return eredmeny;
}

async function seed() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB is connected.");

    await Hely.deleteMany({});
    await Film.deleteMany({});
    await Mozi.deleteMany({});

    const mozik = beolvas("mozi.txt").map(m => ({
        moziazon: Number(m.moziazon),
        mozinev: m.mozinev,
        irszam: Number(m.irszam),
        cim: m.cim,
        telefon: m.telefon
    }));
    const mentettMozik = await Mozi.insertMany(mozik);

    const filmek = beolvas("film.txt").map(f => ({
        fkod: Number(f.fkod),
        filmcim: f.filmcim,
        szines: f.szines === "-1",
        szinkron: f.szinkron,
        szarmazas: f.szarmazas,
        mufaj: f.mufaj,
        hossz: Number(f.hossz)
    }));
    const mentettFilmek = await Film.insertMany(filmek);

    const moziId = {};
    mentettMozik.forEach(m => { moziId[m.moziazon] = m._id; });
    const filmId = {};
    mentettFilmek.forEach(f => { filmId[f.fkod] = f._id; });

    const helyek = beolvas("hely.txt").map(h => ({
        fkod: Number(h.fkod),
        moziazon: Number(h.moziazon),
        film: filmId[h.fkod],
        mozi: moziId[h.moziazon]
    }));
    await Hely.insertMany(helyek);

    console.log("Mozik: " + await Mozi.countDocuments());
    console.log("Filmek: " + await Film.countDocuments());
    console.log("Helyek: " + await Hely.countDocuments());
    await mongoose.disconnect();
}

seed().catch(err => {
    console.error("Seed error:", err.message);
    process.exit(1);
});