const { body } = require('express-validator');

const registerValidator = [
  body('username')
    .isLength({ min: 3, max: 30 }).withMessage('Username entre 3 et 30 caractères')
    .isAlphanumeric().withMessage('Username alphanumérique'),
  body('email').isEmail().withMessage('Email invalide'),
  body('password')
    .isLength({ min: 8 }).withMessage('Mot de passe min 8 caractères'),
];

const loginValidator = [
  body('email').isEmail().withMessage('Email invalide'),
  body('password').notEmpty().withMessage('Mot de passe requis'),
];

module.exports = { registerValidator, loginValidator };
