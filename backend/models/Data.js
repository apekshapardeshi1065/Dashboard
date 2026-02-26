const mongoose = require('mongoose');

const AnalyticsSchema = new mongoose.Schema({
  month: String,
  revenue: Number,
  users: Number,
  sales: Number,
  category: String,
  status: String,  
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analytics', AnalyticsSchema);