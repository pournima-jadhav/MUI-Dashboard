const multer = require('multer');
const upload = multer();
const Client = require('../models/Client');
const { publishImageToInstagram } = require('../services/instagramService');

exports.uploadPost = [
  upload.single('image'),
  async (req, res) => {
    const { clientId } = req.params;
    const { caption } = req.body;
    const imageBuffer = req.file.buffer;

    const client = await Client.findById(clientId);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    try {
      await publishImageToInstagram(client.instagramId, client.accessToken, imageBuffer, caption);
      res.json({ message: 'Post uploaded successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
];
