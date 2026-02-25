const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min:1
    }
}, {timestamps: true}
)

module.exports = mongoose.model("Product", productSchema);