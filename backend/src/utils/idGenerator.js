const { v4: uuidv4 } = require('uuid');

/**
 * Generates a unique registration ID
 * Format: IOT-EXPO-YYYY-XXXXX
 * @param {Number} sequence The auto-incrementing sequence number
 * @returns {String} The formatted ID
 */
exports.generateRegistrationId = (sequence) => {
  const year = new Date().getFullYear();
  const seqStr = sequence.toString().padStart(5, '0');
  return \`IOT-EXPO-\${year}-\${seqStr}\`;
};

/**
 * Generates a UUID for certificates
 * @returns {String} 8-char UUID
 */
exports.generateCertificateId = () => {
  return uuidv4().split('-')[0];
};
