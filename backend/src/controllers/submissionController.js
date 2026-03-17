const Submission = require('../models/Submission');
const Student = require('../models/Student');
const { processStudentWriting } = require('../services/aiService');
const { generatePortfolioPDF } = require('../services/pdfService');

const formatSubmission = (submission) => {
  const data = submission.toObject ? submission.toObject() : submission;
  const student = data.studentId || {};

  return {
    id: data._id || data.id,
    student_id: student._id || data.studentId,
    student_name: student.name || data.student_name,
    writing_image_url: data.writingImageUrl,
    original_text: data.originalText,
    ai_improved_text: data.aiImprovedText,
    portfolio_pdf_url: data.portfolioPdfUrl,
    created_at: data.createdAt
  };
};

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
    const submission = new Submission({
      studentId: student_id,
      writingImageUrl,
      originalText: aiResult.originalText,
      aiImprovedText: aiResult.aiImprovedText
    });
    await submission.save();

    const populated = await submission.populate('studentId', 'name');
    res.status(201).json(formatSubmission(populated));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const finalizePortfolio = async (req, res) => {
  const { submission_id } = req.params;
  const { improved_text } = req.body;

  try {
    const submission = await Submission.findById(submission_id).populate({
      path: 'studentId',
      populate: { path: 'classId', select: 'name' }
    });
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    // 1. Update text if volunteer edited it
    if (improved_text) {
      submission.aiImprovedText = improved_text;
    }

    const student = submission.studentId;

    // 2. Generate PDF
    const pdfUrl = await generatePortfolioPDF(student, submission);

    // 3. Update DB with PDF URL
    submission.portfolioPdfUrl = pdfUrl;
    await submission.save();

    res.json(formatSubmission(submission));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate('studentId', 'name')
      .sort({ createdAt: -1 });
    res.json(submissions.map(formatSubmission));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { uploadSubmission, finalizePortfolio, getSubmissions };
