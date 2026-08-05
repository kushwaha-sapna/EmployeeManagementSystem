const express = require('express');
const router = express.Router();
const Department = require('../models/Department');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/add', protect, adminOnly, async (req, res) => {
  try {
    const newDep = new Department({ depName: req.body.depName });
    await newDep.save();
    res.status(201).json(newDep);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/', protect, async (req, res) => {
  try { res.json(await Department.find()); } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const updated = await Department.findByIdAndUpdate(req.params.id, { depName: req.body.depName }, { new: true });
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: 'Department erased' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;