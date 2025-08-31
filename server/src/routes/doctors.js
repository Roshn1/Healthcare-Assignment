const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { body } = require('express-validator');
const { handleValidation } = require('../middleware/validation');
const controller = require('../controllers/doctorController');

router.post('/', auth, [body('name').notEmpty()], handleValidation, controller.createDoctor);
router.get('/', controller.getDoctors);
router.get('/:id', controller.getDoctor);
router.put('/:id', auth, controller.updateDoctor);
router.delete('/:id', auth, controller.deleteDoctor);

module.exports = router;
