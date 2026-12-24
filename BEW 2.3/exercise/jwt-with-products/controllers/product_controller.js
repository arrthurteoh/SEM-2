const mongoose = require("mongoose")
const Product = require("../models/Product")

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id)

exports.allProducts = async (req, res) => {
    try {
        res.json(await Product.find())
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch products", error: err.message })
    }
}

exports.getProductById = async (req, res) => {
    const { id } = req.params
    if (!isValidObjectId(id)) {
        return res.status(400).json({ message: "Invalid product ID" })
    }

    try {
        const product = await Product.findById(id)
        if (!product) {
            return res.status(404).json({ message: "Product not found" })
        }
        res.json(product)
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch product", error: err.message })
    }
}

// POST /products
exports.createProduct = async (req, res) => {
    const { name, description, price, category, inStock, imageUrl } = req.body

    const errors = []
    if (typeof name !== "string" || name.trim().length === 0) {
        errors.push("name is required and must be non-empty")
    }
    if (typeof price !== "number" || Number.isNaN(price) || price <= 0) {
        errors.push("price is required and must be a positive number")
    }
    if (errors.length > 0) {
        return res.status(400).json({ message: "Validation failed", errors })
    }

    try {
        const product = await Product.create({
            name: name.trim(),
            description,
            price,
            category,
            inStock,
            imageUrl,
        })
        res.status(201).json(product)
    } catch (err) {
        if (err.name === "ValidationError") {
            return res.status(400).json({ message: "Validation failed", error: err.message })
        }
        res.status(500).json({ message: "Failed to create product", error: err.message })
    }
}

// PATCH /products/:id
exports.updateProduct = async (req, res) => {
    const { id } = req.params
    if (!isValidObjectId(id)) {
        return res.status(400).json({ message: "Invalid product ID" })
    }

    const updates = {}
    const allowedFields = ["name", "description", "price", "category", "inStock", "imageUrl"]

    for (const field of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(req.body, field)) {
            updates[field] = req.body[field]
        }
    }

    if (updates.name !== undefined && (typeof updates.name !== "string" || updates.name.trim().length === 0)) {
        return res.status(400).json({ message: "Validation failed", errors: ["name must be a non-empty string"] })
    }
    if (updates.name !== undefined) {
        updates.name = updates.name.trim()
    }
    if (updates.price !== undefined && (typeof updates.price !== "number" || Number.isNaN(updates.price) || updates.price <= 0)) {
        return res.status(400).json({ message: "Validation failed", errors: ["price must be a positive number"] })
    }

    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true, runValidators: true }
        )

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" })
        }

        res.json(updatedProduct)
    } catch (err) {
        if (err.name === "ValidationError") {
            return res.status(400).json({ message: "Validation failed", error: err.message })
        }
        res.status(500).json({ message: "Failed to update product", error: err.message })
    }
}

// DELETE /products/:id
exports.deleteProduct = async (req, res) => {
    const { id } = req.params
    if (!isValidObjectId(id)) {
        return res.status(400).json({ message: "Invalid product ID" })
    }

    try {
        const deletedProduct = await Product.findByIdAndDelete(id)
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" })
        }

        res.json({
            message: "Product deleted successfully",
            product: deletedProduct,
        })
    } catch (err) {
        res.status(500).json({ message: "Failed to delete product", error: err.message })
    }
}