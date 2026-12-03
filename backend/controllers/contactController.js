const Message = require("../models/Message");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (body) => ({
    name: (body.name || "").trim(),
    email: (body.email || "").trim(),
    subject: (body.subject || "").trim(),
    text: (body.text || "").trim()
});

const validate = ({ name, email, subject, text }) => {
    const errors = {};
    if (name.length < 2 || name.length > 50) {
        errors.name = "A név 2-50 karakter legyn.";
    }
    if (!EMAIL_REGEX.test(email)) {
        errors.email = "Adj meg egy érvényes e-mail címet.";
    }
    if (subject.length < 3 || subject.length > 100) {
        errors.subject = "A tárgy 3-100 karakter legyn.";
    }
    if (text.length < 10 || text.length > 1000) {
        errors.text = "Az üzenet 10-1000 karakter legyn.";
    }
    return errors;
};

const renderForm = (res, values, errors = {}) => {
    res.render("contact", { title: "Kapcsolat", values, errors });
};

exports.contactGet = (req, res) => {
    const name = req.session.user ? req.session.user.username : "";
    renderForm(res, { name, email: "", subject: "", text: "" });
};

exports.contactPost = async (req, res) => {
    const values = clean(req.body);
    const errors = validate(values);

    if (Object.keys(errors).length > 0) {
        res.status(400);
        return renderForm(res, values, errors);
    }

    await Message.create({
        ...values,
        user: req.session.user ? req.session.user.id : null
    });

    req.session.flash = { type: "success", text: "Köszönjük, az üzenetedet megkaptuk!" };
    res.redirect("/kapcsolat");
};
