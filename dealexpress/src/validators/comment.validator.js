const { body } = require('express-validator');

const commentValidator = [
  body('content')
    .isLength({ min: 3, max: 500 })
    .withMessage('Commentaire entre 3 et 500 caractères'),
];

module.exports = { commentValidator };
