const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      username: name,
      email,
      password: hashed,
    });

    res.json({ msg: "User Registered", user });

  } catch (err) {
    res.status(400).json({ error: "User already exists" });
  }
};


exports.login = async (req, res) => {exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      username: name,
      email,
      password: hashed,
    });

    res.json({ msg: "User Registered", user });

  } catch (err) {
    res.status(400).json({ error: "User already exists" });
  }
};

  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password)))
    return res.status(401).json({ msg: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
};
