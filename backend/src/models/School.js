const mongoose = require('mongoose');

const schoolSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'SVP School',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('School', schoolSchema);
