// src/api.js
import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

const client = axios.create({
    baseURL: BASE,
    timeout: 20000,
});

let token = null;
const logs = [];

export function setToken(t) {
    token = t;
    localStorage.setItem("token", t); // persist
    client.defaults.headers.common["Authorization"] = token ? `Bearer ${token}` : "";
}

export function getLogs() {
    return logs;
}
function pushLog(item) {
    logs.unshift({ ts: new Date().toISOString(), ...item });
    if (logs.length > 200) logs.length = 200;
}

client.interceptors.request.use(
    (cfg) => {
        pushLog({
            type: "request",
            method: cfg.method.toUpperCase(),
            url: cfg.url,
            data: cfg.data ? cfg.data : null,
            headers: cfg.headers,
        });
        return cfg;
    },
    (e) => Promise.reject(e)
);

client.interceptors.response.use(
    (resp) => {
        pushLog({
            type: "response",
            status: resp.status,
            url: resp.config.url,
            data: resp.data,
        });
        return resp;
    },
    (err) => {
        const resp = err.response;
        pushLog({
            type: "error",
            message: err.message,
            status: resp?.status,
            data: resp?.data,
        });
        return Promise.reject(err);
    }
);

export default {
    // Auth
    registerAdmin: (payload) => client.post("/api/auth/register/admin", payload),
    registerTeacher: (payload) => client.post("/api/auth/register/teacher", payload),
    registerStudent: (formData) =>
        client.post("/api/auth/register/student", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),
    login: (payload) => client.post("/api/auth/login", payload),

    // Admin
    getDashboard: () => client.get("/api/admin/dashboard"),

    // Timetable CRUD
    getTimetables: () => client.get("/api/admin/timetable"),
    createTimetable: (payload) => client.post("/api/admin/timetable", payload),
    updateTimetable: (id, payload) => client.put(`/api/admin/timetable/${id}`, payload),
    deleteTimetable: (id) => client.delete(`/api/admin/timetable/${id}`),

    // Teacher
    uploadClassPhoto: (form) =>
        client.post("/api/teacher/attendance/photo", form, {
            headers: { "Content-Type": "multipart/form-data" },
        }),
    manualCorrection: (payload) => client.patch("/api/teacher/attendance/manual", payload),

    // Student
    getStudentData: (id, section) =>
        client.get(`/api/student/${id}`, { params: { section } }),
};
