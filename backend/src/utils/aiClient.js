import axios from "axios";

const AI_URL = process.env.AI_SERVICE_URL || "http://localhost:5000";
const MOCK = process.env.MOCK_AI === "true";

// ============ ATTENDANCE ============
export async function processAttendance(imagePath, classroom) {
    if (MOCK) {
        return {
            faces_detected: 3,
            matched_students: [
                { student_id: "1", confidence: 0.95 },
                { student_id: "2", confidence: 0.92 }
            ]
        };
    }

    const formData = new FormData();
    formData.append("classroom", classroom);
    formData.append("image", fs.createReadStream(imagePath));

    const { data } = await axios.post(`${AI_URL}/attendance`, formData, {
        headers: formData.getHeaders(),
    });
    return data;
}

// ============ ENGAGEMENT ============
export async function processEngagement(imagePath, classroom) {
    if (MOCK) {
        return { average_attention: 75 };
    }

    const formData = new FormData();
    formData.append("classroom", classroom);
    formData.append("image", fs.createReadStream(imagePath));

    const { data } = await axios.post(`${AI_URL}/engagement`, formData, {
        headers: formData.getHeaders(),
    });
    return data;
}

// ============ EMBEDDING ============
export async function generateEmbedding(imagePath) {
    if (MOCK) {
        return { embedding: [0.1, 0.2, 0.3, 0.4, 0.5] };
    }

    const formData = new FormData();
    formData.append("image", fs.createReadStream(imagePath));

    const { data } = await axios.post(`${AI_URL}/embedding`, formData, {
        headers: formData.getHeaders(),
    });
    return data;
}
