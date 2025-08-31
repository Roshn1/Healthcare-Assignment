const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { body } = require('express-validator');
const { handleValidation } = require('../middleware/validation');
const controller = require('../controllers/patientController');

router.post('/', auth, [body('name').notEmpty()], handleValidation, controller.createPatient);
router.get('/', auth, controller.getPatients);
router.get('/:id', auth, controller.getPatient);
router.put('/:id', auth, controller.updatePatient);
router.delete('/:id', auth, controller.deletePatient);

module.exports = router;
