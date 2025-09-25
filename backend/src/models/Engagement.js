import mongoose from "mongoose";

const EngagementSchema = new mongoose.Schema({
    classroom: String,
    section: String,
    subject: String,
    teacher_id: String,
    date: String,
    time: String,
    faces_detected: Number,
    avg_attention: Number,
    created_at: { type: Date, default: Date.now }
});

export default mongoose.model("Engagement", EngagementSchema);
