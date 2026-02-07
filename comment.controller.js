const { Comment, User, Post } = require("../models");
const { Op } = require("sequelize");

exports.bulkCreate = async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: "Provide an array of comments" });
    }

    const comments = await Comment.bulkCreate(req.body);
    res.json(comments);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateComment = async (req, res) => {
  try {
    const { userId, content } = req.body;
    const comment = await Comment.findByPk(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.userId !== userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    comment.content = content;
    await comment.save();

    res.json(comment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.findOrCreate = async (req, res) => {
  try {
    const [comment, created] = await Comment.findOrCreate({
      where: {
        content: req.body.content,
        userId: req.body.userId,
        postId: req.body.postId
      }
    });

    res.json({ comment, created });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.search = async (req, res) => {
  try {
    const { word } = req.query;

    if (!word) {
      return res.status(400).json({ message: "Search word is required" });
    }

    const result = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });

    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.newest = async (req, res) => {
  try {
    const comments = await Comment.findAll({
      where: { postId: req.params.postId },
      order: [["createdAt", "DESC"]],
      limit: 3
    });

    res.json(comments);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.details = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id, {
      include: [
        { model: User, attributes: ["id", "name", "email"] },
        { model: Post, attributes: ["id", "title"] }
      ]
    });

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    res.json(comment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
