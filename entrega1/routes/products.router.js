const express = require("express")
const Product = require("../models/Product")

const router = express.Router()

router.get("/", async (req, res) => {

    try {

        let { limit = 10, page = 1, sort, query } = req.query

        limit = parseInt(limit)
        page = parseInt(page)

        let filter = {}

        if (query) {
            filter = {
                $or: [
                    { category: query },
                    { status: query === "true" }
                ]
            }
        }

        let sortOption = {}

        if (sort === "asc") {
            sortOption = { price: 1 }
        } else if (sort === "desc") {
            sortOption = { price: -1 }
        }

        const result = await Product.paginate(filter, {
            page,
            limit,
            sort: sortOption,
            lean: true
        })

        const baseUrl = "http://localhost:8080/api/products"

        res.send({
            status: "success",
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage 
                ? `${baseUrl}?page=${result.prevPage}` 
                : null,
            nextLink: result.hasNextPage 
                ? `${baseUrl}?page=${result.nextPage}` 
                : null
        })

    } catch (error) {
        res.status(500).send({
            status: "error",
            error: error.message
        })
    }
})


router.get("/:pid", async (req, res) => {

    try {

        const { pid } = req.params

        const product = await Product.findById(pid)

        if (!product) {
            return res.status(404).send("Producto no encontrado")
        }

        res.send(product)

    } catch (error) {
        res.status(500).send(error.message)
    }
})


router.post("/", async (req, res) => {

    try {

        const newProduct = await Product.create(req.body)

        res.send(newProduct)

    } catch (error) {
        res.status(500).send(error.message)
    }
})


router.put("/:pid", async (req, res) => {

    try {

        const { pid } = req.params

        const updated = await Product.findByIdAndUpdate(pid, req.body, { new: true })

        res.send(updated)

    } catch (error) {
        res.status(500).send(error.message)
    }
})


router.delete("/:pid", async (req, res) => {

    try {

        const { pid } = req.params

        await Product.findByIdAndDelete(pid)

        res.send("Producto eliminado")

    } catch (error) {
        res.status(500).send(error.message)
    }
})

module.exports = router