const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Marks = require('../models/Marks');

// @route   POST /api/marks
// @desc    Add new marks
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { subject, marks, totalMarks, examDate, remarks } = req.body;

    // Create new marks entry
    const marksEntry = new Marks({
      userId: req.user._id,
      subject,
      marks,
      totalMarks: totalMarks || 100,
      examDate: examDate || Date.now(),
      remarks
    });

    await marksEntry.save();

    res.status(201).json({
      message: 'Marks added successfully',
      marks: marksEntry
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error while adding marks' });
  }
});

// @route   GET /api/marks
// @desc    Get all marks for logged in user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const marks = await Marks.find({ userId: req.user._id }).sort({ examDate: -1 });

    res.json({
      message: 'Marks retrieved successfully',
      count: marks.length,
      marks
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error while fetching marks' });
  }
});

// @route   GET /api/marks/:id
// @desc    Get specific marks by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const marksEntry = await Marks.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!marksEntry) {
      return res.status(404).json({ error: 'Marks not found' });
    }

    res.json({
      message: 'Marks retrieved successfully',
      marks: marksEntry
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error while fetching marks' });
  }
});

// @route   PUT /api/marks/:id
// @desc    Update marks
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const { subject, marks, totalMarks, examDate, remarks } = req.body;

    const marksEntry = await Marks.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!marksEntry) {
      return res.status(404).json({ error: 'Marks not found' });
    }

    // Update fields
    if (subject) marksEntry.subject = subject;
    if (marks !== undefined) marksEntry.marks = marks;
    if (totalMarks) marksEntry.totalMarks = totalMarks;
    if (examDate) marksEntry.examDate = examDate;
    if (remarks !== undefined) marksEntry.remarks = remarks;

    await marksEntry.save();

    res.json({
      message: 'Marks updated successfully',
      marks: marksEntry
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error while updating marks' });
  }
});

// @route   DELETE /api/marks/:id
// @desc    Delete marks
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const marksEntry = await Marks.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!marksEntry) {
      return res.status(404).json({ error: 'Marks not found' });
    }

    res.json({
      message: 'Marks deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error while deleting marks' });
  }
});

module.exports = router;
