const express = require("express")
const Cart = require("../models/Cart")

const router = express.Router()

router.post("/", async (req, res) => {
    try {
        const newCart = await Cart.create({ products: [] })
        res.send(newCart)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get("/:cid", async (req, res) => {
    try {
        const cart = await Cart.findById(req.params.cid)
            .populate("products.product")

        if (!cart) {
            return res.status(404).send("Carrito no encontrado")
        }

        res.send(cart)

    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.post("/:cid/products/:pid", async (req, res) => {
    try {
        const { cid, pid } = req.params

        const cart = await Cart.findById(cid)

        const productInCart = cart.products.find(p => p.product.toString() === pid)

        if (productInCart) {
            productInCart.quantity++
        } else {
            cart.products.push({
                product: pid,
                quantity: 1
            })
        }

        await cart.save()

        res.send("Producto agregado al carrito")

    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.delete("/:cid/products/:pid", async (req, res) => {
    try {
        const { cid, pid } = req.params

        const cart = await Cart.findById(cid)

        cart.products = cart.products.filter(p => p.product.toString() !== pid)

        await cart.save()

        res.send("Producto eliminado del carrito")

    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.put("/:cid", async (req, res) => {
    try {
        const { cid } = req.params

        const cart = await Cart.findById(cid)

        cart.products = req.body

        await cart.save()

        res.send("Carrito actualizado")

    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.put("/:cid/products/:pid", async (req, res) => {
    try {
        const { cid, pid } = req.params
        const { quantity } = req.body

        const cart = await Cart.findById(cid)

        const product = cart.products.find(p => p.product.toString() === pid)

        if (product) {
            product.quantity = quantity
        }

        await cart.save()

        res.send("Cantidad actualizada")

    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.delete("/:cid", async (req, res) => {
    try {
        const cart = await Cart.findById(req.params.cid)

        cart.products = []

        await cart.save()

        res.send("Carrito vaciado")

    } catch (error) {
        res.status(500).send(error.message)
    }
})

module.exports = router