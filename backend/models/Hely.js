const mongoose = require("mongoose");
const helySchema = new mongoose.Schema({
    fkod: { type: Number, required: true },
    moziazon: { type: Number, required: true },
    film: { type: mongoose.Schema.Types.ObjectId, ref: "Film" },
    mozi: { type: mongoose.Schema.Types.ObjectId, ref: "Mozi" }
});
module.exports = mongoose.model("Hely", helySchema, "helyek");
