const mongoose = require("mongoose");
const Mozi = require("../models/Mozi");
const Hely = require("../models/Hely");

function ellenoriz(adatok) {
    const hibak = [];
    if (adatok.mozinev.length < 2) {
        hibak.push("A mozi neve legalább 2 karakter legyen.");
    }
    if (!/^[0-9]{4}$/.test(adatok.irszam)) {
        hibak.push("Az irányítószám 4 számjegy legyen.");
    }
    if (adatok.cim === "") {
        hibak.push("A cím megadása kötelező.");
    }
    return hibak;
}

function urlapAdatok(body) {
    return {
        mozinev: (body.mozinev || "").trim(),
        irszam: (body.irszam || "").trim(),
        cim: (body.cim || "").trim(),
        telefon: (body.telefon || "").trim()
    };
}

async function keres(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return null;
    }
    return await Mozi.findById(id);
}

exports.lista = async (req, res) => {
    const mozik = await Mozi.find().sort({ mozinev: 1 });
    res.render("mozik", { title: "Mozik kezelése", mozik: mozik });
};

exports.ujGet = (req, res) => {
    res.render("mozi-form", {
        title: "Új mozi",
        mozi: { mozinev: "", irszam: "", cim: "", telefon: "" },
        action: "/admin/mozik/uj",
        hibak: []
    });
};

exports.ujPost = async (req, res) => {
    const adatok = urlapAdatok(req.body);
    const hibak = ellenoriz(adatok);
    if (hibak.length > 0) {
        return res.status(400).render("mozi-form", {
            title: "Új mozi",
            mozi: adatok,
            action: "/admin/mozik/uj",
            hibak: hibak
        });
    }

    // uj azonosito: a legnagyobb + 1
    const utolso = await Mozi.findOne().sort({ moziazon: -1 });
    let ujAzon = 1;
    if (utolso) {
        ujAzon = utolso.moziazon + 1;
    }

    await Mozi.create({
        moziazon: ujAzon,
        mozinev: adatok.mozinev,
        irszam: Number(adatok.irszam),
        cim: adatok.cim,
        telefon: adatok.telefon
    });
    req.session.flash = { type: "success", text: "A mozi felvéve: " + adatok.mozinev };
    res.redirect("/admin/mozik");
};

exports.szerkesztGet = async (req, res) => {
    const mozi = await keres(req.params.id);
    if (!mozi) {
        req.session.flash = { type: "warning", text: "Nincs ilyen mozi." };
        return res.redirect("/admin/mozik");
    }
    res.render("mozi-form", {
        title: "Mozi szerkesztése",
        mozi: mozi,
        action: "/admin/mozik/" + mozi._id + "/szerkeszt",
        hibak: []
    });
};

exports.szerkesztPost = async (req, res) => {
    const mozi = await keres(req.params.id);
    if (!mozi) {
        req.session.flash = { type: "warning", text: "Nincs ilyen mozi." };
        return res.redirect("/admin/mozik");
    }

    const adatok = urlapAdatok(req.body);
    const hibak = ellenoriz(adatok);
    if (hibak.length > 0) {
        return res.status(400).render("mozi-form", {
            title: "Mozi szerkesztése",
            mozi: adatok,
            action: "/admin/mozik/" + mozi._id + "/szerkeszt",
            hibak: hibak
        });
    }

    mozi.mozinev = adatok.mozinev;
    mozi.irszam = Number(adatok.irszam);
    mozi.cim = adatok.cim;
    mozi.telefon = adatok.telefon;
    await mozi.save();
    req.session.flash = { type: "success", text: "A mozi adatai mentve." };
    res.redirect("/admin/mozik");
};

exports.torol = async (req, res) => {
    const mozi = await keres(req.params.id);
    if (!mozi) {
        req.session.flash = { type: "warning", text: "Nincs ilyen mozi." };
        return res.redirect("/admin/mozik");
    }
    // a vetitesei is torlodnek, kulonben az adatbazis oldalon hibas sorok lennenek
    await Hely.deleteMany({ moziazon: mozi.moziazon });
    await Mozi.deleteOne({ _id: mozi._id });
    req.session.flash = { type: "success", text: "A mozi törölve: " + mozi.mozinev };
    res.redirect("/admin/mozik");
};
