const mongoose = require("mongoose");
const filmSchema = new mongoose.Schema({
    fkod: { type: Number, required: true, unique: true },
    filmcim: { type: String, required: true },
    szines: { type: Boolean, default: true },
    szinkron: String,
    szarmazas: String,
    mufaj: String,
    hossz: Number
});
module.exports = mongoose.model("Film", filmSchema, "filmek");
