import express from "express";
import multer from "multer";
import {
    registerAdmin,
    registerTeacher,
    registerStudent,
    login
} from "../controllers/authController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" }); // temporary storage

router.post("/register/admin", registerAdmin);
router.post("/register/teacher", registerTeacher);
router.post("/register/student", upload.single("image"), registerStudent); // <-- multer here
router.post("/login", login);

export default router;
