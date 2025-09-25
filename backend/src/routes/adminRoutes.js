const express = require("express");
const { getDashboard, createTimetable, createTeacher, getTimetables, updateTimetable, deleteTimetable } = require("../controllers/adminController");
const { authMiddleware } = require("../config/auth");
const router = express.Router();

router.get("/dashboard", authMiddleware(["admin"]), getDashboard);
router.post("/timetable", authMiddleware(["admin"]), createTimetable);
router.post("/teacher", authMiddleware(["admin"]), createTeacher);
router.get("/timetable", authMiddleware(["admin"]), getTimetables);
router.put("/timetable/:id", authMiddleware(["admin"]), updateTimetable);
router.delete("/timetable/:id", authMiddleware(["admin"]), deleteTimetable);

module.exports = router;
