const { Post, User, Comment } = require("../models");
const { Sequelize } = require("sequelize");
exports.createPost = async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.json(post);
};
exports.deletePost = async (req, res) => {
  const post = await Post.findByPk(req.params.postId);

  if (!post || post.userId !== req.body.userId) {
    return res.status(403).json({ message: "Not allowed" });
  }

  await post.destroy();
  res.json({ message: "Post deleted" });
};
exports.getDetails = async (req, res) => {
  const posts = await Post.findAll({
    attributes: ["id", "title"],
    include: [
      { model: User, attributes: ["id", "name"] },
      { model: Comment, attributes: ["id", "content"] }
    ]
  });

  res.json(posts);
};
exports.commentCount = async (req, res) => {
  const posts = await Post.findAll({
    attributes: [
      "id",
      "title",
      [Sequelize.fn("COUNT", Sequelize.col("Comments.id")), "commentsCount"]
    ],
    include: [{ model: Comment, attributes: [] }],
    group: ["Post.id"]
  });

  res.json(posts);
};