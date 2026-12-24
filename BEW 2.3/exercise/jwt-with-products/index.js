const express = require("express")
const user_routes = require("./routes/user_routes")
const product_routes = require("./routes/product_routes")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()
const PORT = 3000

app.use("/user", user_routes)
app.use("/product", product_routes)

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`)
        })
    })
    .catch(err => console.log(err))