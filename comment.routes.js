const express = require("express");
const router = express.Router();

const commentController = require("../controllers/comment.controller");

router.post("/", commentController.bulkCreate);
router.patch("/:commentId", commentController.updateComment);
router.post("/find-or-create", commentController.findOrCreate);
router.get("/search", commentController.search);
router.get("/newest/:postId", commentController.newest);
router.get("/details/:id", commentController.details);

module.exports = router;