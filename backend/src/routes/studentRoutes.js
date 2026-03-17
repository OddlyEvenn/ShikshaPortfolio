const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { 
  getClasses, 
  createClass, 
  getStudentsByClass, 
  createStudent, 
  getAllStudents,
  updateStudentPhoto
} = require('../controllers/studentController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../../uploads/photos');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `photo_${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage });

// Classes
router.get('/classes', authenticateToken, getClasses);
router.post('/classes', authenticateToken, authorizeRoles('admin'), createClass);

// Students
router.get('/students', authenticateToken, getAllStudents);
router.get('/classes/:classId/students', authenticateToken, getStudentsByClass);
router.post('/students', authenticateToken, authorizeRoles('admin'), createStudent);
router.post('/students/:studentId/photo', authenticateToken, authorizeRoles('volunteer', 'teacher', 'admin'), upload.single('photo'), updateStudentPhoto);

module.exports = router;
