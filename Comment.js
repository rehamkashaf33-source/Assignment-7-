const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/database");

class Comment extends Model {}

Comment.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  content: DataTypes.TEXT
}, {
  sequelize,
  modelName: "Comment"
});

module.exports = Comment;