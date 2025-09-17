const Client = require('../models/Client');

exports.getClients = async (req, res) => {
  const clients = await Client.find();
  res.json({ clients });
};
