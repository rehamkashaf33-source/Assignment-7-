const express = require("express");
const router = express.Router();

const postController = require("../controllers/post.controller");

router.post("/", postController.createPost);
router.delete("/:postId", postController.deletePost);
router.get("/details", postController.getDetails);
router.get("/comment-count", postController.commentCount);

module.exports = router;