const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");
const commentRoutes = require("./routes/comment.routes");

app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

const sequelize = require("./config/database");
require("./models");

sequelize.authenticate()
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

sequelize.sync();

app.listen(3000, () => {
  console.log("Server running on port 3000");
});