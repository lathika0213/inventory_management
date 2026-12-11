require('dotenv').config();

const express = require('express');
const path = require('path');
const { pool } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const port = Number(process.env.PORT || 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a whole number between 1 and 65535.');
}

app.use(express.json());

app.get('/api/health', async (req, res, next) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Database health check failed.');
    res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

app.use('/api/students', studentRoutes);

// Only the public directory is exposed; dotfiles are explicitly denied.
app.use(express.static(path.join(__dirname, 'public'), { dotfiles: 'deny' }));

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((error, req, res, next) => {
  // Keep internal error details (including connection configuration) out of logs and responses.
  console.error('Request failed.');
  if (res.headersSent) return next(error);
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: 'Request body must contain valid JSON.' });
  }
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`Student Management Workshop server listening on port ${port}`);
});
