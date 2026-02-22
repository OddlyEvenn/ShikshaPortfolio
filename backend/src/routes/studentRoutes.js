const express = require('express');
const { 
  getClasses, 
  createClass, 
  getStudentsByClass, 
  createStudent, 
  getAllStudents 
} = require('../controllers/studentController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Classes
router.get('/classes', authenticateToken, getClasses);
router.post('/classes', authenticateToken, authorizeRoles('admin'), createClass);

// Students
router.get('/students', authenticateToken, getAllStudents);
router.get('/classes/:classId/students', authenticateToken, getStudentsByClass);
router.post('/students', authenticateToken, authorizeRoles('volunteer', 'admin'), createStudent);

module.exports = router;
