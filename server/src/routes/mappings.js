const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/mappingController');

router.post('/', auth, controller.assignDoctor);
router.get('/', auth, controller.getMappings);
router.get('/:patientId', auth, controller.getDoctorsForPatient);
router.delete('/:id', auth, controller.removeMapping);

module.exports = router;
