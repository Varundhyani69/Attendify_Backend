import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
    student_id: { type: String, unique: true },
    name: String,
    email: { type: String, unique: true, sparse: true },
    section: String,
    parent_email: String,
    face_embedding: { type: [Number], default: [] },
    password: String,
    role: { type: String, default: "student" }
});

export default mongoose.model("Student", StudentSchema);
