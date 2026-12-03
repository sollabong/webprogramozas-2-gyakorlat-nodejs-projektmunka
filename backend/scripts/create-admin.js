const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../../.env"), quiet: true });
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const User = require("../models/User");

const [username, password] = process.argv.slice(2);

if (!username || !password) {
    console.log("Használat: npm run create-admin -- <felhasznalonev> <jelszo>");
    process.exit(1);
}

const run = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    const hash = await bcrypt.hash(password, 10);
    await User.findOneAndUpdate(
        { username },
        { username, password: hash, role: "admin" },
        { upsert: true }
    );
    console.log(`Admin felhasználó kész: ${username}`);
    await mongoose.disconnect();
};

run().catch(err => {
    console.error(err.message);
    process.exit(1);
});
