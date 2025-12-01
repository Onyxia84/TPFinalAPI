const Deal = require('../models/Deal');
const User = require('../models/User');

const getPendingDeals = async (req, res, next) => {
  try {
    const deals = await Deal.find({ status: 'pending' })
      .sort({ createdAt: -1 })
      .populate('authorId', 'username role');

    res.json(deals);
  } catch (err) {
    next(err);
  }
};

const moderateDeal = async (req, res, next) => {
  try {
    const { status } = req.body; // "approved" ou "rejected"
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Status invalide' });
    }

    const deal = await Deal.findById(req.params.id);
    if (!deal) {
      return res.status(404).json({ message: 'Deal introuvable' });
    }

    deal.status = status;
    await deal.save();

    res.json(deal);
  } catch (err) {
    next(err);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;

    const users = await User.find()
      .select('-password')
      .skip(skip)
      .limit(limit);

    res.json(users);
  } catch (err) {
    next(err);
  }
};

const changeUserRole = async (req, res, next) => {
  try {
    const { role } = req.body; // "user" | "moderator" | "admin"
    if (!['user', 'moderator', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Role invalide' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
};

module.exports = { getPendingDeals, moderateDeal, getUsers, changeUserRole };

