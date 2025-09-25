import Attendance from "../models/Attendance.js";
import Engagement from "../models/Engagement.js";
import Teacher from "../models/Teacher.js";
import Student from "../models/Student.js";
import Timetable from "../models/Timetable.js";
import bcrypt from "bcryptjs";

export const getDashboard = async (req, res) => {
    try {
        const attendanceStats = await Attendance.aggregate([
            {
                $group: {
                    _id: "$section",
                    sessions: { $sum: 1 },
                    avgPresent: {
                        $avg: {
                            $size: {
                                $filter: {
                                    input: "$records",
                                    cond: { $eq: ["$$this.present", true] }
                                }
                            }
                        }
                    }
                }
            }
        ]);

        const engagementStats = await Engagement.aggregate([
            { $group: { _id: "$section", avgAttention: { $avg: "$avg_attention" } } }
        ]);

        const teachers = await Teacher.find({}).lean();
        const students = await Student.find({}).lean();

        res.json({
            attendanceStats,
            engagementStats,
            teachersCount: teachers.length,
            studentsCount: students.length
        });
    } catch (err) {
        console.error("❌ Dashboard error:", err.message);
        res.status(500).json({ error: err.message });
    }
};

// in your adminController.js
export const createTimetable = async (req, res) => {
    try {
        const payload = req.body; // could be single or array
        let timetables;

        if (Array.isArray(payload)) {
            timetables = await Timetable.insertMany(payload);
        } else {
            timetables = await Timetable.create(payload);
        }

        res.json({ timetable: timetables });
    } catch (err) {
        console.error("❌ Timetable create error:", err.message);
        res.status(500).json({ error: err.message });
    }
};


export const createTeacher = async (req, res) => {
    try {
        const { teacher_id, name, email, password, subjects, sections } = req.body;
        const existing = await Teacher.findOne({ email });
        if (existing) return res.status(400).json({ message: "Teacher exists" });

        const hashedPass = bcrypt.hashSync(password, 10);
        const t = await Teacher.create({
            teacher_id,
            name,
            email,
            password: hashedPass,
            subjects,
            sections
        });
        res.json({ teacher: t });
    } catch (err) {
        console.error("❌ Teacher create error:", err.message);
        res.status(500).json({ error: err.message });
    }
};


// ✅ Get all timetables
export const getTimetables = async (req, res) => {
    try {
        const timetables = await Timetable.find().lean();
        res.json(timetables);
    } catch (err) {
        console.error("❌ Timetable fetch error:", err.message);
        res.status(500).json({ error: err.message });
    }
};

// ✅ Update a timetable by ID
export const updateTimetable = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updated = await Timetable.findByIdAndUpdate(id, updates, { new: true });
        if (!updated) {
            return res.status(404).json({ message: "Timetable not found" });
        }

        res.json({ timetable: updated });
    } catch (err) {
        console.error("❌ Timetable update error:", err.message);
        res.status(500).json({ error: err.message });
    }
};

// ✅ Delete a timetable by ID
export const deleteTimetable = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Timetable.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Timetable not found" });
        }

        res.json({ message: "Timetable deleted successfully" });
    } catch (err) {
        console.error("❌ Timetable delete error:", err.message);
        res.status(500).json({ error: err.message });
    }
};
