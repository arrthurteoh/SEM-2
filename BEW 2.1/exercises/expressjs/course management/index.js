const express = require("express")
const mongoose = require("mongoose")
const instructor_routes = require("./routes/instructor_routes")
const course_routes = require("./routes/course_routes")
require("dotenv").config()

const app = express()
const PORT = 3000

app.use('/instructor', instructor_routes)
app.use('/course', course_routes)

// app.post("/instructor", (req, res) => {
//     console.log(req.body)
//     res.json(req.body)
// })

mongoose
    .connect(process.env.MONGO_DB_URI)
    .then(() => {
    console.log("MongoDB Connected")
    app.listen(PORT, async () => {
        console.log(`Server is listening at http://localhost:${PORT}`)
    })
   })
   .catch((e) => console.log(e))