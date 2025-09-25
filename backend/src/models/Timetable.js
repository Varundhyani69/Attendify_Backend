import mongoose from "mongoose";

const TimetableSchema = new mongoose.Schema({
    classroom: String,
    day: String,         // e.g., "Monday"
    start_time: String,  // "09:00"
    end_time: String,    // "09:50"
    section: String,
    subject: String,
    teacher_id: String
});

export default mongoose.model("Timetable", TimetableSchema);
