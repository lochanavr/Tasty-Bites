const express = require("express");
const router = express.Router();
const { createCategory, getCategory, updateCategory, deleteCategory } = require("../controller/categoryController");

router.post("/category", createCategory);

router.get("/category", getCategory);
router.get("/category/:id", getCategory);

router.put("/category/:id", updateCategory);

router.delete("/category/del/:id", deleteCategory);

module.exports = router;