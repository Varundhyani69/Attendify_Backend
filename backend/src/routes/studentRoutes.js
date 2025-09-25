const express = require("express");
const multer = require("multer");
const { registerWithPhoto, getStudentData } = require("../controllers/studentController");
const { authMiddleware } = require("../config/auth");
const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/register/photo", authMiddleware(["admin", "teacher"]), upload.single("image"), registerWithPhoto);
router.get("/:student_id", authMiddleware(["student", "admin", "teacher"]), getStudentData);

module.exports = router;
