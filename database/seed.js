require('dotenv').config();
const bcrypt = require('bcrypt');
const db = require('../src/config/db');

async function seedAdmin() {
  try {
    const email = 'admin@pasjahit.id';
    const passwordHash = await bcrypt.hash('Admin123!', 10);

    await db.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'admin')
       ON CONFLICT (email) DO NOTHING`,
      ['Admin PasJahit', email, passwordHash]
    );

    console.log('Seeding admin selesai: admin@pasjahit.id / Admin123!');
  } catch (err) {
    console.error('Gagal melakukan seeding:', err);
  } finally {
    await db.pool.end();
  }
}

seedAdmin();