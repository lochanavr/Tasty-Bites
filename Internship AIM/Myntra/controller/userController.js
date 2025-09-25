const User = require("../models/userSchema");
const express = require("express");
const mongoose = require("mongoose");

const createUser = async (req, res) => {
    try {
        const { name, email, password, phone, address, wishlist, isDeleted } = req.body;
        console.log("running....................")
        console.log("email", email)
        const alreadyExists = await User.findOne({ email: email });
        if (alreadyExists) {
            console.log("message: User already exists", alreadyExists);
            return res.json({ message: "user already exists with this name" });
        }


        const newUser = await User.create(req.body);
        console.log('user----------', newUser)
        return res.json({ result: newUser, message: "User created successfully" });
    } catch (error) {
        console.log("Error in creating User", error);
        return res.status(500).json({ message: "Internal Server error" });
    }
};

const getUser = async (req, res) => {
    try {
        const id = req.params.id;

        if (id) {
            const user = await User.findById({ _id: id, isDeleted: false });
            if (!user)
                return res.json({
                    message: "No user found"
                });
            return res.json({ result: user, message: "User fetched successfully" });
        }

        const allUser = await User.find();
        return res.json({ result: allUser, message: "All user fetched successfully" });
    } catch (error) {
        console.error("Error in fetching category:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};


const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;

        const user = await User.findOne({ _id: id, isDeleted: false });
        console.log('data----------', user)
        if (!user) {
            return res.json({ message: "Id not found" });
        }

        const userUpdated = await User.findByIdAndUpdate(
            id,
            data,
            { new: true }
        );
        console.log('user----------', userUpdated)
        return res.json({ result: userUpdated, message: "User updated successfully" });
    } catch (error) {
        console.error("Error in fetching user:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;

        const user = await User.findOne({ _id: id, isDeleted: false })
        if (!user) {
            return res.status(404).json({ message: "User ID not found" });
        }

        user.isDeleted = true;
        await user.save();
        return res.json({ message: "User deleted successfully" })
    } catch (error) {
        console.error("Error in deleting user: ", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = {
    createUser,
    getUser,
    updateUser,
    deleteUser
}


