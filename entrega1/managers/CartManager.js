const Cart = require("../models/Cart")

class CartManager {

    async addCart(){
        return await Cart.create({ products: [] })
    }

    async getCartById(cid){
        return await Cart.findById(cid).populate("products.product")
    }

    async addProductToCart(cid, pid){

        const cart = await Cart.findById(cid)

        const productIndex = cart.products.findIndex(p => p.product == pid)

        if(productIndex !== -1){
            cart.products[productIndex].quantity++
        } else {
            cart.products.push({ product: pid, quantity: 1 })
        }

        await cart.save()
    }

    async deleteProductFromCart(cid, pid){

        const cart = await Cart.findById(cid)

        cart.products = cart.products.filter(p => p.product != pid)

        await cart.save()
    }

    async clearCart(cid){

        const cart = await Cart.findById(cid)

        cart.products = []

        await cart.save()
    }
}

module.exports = CartManager