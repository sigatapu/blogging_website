const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    image: { type: String }, // store uploaded file name
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
