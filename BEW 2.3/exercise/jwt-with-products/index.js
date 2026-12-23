const express = require("express")
const user_route = require("./routes/user_route")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()
const PORT = 3000

app.use("/user", user_route)

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`)
        })
    })
    .catch(err => console.log(err))