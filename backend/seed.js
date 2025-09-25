import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "./src/config/db.js";
import Admin from "./src/models/Admin.js";
import Teacher from "./src/models/Teacher.js";
import Student from "./src/models/Student.js";
import Timetable from "./src/models/Timetable.js";

(async () => {
    await connectDB();

    await Admin.deleteMany({});
    await Teacher.deleteMany({});
    await Student.deleteMany({});
    await Timetable.deleteMany({});

    const admin = await Admin.create({ admin_id: "A001", name: "Principal", email: "admin@school.com", password: bcrypt.hashSync("admin123", 10) });
    console.log("👑 Admin:", admin.email);

    const t1 = await Teacher.create({ teacher_id: "T001", name: "Mr Sharma", email: "sharma@school.com", password: bcrypt.hashSync("teach123", 10), subjects: ["Math"], sections: ["10A"] });
    console.log("👨‍🏫 Teacher:", t1.email);

    const studs = [];
    for (let i = 1; i <= 6; i++) {
        studs.push({ student_id: `10A-${i}`, name: `Student ${i}`, email: `s${i}@school.com`, section: "10A", parent_email: `parent${i}@mail.com`, password: bcrypt.hashSync("stud123", 10) });
    }
    await Student.insertMany(studs);
    console.log("👨‍🎓 Students:", studs.length);

    await Timetable.create({ classroom: "Room101", day: "Monday", start_time: "09:00", end_time: "09:50", section: "10A", subject: "Math", teacher_id: "T001" });
    console.log("📅 Timetable created");

    process.exit(0);
})();
