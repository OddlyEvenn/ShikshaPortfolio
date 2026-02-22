const db = require('../db');

// --- Class Controllers ---
const getClasses = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM classes WHERE school_id = 1'); // Hardcoded school_id for now as per plan
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createClass = async (req, res) => {
  const { name } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO classes (name, school_id) VALUES ($1, 1) RETURNING *',
      [name]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- Student Controllers ---
const getStudentsByClass = async (req, res) => {
  const { classId } = req.params;
  try {
    const result = await db.query('SELECT * FROM students WHERE class_id = $1', [classId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createStudent = async (req, res) => {
  const { name, class_id, photo_url } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO students (name, class_id, photo_url) VALUES ($1, $2, $3) RETURNING *',
      [name, class_id, photo_url]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT s.*, c.name as class_name 
      FROM students s 
      JOIN classes c ON s.class_id = c.id
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getClasses, createClass, getStudentsByClass, createStudent, getAllStudents };
