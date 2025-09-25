import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema({
    admin_id: { type: String, unique: true },
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, default: "admin" }
});

export default mongoose.model("Admin", AdminSchema);
