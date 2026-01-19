const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  createBookmark,
  getBookmarks,
  updateBookmark,
  deleteBookmark
} = require("../controllers/bookmarkController");

router.use(auth);
router.post("/", createBookmark);
router.get("/", getBookmarks);
router.put("/:id", updateBookmark);
router.delete("/:id", deleteBookmark);

module.exports = router;
