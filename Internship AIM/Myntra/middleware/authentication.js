const jwt = require("jsonwebtoken");
const authenticate = require("../models/authentication");

require("dotenv").config;

exports.verifyToken = async (req, res, next) => {

    let token = req.header("Authorization");
    if (!token) {
        return res.json({ message: "Unauthorized request" });
    }

    try {
        const token = authHeader.split(' ')[1]

        if (token == "null" || !token) {
            return res.json({ message: "Access Denied" });
        }
        console.log("access denied");

        let verifyToken = jwt.verify(token, process.env.JWT_SECRET);
        if (!verifyToken) {
            return res.json({ message: "error, Access Denied" });
        }

        req.createuser = verifyToken;
        next();
    } catch (error) {
        console.log("error", error);
        return res.json({ message: "error, access denied" })
    }
}