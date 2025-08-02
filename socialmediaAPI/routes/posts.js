const express = require('express');
const postRouter = express.Router();
const { User , Post, Like,Comment } = require('../models/Schema');

postRouter.use(require('../middleware/authentication').authenticateToken);


postRouter.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('userId', 'username profileImg')
      .sort({ createdAt: -1 }) 
      .lean();
    const processedPosts = await Promise.all(posts.map(async (post) => {
      const existingReaction = await Like.findOne({ 
        postId: post._id, 
        userId: req.user._id 
      });

      const comments = await Comment.find({ postId: post._id })
        .populate('userId', 'username profileImg')
        .sort({ createdAt: -1 })
        .lean();

      const likecount = await Like.countDocuments({ postId: post._id });

      return {
        ...post,
        isliked: existingReaction ? true : false,
        comments: comments,
        likecount: likecount,
        commentscount: comments.length,
      };
    }));

    console.log(`Returning ${processedPosts.length} posts`); // Debug log
    res.status(200).json(processedPosts);

  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ 
      message: 'Server error fetching posts',
      error: error.message 
    });
  }
});

postRouter.get('/:id', async (req, res) => {
  const { id } = req.params;

  const post = await Post.findById(id);
  if (!post) {  
    return res.status(404).json({ message: 'Post not found' });
  }   
  const existingReaction = await Like.findOne({ postId: id, userId: req.user._id });
  const comments = await Comment.find({ postId: id });
  post.isliked = existingReaction ? true : false;
  post.comments = comments;
  post.likecount = await Like.countDocuments({ postId: id });
  post.commentscount = post.comments.length;
  post.userId = req.user;
  res.status(200).json(post);
});

postRouter.post('/', async (req, res) => {
  const { text,post_image } = req.body;
  try {
    const post = await Post.create({
      text,
      post_image,
      userId: req.user._id
    });
    res.status(201).json(post);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ message: 'Server error creating post' });
  }
});

module.exports = postRouter;