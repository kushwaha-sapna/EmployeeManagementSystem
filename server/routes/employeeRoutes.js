const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, adminOnly, async (req, res) => {
  try { res.json(await User.find({ role: 'employee' }).populate('department')); } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/add', protect, adminOnly, async (req, res) => {
  try {
    const exists = await User.findOne({ email: req.body.email });
    if (exists) return res.status(400).json({ message: 'Email context registered already.' });
    
    const newEmp = new User(req.body);
    await newEmp.save();
    res.status(201).json({ message: 'Success' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const data = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(data);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;