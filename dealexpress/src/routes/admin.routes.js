const express = require('express');
const router = express.Router();
const { authenticate, requireRole } = require('../middlewares/auth.middleware');
const {
  getPendingDeals,
  moderateDeal,
  getUsers,
  changeUserRole,
} = require('../controllers/admin.controller');

router.use(authenticate);
router.get('/deals/pending', requireRole(['moderator', 'admin']), getPendingDeals);
router.patch('/deals/:id/moderate', requireRole(['moderator', 'admin']), moderateDeal);
router.get('/users', requireRole(['admin']), getUsers);
router.patch('/users/:id/role', requireRole(['admin']), changeUserRole);

module.exports = router;

