const express = require('express');
const router = express.Router();
const {
  getDeals,
  searchDeals,
  getDealById,
  createDeal,
  updateDeal,
  deleteDeal,
  voteDeal,
  removeVote,
} = require('../controllers/deal.controller');

const { authenticate } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { dealCreateUpdateValidator } = require('../validators/deal.validator');

router.get('/', getDeals);
router.get('/search', searchDeals);
router.get('/:id', getDealById);
router.post('/', authenticate, dealCreateUpdateValidator, validate, createDeal);


router.put('/:id', authenticate, dealCreateUpdateValidator, validate, updateDeal);
router.delete('/:id', authenticate, deleteDeal);
router.post('/:id/vote', authenticate, voteDeal);
router.delete('/:id/vote', authenticate, removeVote);

module.exports = router;
