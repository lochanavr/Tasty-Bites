const Category = require("../models/categorySchema");
const express = require("express");
const mongoose = require("mongoose");


const createCategory = async (req, res) => {
    try {
        const { name, parent } = req.body;

        const alreadyExists = await Category.findOne({ name: name });
        if (alreadyExists) {
            console.log("message: Category already exists", alreadyExists);
            return res.json({ message: "Category already exists with this name" });
        }

        const newCategory = await Category.create(req.body);
        return res.json({ result: newCategory, message: "Category created successfully" });
    } catch (error) {
        console.error("Error in creating Category:", error);
        return res.status(500).json({ message: "Internal Server error" });
    }
};

const getCategory = async (req, res) => {
    try {
        const id = req.params.id;

        if (id) {
            const category = await Category.findById({_id: id, isDeleted: false});
            if (!category)
                return res.json({
                    message: "No Category found"
                });
            return res.json({ result: category, message: " Category fetched successfully" });
        }

        const allCategory = await Category.find();
        return res.json({ result: allCategory, message: "All category fetched successfully" });
    } catch (error) {
        console.error("Error in fetching category:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


const updateCategory = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, parent } = req.body;

        const category = await Category.findById({_id:id, isDeleted: false });
        if (!category)
            return res.json({ message: "Category not found" });

        const updateCategory = {};
        if (name) updateCategory.name = name;
        if (parent) updateCategory.parent = parent;

        const updated = await Category.findByIdAndUpdate({ _id: id }, updateCategory);
        return res.json({ result: updated, message: "Category updated successfully" });
    } catch (error) {
        console.log("Error in updating category:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const id = req.params.id;
console.log("id..................",id)
        const category = await Category.findOne({ _id: id,isDeleted: false});
        console.log("...................",category);
        if (!category) return res.json({ message: "Category ID not found" });

        category.isDeleted = true
        await category.save();
        return res.json({ message: "Category deleted successfully" }
            );
    } catch (error) {
        console.error("Error delete category: ", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

    module.exports = {
        createCategory,
        getCategory,
        updateCategory,
        deleteCategory
};