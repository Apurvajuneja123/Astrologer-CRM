const Client = require('../models/Client');
const Appointment = require('../models/Appointment');

async function getAppointments(req, res, next) {
  try {
    const appointments = await Appointment.findAllByUserId(req.user.id);

    res.status(200).json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
}

async function createAppointment(req, res, next) {
  try {
    const { client_id, appointment_date, appointment_time, status } = req.body;

    if (!client_id) {
      return res.status(400).json({
        success: false,
        message: 'client_id is required.',
      });
    }

    if (!appointment_date) {
      return res.status(400).json({
        success: false,
        message: 'appointment_date is required.',
      });
    }

    if (!appointment_time) {
      return res.status(400).json({
        success: false,
        message: 'appointment_time is required.',
      });
    }

    const client = await Client.findByIdAndUserId(client_id, req.user.id);
    if (!client) {
      return res.status(404).json({
        success: false,
        message: 'Client not found or does not belong to you.',
      });
    }

    const appointment = await Appointment.create({
      clientId: client_id,
      appointmentDate: appointment_date,
      appointmentTime: appointment_time,
      status,
    });

    res.status(201).json({
      success: true,
      message: 'Appointment created successfully.',
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAppointments,
  createAppointment,
};
