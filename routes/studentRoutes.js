const express = require('express');
const { pool } = require('../config/db');

const router = express.Router();

const requiredFields = ['registerNumber', 'fullName', 'email', 'department', 'year'];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const optionalFields = ['phone', 'gender', 'address'];

function parseStudentId(value) {
  // IDs must be positive whole numbers (not zero, decimals, or text).
  if (!/^\d+$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function validateStudent(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a JSON object.';
  }

  for (const field of requiredFields) {
    if (typeof body[field] !== 'string' || body[field].trim() === '') {
      return `${field} is required.`;
    }
  }

  if (!emailPattern.test(body.email.trim())) {
    return 'Enter a valid email address.';
  }

  for (const field of optionalFields) {
    if (body[field] !== undefined && body[field] !== null && typeof body[field] !== 'string') {
      return `${field} must be a string.`;
    }
  }

  return null;
}

function studentValues(body) {
  return [
    body.registerNumber.trim(),
    body.fullName.trim(),
    body.email.trim(),
    body.phone?.trim() || null,
    body.gender?.trim() || null,
    body.department.trim(),
    body.year.trim(),
    body.address?.trim() || null
  ];
}

function sendDatabaseError(error, res) {
  // MySQL duplicate-key errors use ER_DUP_ENTRY. Do not send SQL or database details.
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ success: false, error: 'A student with that register number already exists.' });
  }

  console.error('Student database operation failed.');
  return res.status(500).json({ success: false, error: 'Unable to complete the student request.' });
}

// GET /api/students - return every student.
router.get('/', async (req, res) => {
  try {
    const [students] = await pool.query('SELECT * FROM students ORDER BY id');
    return res.status(200).json({ success: true, data: students });
  } catch (error) {
    return sendDatabaseError(error, res);
  }
});

// GET /api/students/:id - return the student whose database id matches.
router.get('/:id', async (req, res) => {
  const id = parseStudentId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, error: 'Student id must be a positive integer.' });
  }

  try {
    const [students] = await pool.execute('SELECT * FROM students WHERE id = ?', [id]);
    if (students.length === 0) {
      return res.status(404).json({ success: false, error: 'Student not found.' });
    }
    return res.status(200).json({ success: true, data: students[0] });
  } catch (error) {
    return sendDatabaseError(error, res);
  }
});

// POST /api/students - insert a new student.
router.post('/', async (req, res) => {
  const validationError = validateStudent(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, error: validationError });
  }

  const sql = `INSERT INTO students
    (registerNumber, fullName, email, phone, gender, department, year, address)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  try {
    const [duplicates] = await pool.execute(
      'SELECT id FROM students WHERE registerNumber = ? LIMIT 1',
      [req.body.registerNumber.trim()]
    );
    if (duplicates.length > 0) {
      return res.status(409).json({ success: false, error: 'A student with that register number already exists.' });
    }

    const [result] = await pool.execute(sql, studentValues(req.body));
    const [students] = await pool.execute('SELECT * FROM students WHERE id = ?', [result.insertId]);
    return res.status(201).json({ success: true, data: students[0] });
  } catch (error) {
    return sendDatabaseError(error, res);
  }
});

// PUT /api/students/:id - replace the editable fields for an existing student.
router.put('/:id', async (req, res) => {
  const id = parseStudentId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, error: 'Student id must be a positive integer.' });
  }

  const validationError = validateStudent(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, error: validationError });
  }

  const sql = `UPDATE students SET
    registerNumber = ?, fullName = ?, email = ?, phone = ?, gender = ?,
    department = ?, year = ?, address = ?
    WHERE id = ?`;

  try {
    const [duplicates] = await pool.execute(
      'SELECT id FROM students WHERE registerNumber = ? AND id <> ? LIMIT 1',
      [req.body.registerNumber.trim(), id]
    );
    if (duplicates.length > 0) {
      return res.status(409).json({ success: false, error: 'A student with that register number already exists.' });
    }

    const [result] = await pool.execute(sql, [...studentValues(req.body), id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: 'Student not found.' });
    }
    const [students] = await pool.execute('SELECT * FROM students WHERE id = ?', [id]);
    return res.status(200).json({ success: true, data: students[0] });
  } catch (error) {
    return sendDatabaseError(error, res);
  }
});

// DELETE /api/students/:id - remove the matching student row.
router.delete('/:id', async (req, res) => {
  const id = parseStudentId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, error: 'Student id must be a positive integer.' });
  }

  try {
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: 'Student not found.' });
    }
    return res.status(200).json({ success: true, data: { id }, message: 'Student deleted.' });
  } catch (error) {
    return sendDatabaseError(error, res);
  }
});

module.exports = router;
