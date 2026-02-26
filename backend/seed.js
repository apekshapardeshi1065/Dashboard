const mongoose = require('mongoose');
const Analytics = require('./models/Data');
require('dotenv').config();

const sampleData = [
  { month: 'Jan', revenue: 4500, users: 1200, sales: 300, category: 'Electronics' },
  { month: 'Feb', revenue: 5200, users: 1500, sales: 450, category: 'Clothing' },
  { month: 'Mar', revenue: 4800, users: 1100, sales: 320, category: 'Electronics' },
  { month: 'Apr', revenue: 6100, users: 1800, sales: 500, category: 'Home' },
  { month: 'May', revenue: 5500, users: 2000, sales: 480, category: 'Clothing' },
  { month: 'Jun', revenue: 6700, users: 2200, sales: 600, category: 'Electronics' },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Analytics.deleteMany({}); 
    await Analytics.insertMany(sampleData);
    console.log("Database Seeded Successfully! Go check your Dashboard.");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();