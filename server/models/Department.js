const mongoose = require('mongoose');

const DepartmentSchema = new mongoose.Schema({
  depName: { type: String, required: true, unique: true },
}, { timestamps: true });

module.exports = mongoose.model('Department', DepartmentSchema);




