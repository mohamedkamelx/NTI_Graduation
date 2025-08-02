const express = require('express');
const jwt = require('jsonwebtoken');
const { User } = require('../models/Schema');
const userRouter = express.Router();
const bcrypt = require('bcryptjs');
const { authenticateToken } = require('../middleware/authentication');
const JWT_SECRET = process.env.JWT_SECRET;

userRouter.post('/register', async (req, res) => {
  const {username,password} = req.body
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashedPassword });
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    res.status(400).json({ error: `${err}` });
  }
  res.send('register service');
});

userRouter.post('/login', async (req, res) => {
  const {username,password} = req.body
  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: 'Invalid username or password' });
    }   
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {   
      return res.status(400).json({ message: 'Invalid username or password' });
    } 
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({ token, user: { _id: user._id, username: user.username, profileImg: user.profileImg } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  } 
  res.send('login service');
});
  


userRouter.get('/', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }
    
    return res.send(user);
  } catch (error) {
    console.error('Profile fetch error:', error);
    if (!res.headersSent) {
      return res.status(500).send({ message: 'Server error fetching profile' });
    }
  }
});

module.exports = userRouter;