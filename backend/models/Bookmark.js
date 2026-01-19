const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema({
  title: String,
  url: String,
  description: String,
  tags: [String],
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

bookmarkSchema.index({ title: "text", description: "text", tags: "text" });

module.exports = mongoose.model("Bookmark", bookmarkSchema);
