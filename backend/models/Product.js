 const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    sku: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    quantity: {
        type: Number,
        default: 0
    },

    costPrice: {
        type: Number
    },

    sellingPrice: {
        type: Number
    },

    lowStockThreshold: {
        type: Number,
        default: 5
    }

}, { timestamps: true });

module.exports = mongoose.model("Product", ProductSchema);