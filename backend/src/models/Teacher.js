import mongoose from "mongoose";

const TeacherSchema = new mongoose.Schema({
    teacher_id: { type: String, unique: true },
    name: String,
    email: { type: String, unique: true },
    password: String,
    subjects: [String],
    sections: [String],
    role: { type: String, default: "teacher" }
});

export default mongoose.model("Teacher", TeacherSchema);
