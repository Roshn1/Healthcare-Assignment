const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { handleValidation } = require('../middleware/validation');
const authController = require('../controllers/authController');

router.post('/register', [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
], handleValidation, authController.register);

router.post('/login', [
  body('email').isEmail(),
  body('password').notEmpty(),
], handleValidation, authController.login);

module.exports = router;
