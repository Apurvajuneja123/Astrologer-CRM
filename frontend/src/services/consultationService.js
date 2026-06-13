import api from './api';

export const getConsultations = async () => {
  const response = await api.get('/consultations');
  return response.data;
};

export const createConsultation = async (consultationData) => {
  const response = await api.post('/consultations', consultationData);
  return response.data;
};
