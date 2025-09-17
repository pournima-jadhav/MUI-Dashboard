const express = require('express');
const router = express.Router();
const { scheduleInstagramPost } = require('../controllers/instagramController');

router.post('/schedule', scheduleInstagramPost);

module.exports = router;
