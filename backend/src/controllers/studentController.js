import Student from "../models/Student.js";
import Attendance from "../models/Attendance.js";
import Engagement from "../models/Engagement.js";
import { generateEmbedding } from "../utils/aiClient.js";
import fs from "fs";

export const registerWithPhoto = async (req, res) => {
    try {
        const { student_id, name, email, section, parent_email, password } = req.body;
        const photo = req.file; // multer

        if (!photo) return res.status(400).json({ message: "photo required" });

        // get embedding from AI service
        const ai = await generateEmbedding(photo.path);
        if (!ai.embedding) return res.status(400).json({ message: "No face found" });

        const student = await Student.create({
            student_id,
            name,
            email,
            section,
            parent_email,
            face_embedding: ai.embedding,
            password // ⚠️ should be hashed in production
        });

        // remove temp file
        try {
            fs.unlinkSync(photo.path);
        } catch (e) {
            console.warn("⚠️ Failed to delete temp file:", e.message);
        }

        res.json({ student });
    } catch (err) {
        console.error("❌ Student register error:", err.message);
        res.status(500).json({ error: err.message });
    }
};

export const getStudentData = async (req, res) => {
    try {
        const { student_id } = req.params;
        const attendance = await Attendance.find({ "records.student_id": student_id });
        const engagement = await Engagement.find({ section: req.query.section });
        res.json({ attendance, engagement });
    } catch (err) {
        console.error("❌ Student fetch error:", err.message);
        res.status(500).json({ error: err.message });
    }
};
