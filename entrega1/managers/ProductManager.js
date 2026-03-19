const Product = require("../models/Product")

class ProductManager {

    async getProducts(filter = {}) {
        return await Product.find(filter)
    }

    async getProductById(id){
        return await Product.findById(id)
    }

    async addProduct(product){
        return await Product.create(product)
    }

    async updateProduct(id, updatedData){
        return await Product.findByIdAndUpdate(id, updatedData, { new: true })
    }

    async deleteProduct(id){
        return await Product.findByIdAndDelete(id)
    }
}

module.exports = ProductManager