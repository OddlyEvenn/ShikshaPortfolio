const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { uploadSubmission, finalizePortfolio, getSubmissions } = require('../controllers/submissionController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Multer Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../../uploads/writing');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `writing_${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage });

// Routes
router.post('/upload', authenticateToken, authorizeRoles('volunteer', 'teacher', 'admin'), upload.single('writing_image'), uploadSubmission);
router.post('/:submission_id/finalize', authenticateToken, authorizeRoles('volunteer', 'teacher', 'admin'), finalizePortfolio);
router.get('/', authenticateToken, getSubmissions);

module.exports = router;
