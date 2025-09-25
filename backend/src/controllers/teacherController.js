import axios from "axios";
import FormData from "form-data";
import fs from "fs";

export const uploadClassPhoto = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "No file uploaded" });

        const formData = new FormData();
        formData.append("image", fs.createReadStream(req.file.path));
        formData.append("classroom", req.body.classroom);

        const { data } = await axios.post(
            process.env.AI_SERVICE_URL + "/api/process-attendance",
            formData,
            { headers: formData.getHeaders() }
        );

        fs.unlinkSync(req.file.path);
        res.json(data);
    } catch (err) {
        console.error("❌ uploadClassPhoto error:", err.message);
        res.status(500).json({ error: err.message });
    }
};
