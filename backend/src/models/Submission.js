const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  writingImageUrl: {
    type: String
  },
  originalText: {
    type: String
  },
  aiImprovedText: {
    type: String
  },
  portfolioPdfUrl: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
