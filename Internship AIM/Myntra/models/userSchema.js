const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
        },
        address: [{
            label: String,
            street: String,
            city: String,
            state: String,
            pincode: String,
            country: {
                type: String,
                default: "India"
            },
        },
        ],
        wishlist: [{
            type: Schema.Types.ObjectId,
            ref: "Product"
        }],
         isDeleted: {
        type: Boolean,
        default: false
    },
    },
    {
        timestamps: true
    });

    const User = mongoose.model("User", userSchema);
    module.exports = User;