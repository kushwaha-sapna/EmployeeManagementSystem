import express from "express";
import Employee from "../models/Employee.js";
import Attendance from "../models/Attendance.js";
import Leave from "../models/Leave.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {

    const totalEmployees =
      await Employee.countDocuments();

    const presentEmployees =
      await Attendance.countDocuments({
        status: "Present",
      });

    const absentEmployees =
      await Attendance.countDocuments({
        status: "Absent",
      });

    const pendingLeaves =
      await Leave.countDocuments({
        status: "Pending",
      });

    res.json({
      success: true,

      stats: {
        totalEmployees,
        presentEmployees,
        absentEmployees,
        pendingLeaves,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;