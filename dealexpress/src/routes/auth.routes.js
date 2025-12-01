const express = require('express');
const router = express.Router();
const { register, login, me } = require('../controllers/auth.controller');
const { registerValidator, loginValidator } = require('../validators/auth.validator');
const validate = require('../middlewares/validate.middleware');
const { authenticate } = require('../middlewares/auth.middleware');

router.post('/register', registerValidator, validate, register);
router.post('/login',    loginValidator,   validate, login);
router.get('/me', authenticate, me);

module.exports = router;
