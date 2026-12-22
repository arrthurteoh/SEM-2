const express = require("express")
const mongoose = require("mongoose")
const Blog = require("./models/Blog")
const Comment = require("./models/Comment")

const app = express()
const PORT = 3000

const getAllBlog = async () => {
    const blogPost = await Blog.findById("6b21ef57a6ae00a25cc2e71c").populate("comments")
    console.log(blogPost)
}

const saveNewBlogError = async () => {
    const newBlogWithError = new Blog({
        title: 123
    })
    newBlogWithError.save()
    .then(() => console.log("Blog post saved!"))
    .catch(e => console.log(e))
}

const findBlogWithError = async () => {
    try{
    const blogWithError = await Blog.findOne({ title: "Non-Existent Article"});
    console.log(blogWithError);
} catch(err){
    console.log(err);
}
};
mongoose
    .connect("mongodb+srv://yueze26t_db_user:9xb4LfTscikfrDiU@b19-arthur.3j5uwex.mongodb.net/mongoose_population")
    .then(() => {
    console.log("MongoDB Connected")
    app.listen(PORT, async () => {
        getAllBlog()
        saveNewBlogError()
        findBlogWithError()
        console.log(`Server is listening at http://localhost:${PORT}`)
    })
   })
   .catch((e) => console.log(e))