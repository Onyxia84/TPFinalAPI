const express = require('express');
const router = express.Router();

const {
  getDealComments,
  addComment,
  updateComment,
  deleteComment,
} = require('../controllers/comment.controller');

const { authenticate } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { commentValidator } = require('../validators/comment.validator');

router.get('/deals/:dealId/comments', getDealComments);

router.post(
  '/deals/:dealId/comments',
  authenticate,
  commentValidator,
  validate,
  addComment
);

router.put(
  '/comments/:id',
  authenticate,
  commentValidator,
  validate,
  updateComment
);

router.delete('/comments/:id', authenticate, deleteComment);

module.exports = router;

