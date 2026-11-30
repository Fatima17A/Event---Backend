const mongoose = require('mongoose');

// const database = () => { mongoose.connect('mongodb://localhost:27017/MyDB')
//     .then(() => console.log('Connected to MongoDB'))
//     .catch(err => console.error('Could not connect to MongoDB', err)) };

let isConnected = false;

const database = async () => {
  if (isConnected) return;

  try {
    await mongoose.connect(process.env.MONGO_URI);
    isConnected = true;
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
};


module.exports = database;
