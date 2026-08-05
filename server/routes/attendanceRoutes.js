

const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// ================= 1. EMPLOYEE SIDE: MARK TODAY'S ATTENDANCE =================
router.post('/mark', protect, async (req, res) => {
  const today = new Date().toISOString().split('T')[0]; // Get current date (YYYY-MM-DD)
  const time = new Date().toLocaleTimeString();

  try {
    const alreadyMarked = await Attendance.findOne({ employeeId: req.user.id, date: today });
    if (alreadyMarked) {
      return res.status(400).json({ message: 'Attendance already marked for today!' });
    }

    const attendance = new Attendance({
      employeeId: req.user.id,
      date: today,
      time: time,
      status: 'Present'
    });

    await attendance.save();
    res.status(201).json({ message: 'Attendance marked successfully!', attendance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= 2. NEW: EMPLOYEE SIDE - GET TODAY'S ATTENDANCE STATUS =================
router.get('/employee/today', protect, async (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  try {
    const log = await Attendance.findOne({ employeeId: req.user.id, date: today });
    if (log) {
      res.json({ status: log.status });
    } else {
      res.json({ status: 'Not Marked' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= 3. NEW: EMPLOYEE SIDE - GET PERSONAL ATTENDANCE LOGS =================
router.get('/employee/my-history', protect, async (req, res) => {
  try {
    const history = await Attendance.find({ employeeId: req.user.id }).sort({ date: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= 4. ADMIN SIDE: VIEW ALL ATTENDANCE LOGS =================
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  try {
    const logs = await Attendance.find().populate('employeeId', 'name email designation');
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;