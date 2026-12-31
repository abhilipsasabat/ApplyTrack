const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const setAuthCookie = (res, token) => {
  res.cookie('applytrack_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
});

const register = async (req, res, next) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'Email is already registered' });
    }

    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
    });

    setAuthCookie(res, createToken(user._id));
    return res.status(201).json({ success: true, user: publicUser(user) });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email }).select('+password');
    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    setAuthCookie(res, createToken(user._id));
    return res.json({ success: true, user: publicUser(user) });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  res.clearCookie('applytrack_token');
  res.json({ success: true, message: 'Logged out successfully' });
};

const me = (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
};

module.exports = { register, login, logout, me };
