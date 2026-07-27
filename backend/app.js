'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const errorHandler = require('./src/middleware/errorHandler');
const logger = require('./src/utils/logger');

const app = express();

/* =========================================================
 * SECURITY MIDDLEWARE
 * ========================================================= */
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'fonts.googleapis.com', 'cdn.jsdelivr.net'],
      fontSrc: ["'self'", 'fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'res.cloudinary.com', '*.cloudinary.com'],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'", process.env.FRONTEND_URL || '*'],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

// CORS — allow frontend + admin
const allowedOrigins = [
  process.env.FRONTEND_URL,
  process.env.CORS_ORIGIN,
  'http://localhost:3000',
  'http://localhost:5500',
  'http://127.0.0.1:5500',
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }
    callback(new Error(`Origin ${origin} not allowed by CORS`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}));

/* =========================================================
 * BODY PARSERS
 * ========================================================= */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

/* =========================================================
 * DATA SANITIZATION
 * ========================================================= */
// NoSQL injection prevention
app.use(mongoSanitize());

// XSS attack prevention
app.use(xss());

/* =========================================================
 * PERFORMANCE
 * ========================================================= */
app.use(compression());

/* =========================================================
 * LOGGING
 * ========================================================= */
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', {
    stream: { write: (message) => logger.info(message.trim()) },
  }));
}

/* =========================================================
 * RATE LIMITING
 * ========================================================= */
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: { success: false, message: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', globalLimiter);

/* =========================================================
 * HEALTH CHECK
 * ========================================================= */
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SIMATS IoT Portal API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
  });
});

/* =========================================================
 * API ROUTES
 * ========================================================= */
const v1Routes = require('./src/routes/v1');
app.use('/api/v1', v1Routes);

/* =========================================================
 * 404 HANDLER
 * ========================================================= */
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot find ${req.originalUrl} on this server`,
  });
});

/* =========================================================
 * GLOBAL ERROR HANDLER
 * ========================================================= */
app.use(errorHandler);

module.exports = app;
