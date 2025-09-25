const express = require("express");
const router = express.Router();
const { createUser, getUser, updateUser, deleteUser } = require("../controller/userController");

router.post("/user", createUser);
router.get("/user", getUser);
router.get("/users/:id", getUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

module.exports = router;