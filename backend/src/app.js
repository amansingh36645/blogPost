const express = require("express");
const connectDB = require("./db/db");
const blogModel = require("./models/blog.models");
const multer = require("multer")
const cors = require("cors")

connectDB();
const app = express();

//MIDDLEWARE
app.use(express.json());
app.use(cors());
const upload = multer({Storage: multer.memoryStorage()})


// POST API
app.post("/post", upload.single("name"), async (req, res) => {
  
  const name = req.body.name
  const title = req.body.title
  const paragraph = req.body.paragraph

   const post = await blogModel.create({
    name: name,
    title: title,
    paragraph: paragraph,
  });

  res.status(201).json({
    msg:"blog added seccessfully",
    post
  })
});

//GET API
app.get("/feed", async (req,res) => {
  const feed = await blogModel.find()
  res.status(200).json({
    msg:"fetch blog",
    feed
  })
})

module.exports = app;
