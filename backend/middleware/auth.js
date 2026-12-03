const isLoggedIn = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    req.session.flash = { type: "warning", text: "Az oldal megtekintéséhez jelentkezz be!" };
    res.redirect("/login");
};

const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === "admin") {
        return next();
    }
    req.session.flash = { type: "danger", text: "Ehhez az oldalhoz nincs jogosultságod." };
    res.redirect("/");
};

const isGuest = (req, res, next) => {
    if (!req.session.user) {
        return next();
    }
    res.redirect("/");
};

module.exports = { isLoggedIn, isAdmin, isGuest };
