const express = require('express');
const router = express.Router();
const { getAnalyticsData } = require('../controllers/analyticsController');

router.get('/data', getAnalyticsData);

module.exports = router;