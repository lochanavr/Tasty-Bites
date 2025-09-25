const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        items: [
            {
                product: {
                    type: Schema.Types.ObjectId,
                    ref: "Product"
                },
                size: String,
                color: String,
                quantity: {
                    type: Number,
                    default: 1,
                },
            },
        ],
    }, {
                timestamps: true
});

const Cart = mongoose.model("Cart", cartSchema);
module.exports = Cart;