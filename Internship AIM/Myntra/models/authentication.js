//const { String } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const authSchema = new Schema({
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    phone: { type: Number, required: true, unique: true },
    password: { type: String, required: true, unique: true },
    isDeleted: { type: Boolean, default: false },
},
    {
        timestamps: true
    }
);

