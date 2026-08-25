const mongoose = require('mongoose');
const User = require('./models/User');

const setupRolesAndAdmin = async () => {
  try {
    // 1. Reset all regular users to 'customer'
    await User.updateMany({}, { role: 'customer' });
    console.log('Reset all registered users to customer role');

    // 2. Ensure dedicated Admin account exists
    const adminEmail = 'admin@auramart.com';
    let adminUser = await User.findOne({ email: adminEmail });

    if (!adminUser) {
      adminUser = await User.create({
        name: 'AuraMart Admin',
        email: adminEmail,
        password: 'admin123', // Will be hashed automatically by pre-save hook in User model
        role: 'admin'
      });
      console.log('✅ Created dedicated Admin account: admin@auramart.com / admin123');
    } else {
      adminUser.role = 'admin';
      await adminUser.save();
      console.log('✅ Updated admin@auramart.com account to admin role');
    }
  } catch (error) {
    console.error('Role Setup Error:', error.message);
  }
};

module.exports = setupRolesAndAdmin;
