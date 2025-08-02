// middleware/authentication.js
const jwt = require('jsonwebtoken');
const { User } = require('../models/Schema');

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    
    // Find user by ID from token
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: 'Invalid token - user not found' });
    }

    // Add user info to request object
    req.user = {
      _id: user._id,
      username: user.username,
      profileImg: user.profileImg
    };
    
    next();
  } catch (error) {
    console.error('Token verification error:', error);
    if (!res.headersSent) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
  }
};

module.exports = { authenticateToken };