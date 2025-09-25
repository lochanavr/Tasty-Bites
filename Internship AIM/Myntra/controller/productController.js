const Product = require("../models/productSchema");
const express = require("express");
const mongoose = require("mongoose");


const createProduct = async (req, res) => {
    try {
        const {productId,name, description, brand, category, price,
            discount, final_price, sizes, colors, ratings,
            count, tags, isActive } = req.body;

        const alreadyExists = await Product.findOne({ name: name });
        if (alreadyExists) {
            console.log("message: Product already exists", alreadyExists);
            return res.json({ message: "Product already exists with this name" });
        }

        const newProduct = await Product.create(req.body);
        return res.json({ result: newProduct, message: "Product Created successfully" });

    } catch (error) {
        console.error("Error in creating product ", error);
        return res.status(500).json({ message: "Internal Server error" });
    }
};

const getProduct = async (req, res) => {
    try {
        const id = req.params.id;

        if (id) {
            const product = await Product.findById({_id:id, isDeleted: false });
            if (!product)
                return res.json({
                    message: "No Product found"
                });
            return res.json({ result: product, message: "Product fetched Successfully" });
        }

        const allProduct = await Product.find();
        return res.json({ result: allProduct, message: "All products fetched successfully" });
    } catch (error) {
        console.error("Error fetching Products:", error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

/*const updateProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const {productId, name, description, brand, category, price,discount, final_price, sizes, colors, ratings,count, tags, isActive } = req.body;

        const product = await Product.findOne({_id:id, isDeleted: false});
        if (!product)
            return res.json({ message: "Product not found" });

        const updateProduct = {};
        if (productId) updateProduct.productId = productId;
        if (name) updateProduct.name = name;
        if (description) updateProduct.description = description;
        if (brand) updateProduct.brand = brand;
        if (category) updateProduct.category = category;
        if (price) updateProduct.price = price;
        if (discount) updateProduct.discount = discount;
        if (final_price) updateProduct.final_price = final_price;
        if (sizes) updateProduct.sizes = sizes;
        if (colors) updateProduct.colors = colors;
        if (ratings) updateProduct.ratings = ratings;
        if (count) updateProduct.count = count;
        if (tags) updateProduct.tags = tags;
        if (isActive) updateProduct.isActive = isActive;

        const updated = await Product.findByIdAndUpdate({ _id: id }, updateProduct);
        return res.json({ result: updated, message: "Product updated successfully" });
    } catch (error) {
        console.error("Error updating Product:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};*/

const updateProduct = async (req, res) => {
    try {
        const id = req.params.id;

        const data = req.body;

        const product = await Product.findOne({ _id: id, isDeleted: false });
        if (!product) {
            return res.json({ message: "Product not found" });
        }

        const updated = await Product.findByIdAndUpdate(
            id,
            { $set: data },
            { new: true }
        );

        return res.json({ result: updated, message: "Product updated successfully" });
    } catch (error) {
        console.error("Error updating Product:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;

        const product = await Product.findOne({_id: id, isDeleted: false});
        if (!product)
            return res.json({ message: "Product ID not found" });

        product.isDeleted = true;
        await product.save();
        return res.json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error("Error deleting task:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


module.exports = {
    createProduct,
    getProduct,
    updateProduct,
    deleteProduct
};