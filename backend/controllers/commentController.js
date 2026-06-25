import Comment from '../models/Comment.model.js';
import Post from '../models/Post.model.js';


export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId })
      .populate('userId', 'name role')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    
    const comment = await Comment.create({
      text,
      postId: req.params.postId,
      userId: req.user._id
    });

    const populated = await comment.populate('userId', 'name role');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).populate('postId');
    
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    const isCommentOwner = comment.userId.toString() === req.user._id.toString();
    const isPostOwner = comment.postId.author.toString() === req.user._id.toString();

    
    if (!isCommentOwner && !isPostOwner) {
      return res.status(401).json({ message: 'Not authorized to delete this comment' });
    }

    await comment.deleteOne();
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};