const mongoose = require("mongoose");
const { Schema } = mongoose;

const productSchema = new mongoose.Schema(
    {
        productId: {
            type: String,
            required: true,
            unique: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        brand: {
            type: String,
            required: true,
        },

        category: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },

        price: {
            type: Number,
            default: 0
        },

        discount: {
            type: Number,
            default: 0
        },

        final_price: {
            type: Number,
            required: true,
        },

        sizes: [
            {
                size: { type: String },
                stock: { type: Number, default: 0 },
            },
        ],

        colors: [
            {
                name: String,
                hex: String,
                images: [String],
            },
        ],

        ratings: {
            average: {
                type: Number,
                default: 0
            },

            count: {
                type: Number,
                default: 0
            },
        },
            tags: [String],

            isActive: {
                type: Boolean,
                default: true
            },

        isDeleted: {
            type: Boolean,
            default: false
            }
        },
    { timestamps: true });

const Product = mongoose.model("Product", productSchema);
module.exports = Product;