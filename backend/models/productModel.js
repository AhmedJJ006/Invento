const mongoose = require("mongoose")

const productSchema = mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId, required: true, ref: "User",},
    name: {type: String, required: [true, "Please add a name"], trim: true },
    sku: {type: String, required: true, default: "SKU", trim: true,},
    category: {type: String, required: [true, "Please add a category" ], default: "SKU", trim: true,},
    quantity: {type: String, required: [true, "Please add a quantity" ], default: "SKU", trim: true,},
    price: {type: String, required: [true, "Please add a price" ], default: "SKU", trim: true,},
    description: {type: String, required: [true, "Please add a description" ], default: "SKU", trim: true,},
    image: {type: Object, default: {}},
}, {
    timestamps: true, 
})

const Product = mongoose.model("Product", productSchema);
module.exports = Product 