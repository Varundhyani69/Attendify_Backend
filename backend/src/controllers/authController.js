import bcrypt from "bcryptjs";
import { generateToken } from "../config/auth.js";
import Admin from "../models/Admin.js";
import Teacher from "../models/Teacher.js";
import Student from "../models/Student.js";

// helpers
function hashPassword(p) {
    return bcrypt.hashSync(p, 10);
}
function comparePassword(p, h) {
    return bcrypt.compareSync(p, h);
}

// ============================
// REGISTER ADMIN
// ============================
export const registerAdmin = async (req, res) => {
    try {
        const { admin_id, name, email, password } = req.body;

        const existing = await Admin.findOne({ $or: [{ admin_id }, { email }] });
        if (existing) {
            return res
                .status(400)
                .json({ message: "Admin already exists with this ID or email" });
        }

        const admin = await Admin.create({
            admin_id,
            name,
            email,
            password: hashPassword(password),
        });

        res.json({ admin });
    } catch (err) {
        console.error("❌ Error registering admin:", err.message);
        res.status(500).json({ error: err.message });
    }
};

// ============================
// REGISTER TEACHER
// ============================
export const registerTeacher = async (req, res) => {
    try {
        const {
            teacher_id,
            name,
            email,
            password,
            subjects = [],
            sections = [],
        } = req.body;

        const existing = await Teacher.findOne({ $or: [{ teacher_id }, { email }] });
        if (existing) {
            return res
                .status(400)
                .json({ message: "Teacher already exists with this ID or email" });
        }

        const teacher = await Teacher.create({
            teacher_id,
            name,
            email,
            password: hashPassword(password),
            subjects,
            sections,
        });

        res.json({ teacher });
    } catch (err) {
        console.error("❌ Error registering teacher:", err.message);
        res.status(500).json({ error: err.message });
    }
};

// ============================
// REGISTER STUDENT
// ============================
export const registerStudent = async (req, res) => {
    try {
        const { student_id, name, email, password, section, parent_email } =
            req.body;

        if (!student_id || !name || !email) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const existing = await Student.findOne({ $or: [{ student_id }, { email }] });
        if (existing) {
            return res
                .status(400)
                .json({ message: "Student already exists with this ID or email" });
        }

        // Optional: handle photo
        const photo = req.file;
        let face_embedding = null;

        if (photo) {
            // mocked numeric embedding (to avoid CastError)
            face_embedding = [0.1, 0.2, 0.3, 0.4, 0.5];
        }

        const student = await Student.create({
            student_id,
            name,
            email,
            section,
            parent_email,
            password: hashPassword(password), // ✅ always hashed
            face_embedding,
        });

        res.json({ student });
    } catch (err) {
        console.error("❌ Error registering student:", err.message);
        res.status(500).json({ error: err.message });
    }
};

// ============================
// LOGIN (ANY ROLE)
// ============================
async function loginModel(Model, identifier, password) {
    const user = await Model.findOne({
        $or: [
            { email: identifier },
            { student_id: identifier },
            { teacher_id: identifier },
            { admin_id: identifier },
        ],
    });

    console.log("🔍 Login attempt", { identifier, password, found: !!user });

    if (!user) return null;
    if (!comparePassword(password, user.password)) {
        console.log("❌ Password mismatch for", identifier);
        return null;
    }
    return user;
}

export const login = async (req, res) => {
    try {
        const { identifier, password } = req.body;

        let user = await loginModel(Admin, identifier, password);
        let role = "admin";

        if (!user) {
            user = await loginModel(Teacher, identifier, password);
            role = "teacher";
        }

        if (!user) {
            user = await loginModel(Student, identifier, password);
            role = "student";
        }

        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = generateToken({
            id: user._id,
            role,
            name: user.name,
            email: user.email,
        });

        res.json({
            token,
            role,
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (err) {
        console.error("❌ Error logging in:", err.message);
        res.status(500).json({ error: err.message });
    }
};
