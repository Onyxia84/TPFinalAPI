const Deal = require('../models/Deal');
const Comment = require('../models/Comment');
const Vote = require('../models/Vote');

const getDeals = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;

    const filter = {};
    if (!req.user || req.user.role === 'user') {
      filter.status = 'approved';
    }

    const deals = await Deal.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('authorId', 'username role');

    res.json(deals);
  } catch (err) {
    next(err);
  }
};


const searchDeals = async (req, res, next) => {
  try {
    const q = req.query.q || '';
    const regex = new RegExp(q, 'i');

    const filter = {
      $or: [{ title: regex }, { description: regex }],
    };

    if (!req.user || req.user.role === 'user') {
      filter.status = 'approved';
    }

    const deals = await Deal.find(filter).populate('authorId', 'username role');
    res.json(deals);
  } catch (err) {
    next(err);
  }
};


const getDealById = async (req, res, next) => {
  try {
    const dealId = req.params.id;

    const deal = await Deal.findById(dealId)
      .populate('authorId', 'username role');

    if (!deal) return res.status(404).json({ message: 'Deal introuvable' });

    const comments = await Comment.find({ dealId })
      .sort({ createdAt: -1 })
      .populate('authorId', 'username');

    const hotCount = await Vote.countDocuments({ dealId, type: 'hot' });
    const coldCount = await Vote.countDocuments({ dealId, type: 'cold' });
    const temperature = hotCount - coldCount;

    res.json({ deal, comments, temperature });
  } catch (err) {
    next(err);
  }
};

const createDeal = async (req, res, next) => {
  try {
    const data = {
      ...req.body,
      authorId: req.user._id,
      status: 'pending',
    };
    const deal = await Deal.create(data);
    res.status(201).json(deal);
  } catch (err) {
    next(err);
  }
};

const updateDeal = async (req, res, next) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (!deal) return res.status(404).json({ message: 'Deal introuvable' });

    const isOwner = deal.authorId.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Interdit' });
    }

    if (deal.status !== 'pending' && req.user.role !== 'admin') {
      return res
        .status(400)
        .json({ message: 'Seuls les deals pending peuvent être modifiés' });
    }

    Object.assign(deal, req.body);
    await deal.save();
    res.json(deal);
  } catch (err) {
    next(err);
  }
};

const deleteDeal = async (req, res, next) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (!deal) return res.status(404).json({ message: 'Deal introuvable' });

    const isOwner = deal.authorId.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Interdit' });
    }

    await deal.deleteOne();
    res.json({ message: 'Deal supprimé' });
  } catch (err) {
    next(err);
  }
};

const voteDeal = async (req, res, next) => {
  try {
    const dealId = req.params.id;
    const userId = req.user._id;
    const { type } = req.body;

    if (!['hot', 'cold'].includes(type)) {
      return res.status(400).json({ message: 'Type de vote invalide' });
    }

    let vote = await Vote.findOne({ dealId, userId });

    if (vote) {
      vote.type = type;         
      await vote.save();
    } else {
      vote = await Vote.create({ dealId, userId, type });
    }

    const hotCount = await Vote.countDocuments({ dealId, type: 'hot' });
    const coldCount = await Vote.countDocuments({ dealId, type: 'cold' });
    const temperature = hotCount - coldCount;

    res.json({ message: 'Vote enregistré', temperature });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/deals/:id/vote
const removeVote = async (req, res, next) => {
  try {
    const dealId = req.params.id;
    const userId = req.user._id;

    await Vote.deleteOne({ dealId, userId });

    const hotCount = await Vote.countDocuments({ dealId, type: 'hot' });
    const coldCount = await Vote.countDocuments({ dealId, type: 'cold' });
    const temperature = hotCount - coldCount;

    res.json({ message: 'Vote retiré', temperature });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDeals,
  searchDeals,
  getDealById,
  createDeal,
  updateDeal,
  deleteDeal,
  voteDeal,
  removeVote,
};
