import express from "express";
import multer from "multer";
import { uploadClassPhoto } from "../controllers/teacherController.js";
import { authMiddleware } from "../config/auth.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/attendance/photo", authMiddleware(["teacher"]), upload.single("image"), uploadClassPhoto);

export default router;
