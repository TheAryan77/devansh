const mongoose = require('mongoose');

const marksSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: [true, 'Please provide a subject name'],
    trim: true
  },
  marks: {
    type: Number,
    required: [true, 'Please provide marks'],
    min: 0,
    max: 100
  },
  totalMarks: {
    type: Number,
    default: 100
  },
  examDate: {
    type: Date,
    default: Date.now
  },
  remarks: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Marks', marksSchema);
