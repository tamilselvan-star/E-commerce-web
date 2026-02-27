const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use("/image", express.static("public/image"));

app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose.connect("mongodb://127.0.0.1:27017/localstore");

/* Product Schema */
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    image: String,
    category: String
});

const Product = mongoose.model("Product", productSchema);

app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

/* ADD PRODUCT */
app.post("/products", async (req, res) => {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json({ message: "Product Added" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});