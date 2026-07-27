require('dotenv').config();
const http = require('http');
const app = require('./app');
const connectDB = require('./src/config/db');
const logger = require('./src/utils/logger');

const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// Connect to Database then start server
connectDB().then(() => {
  server.listen(PORT, () => {
    logger.info('Server running in ' + (process.env.NODE_ENV || 'development') + ' mode on port ' + PORT);
  });
}).catch(err => {
  logger.error('Failed to connect to database: ' + err.message);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Promise Rejection: ' + err.message);
  server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception: ' + err.message);
  process.exit(1);
});

// Graceful shutdown on SIGTERM (Render sends this on deploy)
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    logger.info('Server closed. Process terminated.');
    process.exit(0);
  });
});
