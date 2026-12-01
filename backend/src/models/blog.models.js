const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  name: String,
  title: String,
  paragraph: String,
});


const blogModel = mongoose.model("blog",blogSchema)

module.exports = blogModel