const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
    {
        order: {
            type: Schema.Types.ObjectId,
            ref: "Order",
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        method: {
            type: String,
            enum: ["COD", "UPI", "Card", "NetBanking"],
            required: true
        },
        status: {
            type: String,
            enum: ["pending", "success", "failed"],
            default: "pending"
        },
    },
        {
            timestamps: true,
        });


const Payment = mongoose.model("Payment", paymentSchema);
module.exports = Payment;