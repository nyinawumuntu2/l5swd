const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// CREATE (Register)
exports.register = async (req, res) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
    const newUser = new User({ username: req.body.username, password: hashedPassword, role: req.body.role });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// Login Logic
exports.login = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) return res.status(400).json('User not found');
    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(400).json('Wrong password');
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.status(200).json({ token, role: user.role, username: user.username });
  } catch (err) { res.status(500).json({ error: err.message }); }
};