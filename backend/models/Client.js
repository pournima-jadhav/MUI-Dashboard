const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  name: String,
  instagramId: String,
  accessToken: String, 
  tokenExpiry: Date
});

module.exports = mongoose.model('Client', clientSchema);
