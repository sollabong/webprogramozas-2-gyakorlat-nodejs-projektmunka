const router = require("express").Router();
const main = require("../controllers/mainController");
const auth = require("../controllers/authController");
const contact = require("../controllers/contactController");
const messages = require("../controllers/messageController");
const adatbazis = require("../controllers/adatbazisController");
const diagram = require("../controllers/diagramController");
const mozi = require("../controllers/moziController");
const { isLoggedIn, isAdmin, isGuest } = require("../middleware/auth");

router.get("/", main.homeIndex);
router.get("/profil", isLoggedIn, main.profileIndex);
router.get("/adatbazis", adatbazis.adatbazisIndex);
router.get("/diagram", isLoggedIn, diagram.diagramIndex);

router.get("/kapcsolat", contact.contactGet);
router.post("/kapcsolat", contact.contactPost);
router.get("/uzenetek", isLoggedIn, messages.messagesIndex);

router.get("/admin/mozik", isLoggedIn, isAdmin, mozi.lista);
router.get("/admin/mozik/uj", isLoggedIn, isAdmin, mozi.ujGet);
router.post("/admin/mozik/uj", isLoggedIn, isAdmin, mozi.ujPost);
router.get("/admin/mozik/:id/szerkeszt", isLoggedIn, isAdmin, mozi.szerkesztGet);
router.post("/admin/mozik/:id/szerkeszt", isLoggedIn, isAdmin, mozi.szerkesztPost);
router.post("/admin/mozik/:id/torol", isLoggedIn, isAdmin, mozi.torol);

router.get("/register", isGuest, auth.registerGet);
router.post("/register", isGuest, auth.registerPost);
router.get("/login", isGuest, auth.loginGet);
router.post("/login", isGuest, auth.loginPost);
router.get("/logout", auth.logout);

module.exports = router;
