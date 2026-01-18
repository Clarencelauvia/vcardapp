const crypto = require('crypto');

// Generate random secret keys
const jwtSecret = crypto.randomBytes(64).toString('hex');
const jwtRefreshSecret = crypto.randomBytes(64).toString('hex');

console.log('🔐 JWT_SECRET:');
console.log(jwtSecret);
console.log('\n🔄 JWT_REFRESH_SECRET:');
console.log(jwtRefreshSecret);
console.log('\n📋 Copy these to your .env file:');
console.log(`JWT_SECRET=${jwtSecret}`);
console.log(`JWT_REFRESH_SECRET=${jwtRefreshSecret}`);