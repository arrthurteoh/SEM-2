const {Schema, model} = require("mongoose")


const BlogSchema = new Schema({
    title: String,
    author: {
        type: String,
        required: true
    },
    content: String,
    comments: [{
        type: Schema.Types.ObjectId,
        ref: "Comment",
    }]
})
 BlogSchema.pre("save", function(next){
    console.log("A new blog post is about to be saved")
    next()
 })

 BlogSchema.post("save", function(next){
    console.log("A new blog post HAS BEEN saved")
    next()
 })
 

const Blog = model("Blog", BlogSchema)

module.exports = Blog