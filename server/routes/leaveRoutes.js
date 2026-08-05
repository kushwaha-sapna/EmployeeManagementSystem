










const express = require('express');
const router = express.Router();
const Leave = require('../models/Leave');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Employee Apply Leave
router.post('/apply', protect, async (req, res) => {
  try {
    const { leaveType, startDate, endDate, description } = req.body;

    const leave = await Leave.create({
      employeeId: req.user.id,
      leaveType,
      startDate,
      endDate,
      description,
      status: 'Pending'
    });

    res.status(201).json({
      message: 'Leave applied successfully',
      leave
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// Employee Own Leaves
router.get('/my-leaves', protect, async (req, res) => {
  try {
    const leaves = await Leave.find({
      employeeId: req.user.id
    });

    res.json(leaves);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// Admin Get All Leaves
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate('employeeId');

    res.json(leaves);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// Admin Update Status
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Leave.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status }
    );

    res.json({
      message: 'Status Updated'
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});


router.get('/test', (req, res) => {
  res.json({
    success: true,
    message: 'Leave Route Working'
  });
});

module.exports = router;