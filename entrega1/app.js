const express = require("express")
const { Server } = require("socket.io")
const http = require("http")
const handlebars = require("express-handlebars")

const viewsRouter = require("./routes/views.router")
const productsRouter = require("./routes/products.router")
const cartsRouter = require("./routes/carts.router")

const app = express()

const server = http.createServer(app)
const io = new Server(server)

const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://saavedro02_db_user:1234@cluster0.d219njz.mongodb.net/ecommerce")
    .then(()=> console.log("Mongo conectado"))
    .catch(err => console.log(err))

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.engine("handlebars", handlebars.engine())
app.set("view engine", "handlebars")
app.set("views", "./views")

app.use(express.static("./public"))

app.use("/", viewsRouter)
app.use("/api/products", productsRouter)
app.use("/api/carts", cartsRouter)

server.listen(8080, () => {
    console.log("Servidor escuchando en puerto 8080")
})

io.on("connection", (socket) => {

    console.log("cliente conectado")

    socket.on("newProduct", (data) => {
        console.log("nuevo producto", data)
        io.emit("updateProducts", data)
    })

})