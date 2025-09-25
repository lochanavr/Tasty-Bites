const mongoose = require("mongoose");


const orderSchema = new mongoose.Schema(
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
                quantity: Number,
                price: Number,
            },
        ],
        totalAmount: {
            type: Number,
            required: true
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed"],
            default: "pending",
        },
        orderStatus: {
            type: String,
            enum: ["processing", "shipped", "delivered", "cancelled"],
            default: "processing",
        },
        shippingAddress: {
            street: String,
            city: String,
            state: String,
            pincode: String,
            country: String,
        },
    },
    {
    timestamps: true
});

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
