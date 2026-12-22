const {Schema, model} = require("mongoose")

const instructorSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    qualification: String,
    profile: String,
    coursesTaught: {
        type: Number,
        default: 0
    }
})
const Instructor = model("Instructor", instructorSchema)
module.exports = Instructor