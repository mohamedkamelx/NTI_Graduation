const express = require("express");
const myroute = express.Router();


const userRouter = require('./routes/auth');
const postRouter = require('./routes/posts');
const reactionRouter = require('./routes/reactions');

myroute.use('/users', userRouter);
myroute.use('/posts', postRouter);
myroute.use('/react', reactionRouter);

module.exports = myroute;