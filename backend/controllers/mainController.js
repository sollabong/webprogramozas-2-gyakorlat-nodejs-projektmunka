const Mozi = require("../models/Mozi");
const Film = require("../models/Film");
const Hely = require("../models/Hely");

const topMozik = (limit) => Hely.aggregate([
    { $group: { _id: "$mozi", filmekSzama: { $sum: 1 } } },
    { $sort: { filmekSzama: -1 } },
    { $limit: limit },
    { $lookup: { from: "mozik", localField: "_id", foreignField: "_id", as: "mozi" } },
    { $unwind: "$mozi" },
    { $project: { _id: 0, mozinev: "$mozi.mozinev", cim: "$mozi.cim", filmekSzama: 1 } }
]);

exports.homeIndex = async (req, res) => {
    const [moziDb, filmDb, vetitesDb, mufajok, top] = await Promise.all([
        Mozi.countDocuments(),
        Film.countDocuments(),
        Hely.countDocuments(),
        Film.distinct("mufaj", { mufaj: { $ne: "" } }),
        topMozik(5)
    ]);

    res.render("home", {
        title: "Főoldal",
        stats: { moziDb, filmDb, vetitesDb, mufajDb: mufajok.length },
        topMozik: top
    });
};

exports.profileIndex = (req, res) => {
    res.render("profile", { title: "Profil" });
};
