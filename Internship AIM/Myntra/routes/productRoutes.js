const express = require("express");
const router = express.Router();
const { createProduct, getProduct, updateProduct, deleteProduct } = require("../controller/productController");

router.post("/product", createProduct);

router.get("/product", getProduct);
router.get("/product/:id", getProduct);

router.put("/products/:id", updateProduct);

router.delete("/product/:id", deleteProduct);

module.exports = router;