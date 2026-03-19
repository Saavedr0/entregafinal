const socket = io()

const form = document.getElementById("productForm")
const productList = document.getElementById("productList")

form.addEventListener("submit",(e)=>{

    e.preventDefault()

    const data = {
        title: form.title.value,
        price: form.price.value
    }

    socket.emit("newProduct", data)

})

socket.on("updateProducts",(data)=>{

    const li = document.createElement("li")
    li.innerText = data.title + " - $" + data.price

    productList.appendChild(li)

})