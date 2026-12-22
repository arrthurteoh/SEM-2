const {Schema, model} = require("mongoose")

const courseSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    instructor: {
        type: Schema.Types.ObjectId,
        ref: "Instructor",
        required: true
    },
    startDate: Date,
    endDate: Date,
    subject: String,
    description: String,
    enrollmentCount: {
        type: Number,
        default: 0
    }
})
const Course = model("Course", courseSchema)
module.exports = Course