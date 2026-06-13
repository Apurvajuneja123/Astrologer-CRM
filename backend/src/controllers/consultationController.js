const Client = require('../models/Client');
const Consultation = require('../models/Consultation');

async function getConsultations(req, res, next) {
  try {
    const consultations = await Consultation.findAllByUserId(req.user.id);

    res.status(200).json({
      success: true,
      data: consultations,
    });
  } catch (error) {
    next(error);
  }
}

async function createConsultation(req, res, next) {
  try {
    const {
      client_id,
      consultation_type,
      problem_category,
      notes,
      payment_status,
      consultation_date,
    } = req.body;

    if (!client_id) {
      return res.status(400).json({
        success: false,
        message: 'client_id is required.',
      });
    }

    if (!consultation_type) {
      return res.status(400).json({
        success: false,
        message: 'consultation_type is required.',
      });
    }

    if (!consultation_date) {
      return res.status(400).json({
        success: false,
        message: 'consultation_date is required.',
      });
    }

    const client = await Client.findByIdAndUserId(client_id, req.user.id);
    if (!client) {
      return res.status(404).json({
        success: false,
        message: 'Client not found or does not belong to you.',
      });
    }

    const consultation = await Consultation.create({
      clientId: client_id,
      consultationType: consultation_type,
      problemCategory: problem_category,
      notes,
      paymentStatus: payment_status,
      consultationDate: consultation_date,
    });

    res.status(201).json({
      success: true,
      message: 'Consultation created successfully.',
      data: consultation,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getConsultations,
  createConsultation,
};
