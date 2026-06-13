const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  getAppointments,
  createAppointment,
} = require('../controllers/appointmentController');

const router = express.Router();

router.use(authMiddleware);

router.get('/', getAppointments);
router.post('/', createAppointment);

module.exports = router;
