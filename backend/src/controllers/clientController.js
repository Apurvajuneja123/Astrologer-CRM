const Client = require('../models/Client');

async function getClients(req, res, next) {
  try {
    const clients = await Client.findAllByUserId(req.user.id);

    res.status(200).json({
      success: true,
      data: clients,
    });
  } catch (error) {
    next(error);
  }
}

async function createClient(req, res, next) {
  try {
    const { name, phone, email, date_of_birth, birth_time, birth_place, notes } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Client name is required and must be at least 2 characters.',
      });
    }

    const client = await Client.create({
      userId: req.user.id,
      name: name.trim(),
      phone,
      email,
      dateOfBirth: date_of_birth,
      birthTime: birth_time,
      birthPlace: birth_place,
      notes,
    });

    res.status(201).json({
      success: true,
      message: 'Client created successfully.',
      data: client,
    });
  } catch (error) {
    next(error);
  }
}

async function updateClient(req, res, next) {
  try {
    const { id } = req.params;
    const { name, phone, email, date_of_birth, birth_time, birth_place, notes } = req.body;

    const existingClient = await Client.findByIdAndUserId(id, req.user.id);
    if (!existingClient) {
      return res.status(404).json({
        success: false,
        message: 'Client not found.',
      });
    }

    const updatedClient = await Client.update(id, req.user.id, {
      name: name !== undefined ? name.trim() : undefined,
      phone,
      email,
      dateOfBirth: date_of_birth,
      birthTime: birth_time,
      birthPlace: birth_place,
      notes,
    });

    res.status(200).json({
      success: true,
      message: 'Client updated successfully.',
      data: updatedClient,
    });
  } catch (error) {
    next(error);
  }
}

async function deleteClient(req, res, next) {
  try {
    const { id } = req.params;

    const deletedClient = await Client.delete(id, req.user.id);
    if (!deletedClient) {
      return res.status(404).json({
        success: false,
        message: 'Client not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Client deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getClients,
  createClient,
  updateClient,
  deleteClient,
};
