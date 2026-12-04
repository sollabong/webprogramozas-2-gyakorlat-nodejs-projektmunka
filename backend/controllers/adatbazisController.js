const Mozi = require("../models/Mozi");
const Film = require("../models/Film");
const Hely = require("../models/Hely");

exports.adatbazisIndex = async (req, res) => {
    const filmek = await Film.find().sort({ filmcim: 1 });
    const mozik = await Mozi.find().sort({ mozinev: 1 });
    const helyek = await Hely.find().populate("film").populate("mozi");

    const filmMozikSzama = {};
    const moziFilmekSzama = {};
    for (let i = 0; i < helyek.length; i++) {
        const fkod = helyek[i].fkod;
        const moziazon = helyek[i].moziazon;
        if (filmMozikSzama[fkod]) {
            filmMozikSzama[fkod]++;
        } else {
            filmMozikSzama[fkod] = 1;
        }
        if (moziFilmekSzama[moziazon]) {
            moziFilmekSzama[moziazon]++;
        } else {
            moziFilmekSzama[moziazon] = 1;
        }
    }

    helyek.sort((a, b) => a.film.filmcim.localeCompare(b.film.filmcim, "hu"));

    res.render("adatbazis", {
        title: "Adatbázis",
        filmek: filmek,
        mozik: mozik,
        helyek: helyek,
        filmMozikSzama: filmMozikSzama,
        moziFilmekSzama: moziFilmekSzama
    });
};
