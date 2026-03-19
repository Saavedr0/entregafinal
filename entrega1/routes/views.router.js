const express = require("express")
const Product = require("../models/Product")
const Cart = require("../models/Cart")

const router = express.Router()

router.get("/products", async (req, res) => {

    let { page = 1 } = req.query

    const result = await Product.paginate({}, { page, limit: 5, lean: true })

    res.render("products", {
        products: result.docs,
        page: result.page,
        totalPages: result.totalPages,
        hasPrevPage: result.hasPrevPage,
        hasNextPage: result.hasNextPage,
        prevPage: result.prevPage,
        nextPage: result.nextPage
    })
})

router.get("/products/:pid", async (req, res) => {

    try {
        const product = await Product.findById(req.params.pid).lean()

        if (!product) {
            return res.status(404).send("Producto no encontrado")
        }

        res.render("productDetail", { product })

    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get("/carts/:cid", async (req, res) => {

    try {
        const cart = await Cart.findById(req.params.cid)
            .populate("products.product")
            .lean()

        if (!cart) {
            return res.status(404).send("Carrito no encontrado")
        }

        res.render("cart", { cart })

    } catch (error) {
        res.status(500).send(error.message)
    }
})

module.exports = router