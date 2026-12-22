require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../src/config/db');

(async () => {
  try {
    const email = 'admin@example.com';
    const password = 'Admin@123';
    const hash = await bcrypt.hash(password, 12);
    await pool.execute(
      'INSERT INTO admins (name,email,password_hash) VALUES (?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name)',
      ['System Admin', email, hash]
    );
    console.log('Admin account ready: admin@example.com / Admin@123');
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
})();