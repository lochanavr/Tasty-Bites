const mongoose = require("mongoose");
const { Schema } = mongoose;

const categorySchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
        },
        parent: {
            type: Schema.Types.ObjectId, ref: "Category"
        },
        isDeleted: {type: Boolean, default: false},
    },
        {
            timestamps: true
        }
);

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;