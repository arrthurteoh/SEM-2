const mongoose = require("mongoose")
const Blog = require("./models/Blog")

mongoose
.connect("mongodb+srv://yueze26t_db_user:9xb4LfTscikfrDiU@b19-arthur.3j5uwex.mongodb.net/mongoose-blog")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err))

const savedNewBlog = async () => {
    const article = new Blog({
    title: 'Awesome Post!',
    slug: 'awesome-post',
    published: true,
    content: 'This is the best post ever',
    tags: ['featured', 'announcement'],
})
await article.save();
}

const getAllBlog = async () => {
    const allArticles = await Blog.find({})
    console.log(allArticles)
}

const getFirstBlog = async () => {
    const firstArticle = await Blog.findOne({});
    console.log(firstArticle);
}

const getOneBlogById = async () => {
    const article = await Blog.findById("6b1a167a577ac6d6fd10747e")
    console.log(article)
}

const updateBlogById = async () => {
    const article = await Blog.findById("6b1a167a577ac6d6fd10747e")
    article.title = "The Most Awesomest Post!!";
    article.save()
    console.log(article)
}

// const deleteBlog = async () => {
//     const article = await Blog.findByIdAndDelete("6b1a12cf1e6d291f5febce34")
//     console.log(article);
// }

const deleteManyBlog = async() => {
    const blog = await Blog.deleteMany({ title: "Awesome Post"});
    console.log(blog);
}

const createErrorBlog = async () => {
    const errorBlog = new Blog({
        title: "abc123",
        slug: "This-Is-A-New-Post",
        author: "Morgan Freeman"
    })
    await errorBlog.save()
    console.log(errorBlog)
}

// createErrorBlog()
// deleteManyBlog()
// getFirstBlog()
// getAllBlog()
// savedNewBlog()