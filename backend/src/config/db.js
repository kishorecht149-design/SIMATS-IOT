const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async (retries = 5) => {
  while (retries) {
    try {
      const conn = await mongoose.connect(process.env.MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      logger.info(\`MongoDB Connected: \${conn.connection.host}\`);
      return conn;
    } catch (err) {
      logger.error(\`Database connection failed. Retries left: \${retries - 1}\`, err);
      retries -= 1;
      await new Promise(res => setTimeout(res, 5000));
      if (retries === 0) {
        throw new Error('Could not connect to MongoDB after multiple retries.');
      }
    }
  }
};

module.exports = connectDB;
