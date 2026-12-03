const mongoose = require("mongoose");
const moziSchema = new mongoose.Schema({
    moziazon: { type: Number, required: true, unique: true },
    mozinev: { type: String, required: true },
    irszam: Number,
    cim: String,
    telefon: String
});
module.exports = mongoose.model("Mozi", moziSchema, "mozik");
