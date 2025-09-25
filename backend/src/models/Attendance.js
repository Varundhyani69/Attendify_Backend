import mongoose from "mongoose";

const AttendanceSchema = new mongoose.Schema({
    classroom: String,
    section: String,
    subject: String,
    teacher_id: String,
    date: String,   // "YYYY-MM-DD"
    session: String,
    records: [
        {
            student_id: String,
            present: Boolean,
            confidence: Number
        }
    ],
    created_at: { type: Date, default: Date.now }
});

export default mongoose.model("Attendance", AttendanceSchema);
