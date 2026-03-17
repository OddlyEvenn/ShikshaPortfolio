const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  rollNo: {
    type: String,
    required: true,
    trim: true
  },
  photoUrl: {
    type: String
  }
}, { timestamps: true });

studentSchema.index({ classId: 1, rollNo: 1 }, { unique: true });

module.exports = mongoose.model('Student', studentSchema);
