const express = require('express');
const { uploadPost } = require('../controllers/postController');
const router = express.Router();

router.post('/:clientId', uploadPost);

module.exports = router;
