const Bookmark = require("../models/Bookmark");

exports.createBookmark = async (req, res) => {
  const bookmark = await Bookmark.create({
    ...req.body,
    user: req.user.id
  });
  res.json(bookmark);
};

exports.getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id });
    res.json(bookmarks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch bookmarks" });
  }
};

exports.updateBookmark = async (req, res) => {
  res.json(await Bookmark.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.deleteBookmark = async (req, res) => {
  await Bookmark.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};
