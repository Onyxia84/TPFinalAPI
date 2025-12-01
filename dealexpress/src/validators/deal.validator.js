const { body } = require('express-validator');

const dealCreateUpdateValidator = [
  body('title')
    .isLength({ min: 5, max: 100 }).withMessage('Title entre 5 et 100 caractères'),
  body('description')
    .isLength({ min: 10, max: 500 }).withMessage('Description entre 10 et 500 caractères'),
  body('price')
    .isFloat({ min: 0 }).withMessage('Price positif ou zéro'),
  body('category')
    .isIn(['High-Tech', 'Maison', 'Mode', 'Loisirs', 'Autre'])
    .withMessage('Catégorie invalide'),
];

module.exports = { dealCreateUpdateValidator };
