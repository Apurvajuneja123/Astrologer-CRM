const Client = require('../models/Client');
const Consultation = require('../models/Consultation');
const Appointment = require('../models/Appointment');

async function getDashboard(req, res, next) {
  try {
    const userId = req.user.id;

    const [totalClients, totalConsultations, upcomingAppointments, recentConsultations, recentAppointments] =
      await Promise.all([
        Client.countByUserId(userId),
        Consultation.countByUserId(userId),
        Appointment.getUpcomingByUserId(userId, 5),
        Consultation.getRecentByUserId(userId, 5),
        Appointment.getRecentByUserId(userId, 5),
      ]);

    const recentActivity = [
      ...recentConsultations.map((item) => ({
        type: 'consultation',
        id: item.id,
        client_name: item.client_name,
        date: item.consultation_date,
        detail: item.consultation_type,
        status: item.payment_status,
      })),
      ...recentAppointments.map((item) => ({
        type: 'appointment',
        id: item.id,
        client_name: item.client_name,
        date: item.appointment_date,
        time: item.appointment_time,
        status: item.status,
      })),
    ]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 10);

    res.status(200).json({
      success: true,
      data: {
        total_clients: totalClients,
        total_consultations: totalConsultations,
        upcoming_appointments: upcomingAppointments,
        recent_activity: recentActivity,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getDashboard,
};
