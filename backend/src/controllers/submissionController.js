const db = require('../db');
const { processStudentWriting } = require('../services/aiService');
const { generatePortfolioPDF } = require('../services/pdfService');

const uploadSubmission = async (req, res) => {
  const { student_id } = req.body;
  const writingImageUrl = req.file ? `/uploads/writing/${req.file.filename}` : null;

  if (!writingImageUrl) {
    return res.status(400).json({ error: 'Writing image is required' });
  }

  try {
    // 1. Get AI processing (mock or real)
    const aiResult = await processStudentWriting(writingImageUrl);

    // 2. Save submission to DB
    const result = await db.query(
      'INSERT INTO submissions (student_id, writing_image_url, original_text, ai_improved_text) VALUES ($1, $2, $3, $4) RETURNING *',
      [student_id, writingImageUrl, aiResult.originalText, aiResult.improvedText]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const finalizePortfolio = async (req, res) => {
  const { submission_id } = req.params;
  const { improved_text } = req.body;

  try {
    // 1. Update text if volunteer edited it
    if (improved_text) {
        await db.query('UPDATE submissions SET ai_improved_text = $1 WHERE id = $2', [improved_text, submission_id]);
    }

    // 2. Fetch student and submission details
    const submissionResult = await db.query(`
        SELECT sub.*, s.name as student_name, s.photo_url 
        FROM submissions sub
        JOIN students s ON sub.student_id = s.id
        WHERE sub.id = $1
    `, [submission_id]);

    if (submissionResult.rows.length === 0) {
        return res.status(404).json({ error: 'Submission not found' });
    }

    const submission = submissionResult.rows[0];
    const student = { id: submission.student_id, name: submission.student_name, photo_url: submission.photo_url };

    // 3. Generate PDF
    const pdfUrl = await generatePortfolioPDF(student, submission);

    // 4. Update DB with PDF URL
    const finalResult = await db.query(
        'UPDATE submissions SET portfolio_pdf_url = $1 WHERE id = $2 RETURNING *',
        [pdfUrl, submission_id]
    );

    res.json(finalResult.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getSubmissions = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT sub.*, s.name as student_name 
            FROM submissions sub
            JOIN students s ON sub.student_id = s.id
            ORDER BY sub.created_at DESC
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { uploadSubmission, finalizePortfolio, getSubmissions };
