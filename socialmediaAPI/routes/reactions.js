const express = require('express');
const reactionRouter = express.Router();
const { User , Post, Like ,Comment} = require('../models/Schema');

reactionRouter.use(require('../middleware/authentication').authenticateToken);

reactionRouter.post("/:id", async (req, res) => {
  const { id } = req.params;

  const post = await Post.findById(id);
  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const existingReaction = await Like.findOne({ postId: id, userId: req.user._id });
  if (existingReaction) {
    await Like.deleteOne({ postId: id, userId: req.user._id });
    return res.status(200).json({ message: 'unreacted' });
  }

  const newReaction = await Like.create({
    postId: id,
    userId: req.user._id
  });

  res.status(201).json(newReaction);

})

reactionRouter.post("/comment/:id", async (req, res) => {
  const { id } = req.params;   
  const { text } = req.body;
  const post = await Post.findById(id);
  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }
  const newComment = await Comment.create({
    postId: id,
    userId: req.user._id,
    text
  });
  res.status(201).json(newComment);
});

module.exports = reactionRouter;