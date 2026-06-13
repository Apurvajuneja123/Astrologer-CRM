const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  getConsultations,
  createConsultation,
} = require('../controllers/consultationController');

const router = express.Router();

router.use(authMiddleware);

router.get('/', getConsultations);
router.post('/', createConsultation);

module.exports = router;
