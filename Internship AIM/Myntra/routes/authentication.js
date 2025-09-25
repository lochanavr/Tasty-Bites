const express = require("express");
const router = express.Router();
const authentication = require("../controller/authentication");
const { verifytoken } = require("../middleware/authentication");

router.post("/register", authentication.register);

module.exports = router;