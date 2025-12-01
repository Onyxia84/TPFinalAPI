const Comment = require('../models/Comment');

const getDealComments = async (req, res, next) => {
  try {
    const dealId = req.params.dealId;
    const comments = await Comment.find({ dealId })
      .sort({ createdAt: -1 })
      .populate('authorId', 'username');
    res.json(comments);
  } catch (err) {
    next(err);
  }
};

const addComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      content: req.body.content,
      dealId: req.params.dealId,
      authorId: req.user._id,
    });
    const populated = await comment.populate('authorId', 'username');
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
};

const updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Commentaire introuvable' });

    const isOwner = comment.authorId.toString() === req.user._id.toString();
    if (!isOwner) {
      return res.status(403).json({ message: 'Interdit' });
    }

    comment.content = req.body.content;
    await comment.save();
    const populated = await comment.populate('authorId', 'username');
    res.json(populated);
  } catch (err) {
    next(err);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Commentaire introuvable' });

    const isOwner = comment.authorId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Interdit' });
    }

    await comment.deleteOne();
    res.json({ message: 'Commentaire supprimé' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getDealComments, addComment, updateComment, deleteComment };
