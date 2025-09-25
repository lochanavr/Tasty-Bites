const auth = require("../models/authentication");
const express = require("express");
const mongoose = require("mongoose");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { config } = require("dotenv");
const { validate } = require("../models/authentication");
const salt = 10;
const dotenv = require("dotenv");
require("dotenv").config();
const privacyKey = process.env.JWT_SECRET;
const { verifyToken } = require("../middleware/authentication");



const register = async (req, res) => {
    try {
        console.log("running34............")
        const { name, email, password, phone } = req.body;
        console.log("name......", name)
        // const userExist = await authentication.findOne({ $or: [{ email: email }, { phone: phone }] });
        // console.log("userExist..........", userExist);

        // if (userExist) {
        //     console.log("---userexist", userExist);
        //     return res.status.json({ message: "email or Phone is already", exists });
        // }
        console.log("running2............")

        const hashedPassword = await bcryptjs.hash(password, salt);
        console.log("------hashed password----------", hashedPassword);
        req.body.password = hashedPassword;
        console.log("req.body.......", req.body)
        const createUser = await auth.create(req.body);
        return res.json({
            message: "User created successfully",
            // result: createUser
        });
    } catch (error) {
        console.log("Error");
    }
};


module.exports = {
    register
}


