const bcrypt = require("bcrypt");
const User = require("../models/User");

const fail = (req, res, path, text) => {
    req.session.flash = { type: "danger", text };
    res.redirect(path);
};

const validateRegistration = ({ username, password, password2 }) => {
    if (!username || username.length < 3 || username.length > 20) {
        return "A felhasználónév 3-20 karakter hosszú legyen.";
    }
    if (!/^[a-zA-Z0-9_.]+$/.test(username)) {
        return "A felhasználónévben csak betű, szám, pont és aláhúzás lehet.";
    }
    if (!password || password.length < 6) {
        return "A jelszó legalább 6 karakter legyen.";
    }
    if (password !== password2) {
        return "A két jelszó nem egyezik.";
    }
    return null;
};

exports.registerGet = (req, res) => {
    res.render("register", { title: "Regisztráció" });
};

exports.registerPost = async (req, res) => {
    const username = (req.body.username || "").trim();
    const { password, password2 } = req.body;

    const error = validateRegistration({ username, password, password2 });
    if (error) {
        return fail(req, res, "/register", error);
    }
    if (await User.exists({ username })) {
        return fail(req, res, "/register", "Ez a felhasználónév már foglalt.");
    }

    const hash = await bcrypt.hash(password, 10);
    await User.create({ username, password: hash, role: "user" });
    req.session.flash = { type: "success", text: "Sikeres regisztráció, most már bejelentkezhetsz." };
    res.redirect("/login");
};

exports.loginGet = (req, res) => {
    res.render("login", { title: "Bejelentkezés" });
};

exports.loginPost = async (req, res, next) => {
    const username = (req.body.username || "").trim();
    const user = await User.findOne({ username });
    const ok = user && await bcrypt.compare(req.body.password || "", user.password);
    if (!ok) {
        return fail(req, res, "/login", "Hibás felhasználónév vagy jelszó.");
    }

    req.session.regenerate(err => {
        if (err) {
            return next(err);
        }
        req.session.user = { id: user._id, username: user.username, role: user.role };
        req.session.flash = { type: "success", text: `Üdv, ${user.username}!` };
        res.redirect("/");
    });
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.redirect("/");
    });
};
