const router = require("express").Router();

const { signup, login } = require("../controller/authController.js");

router.post("/register", signup);
router.post("/login", login);

module.exports = router;
