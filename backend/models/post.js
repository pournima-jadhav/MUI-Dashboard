const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  },
  caption: String,
  imageUrl: String,      // Store the public image URL used
  instagramPostId: String,  // Optional, if you capture response from Instagram API
  status: {              // Track post status
    type: String,
    enum: ['pending', 'posted', 'failed'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  errorMessage: String    // To store failure reason if any
});

module.exports = mongoose.model('Post', postSchema);
