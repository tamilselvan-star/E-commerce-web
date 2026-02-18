const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Get all products
router.get("/", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// Add product
router.post("/", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
});
// Get products by category
router.get("/category/:name", async (req, res) => {
    const products = await Product.find({
        category: req.params.name
    });
    res.json(products);
});


module.exports = router;
