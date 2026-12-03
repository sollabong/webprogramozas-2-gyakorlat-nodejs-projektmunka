exports.homeIndex = (req, res) => {
    res.render("home", { title: "Főoldal" });
};

exports.profileIndex = (req, res) => {
    res.render("profile", { title: "Profil" });
};
