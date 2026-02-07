const { User } = require("../models");
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = User.build({ name, email, password });
    await user.save();

    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
exports.upsertUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (user) {
      await user.update(req.body, { validate: false });
      return res.json(user);
    }

    const newUser = await User.create(
      { ...req.body, id },
      { validate: false }
    );

    res.json(newUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
exports.findByEmail = async (req, res) => {
  const user = await User.findOne({
    where: { email: req.query.email }
  });

  res.json(user);
};
exports.getUser = async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ["role"] }
  });

  res.json(user);
};