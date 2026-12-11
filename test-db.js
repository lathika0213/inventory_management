// Load local environment settings before importing the database connection.
require('dotenv').config();

const { pool } = require('./config/db');

async function testDatabaseConnection() {
  try {
    const [rows] = await pool.query('SELECT DATABASE() AS database_name');
    console.log(`Database connection successful: ${rows[0].database_name}`);
  } catch (error) {
    console.error('Database connection failed. Check MySQL is running and verify DB_* settings in .env.');
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

testDatabaseConnection();
