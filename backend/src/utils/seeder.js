require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');
const WebsiteSettings = require('../models/WebsiteSettings');
const PageContent = require('../models/PageContent');
const logger = require('./logger');

const seedData = async () => {
  try {
    await connectDB();
    
    // Seed Super Admin
    const adminExists = await Admin.findOne({ email: 'superadmin@simats.edu' });
    if (!adminExists) {
      await Admin.create({
        name: 'Super Admin',
        email: 'superadmin@simats.edu',
        password: 'Password123!',
        role: 'superadmin'
      });
      logger.info('Super Admin created.');
    }

    // Seed Website Settings
    const settingsExists = await WebsiteSettings.findOne();
    if (!settingsExists) {
      await WebsiteSettings.create({
        siteName: 'SIMATS Engineering IoT Centre of Excellence'
      });
      logger.info('Default Website Settings created.');
    }
    
    // Seed Page Contents
    const pages = ['home', 'about', 'events', 'contact', 'privacy', 'terms', 'faq'];
    for (let page of pages) {
      const pageExists = await PageContent.findOne({ page });
      if (!pageExists) {
        await PageContent.create({ page });
        logger.info(\`Page content stub created for: \${page}\`);
      }
    }

    logger.info('Seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    logger.error('Error seeding data:', err);
    process.exit(1);
  }
};

seedData();
