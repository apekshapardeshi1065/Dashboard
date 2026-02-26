const Analytics = require('../models/Data');

exports.getAnalyticsData = async (req, res) => {
  try {
    const { category, status } = req.query;
    let filterQuery = {};

    if (category && category !== 'All') {
      filterQuery.category = category;
    }
    
    if (status && status !== 'All') {
      filterQuery.status = status;
    }

 
    const data = await Analytics.find(filterQuery);
    
    res.status(200).json(data);
  } catch (error) {
  
    res.status(500).json({ message: "Error fetching data", error: error.message });
  }
};