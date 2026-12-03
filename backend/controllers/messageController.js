const Message = require("../models/Message");

const dateFormat = new Intl.DateTimeFormat("hu-HU", {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone: "Europe/Budapest"
});

exports.messagesIndex = async (req, res) => {
    const messages = await Message.find()
        .sort({ createdAt: -1 })
        .populate("user", "username")
        .lean();

    messages.forEach(m => {
        m.sentAt = dateFormat.format(m.createdAt);
    });

    res.render("messages", { title: "Üzenetek", messages });
};
