// The long way
// const mongoose = require("mongoose")
// const { Schema, model } = mongoose;

// The shorter way - 1 line
const { Schema, model } = require("mongoose")

const blogSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    lowercase: true,
  },
  published: {
    type: Boolean,
    default: false,
  },
  author: {
    type: String,
    required: true,
  },
  content: String,
  tags: [String], // you can still just specify data type if you do not plan to use more advanced validation
  createdAt: {
    type: Date,
    default: () => Date.now(),
    immutable: true,
  },
  updatedAt: Date,
  comments: [
    {
      user: String,
      content: String,
      votes: Number,
    },
  ],
});

blogSchema.pre('save', async function(){
  this.updatedAt = Date.now();
})

const Blog = model('Blog', blogSchema);
module.exports = Blog;

// // Another way you can see these kind of codes
// const mongoose = require("mongoose")
// // Sometimes, people will write their codes like this
// const blogSchema = new mongoose.Schema({
//   title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }]
// });

// // Take note that i use "mongoose.model" here, so the one on top you should use...
// const Blog = model('Blog', blogSchema);
// module.exports = Blog;