import React, { useState, useEffect } from "react";
import api from "../api";
import { Bar, Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend
);

export default function AdminDashboard({ user }) {
    const [stats, setStats] = useState(null);
    const [msg, setMsg] = useState("");
    const [timetableForm, setTimetableForm] = useState({
        classroom: "",
        day: "",
        start_time: "",
        end_time: "",
        section: "",
        subject: "",
        teacher_id: "",
    });
    const [timetables, setTimetables] = useState([]);
    const [editingId, setEditingId] = useState(null);

    // Load dashboard stats
    const loadDashboard = async () => {
        try {
            const r = await api.getDashboard();
            setStats(r.data);
        } catch (e) {
            setMsg("Error: " + (e.response?.data?.message || e.message));
        }
    };

    // Load timetables list
    const loadTimetables = async () => {
        try {
            const r = await api.getTimetables();
            setTimetables(r.data);
        } catch (e) {
            setMsg("Error: " + (e.response?.data?.message || e.message));
        }
    };

    // Create timetable
    const createTimetable = async () => {
        try {
            await api.createTimetable(timetableForm);
            setMsg("✅ Timetable created successfully");
            setTimetableForm({
                classroom: "",
                day: "",
                start_time: "",
                end_time: "",
                section: "",
                subject: "",
                teacher_id: "",
            });
            loadTimetables();
        } catch (e) {
            setMsg("Error: " + (e.response?.data?.message || e.message));
        }
    };

    // Update timetable
    const updateTimetable = async (id) => {
        try {
            await api.updateTimetable(id, timetableForm);
            setMsg("✅ Timetable updated successfully");
            setEditingId(null);
            setTimetableForm({
                classroom: "",
                day: "",
                start_time: "",
                end_time: "",
                section: "",
                subject: "",
                teacher_id: "",
            });
            loadTimetables();
        } catch (e) {
            setMsg("Error: " + (e.response?.data?.message || e.message));
        }
    };

    // Delete timetable
    const deleteTimetable = async (id) => {
        try {
            await api.deleteTimetable(id);
            setMsg("🗑️ Timetable deleted");
            loadTimetables();
        } catch (e) {
            setMsg("Error: " + (e.response?.data?.message || e.message));
        }
    };

    // Load data on mount
    useEffect(() => {
        loadTimetables();
    }, []);

    return (
        <div>
            <h3 className="text-lg font-semibold mb-2">Welcome Admin, {user.name}</h3>

            <button
                className="bg-blue-600 text-white px-3 py-1 rounded mb-3"
                onClick={loadDashboard}
            >
                Load Dashboard
            </button>

            {msg && <div className="text-red-600 mb-2">{msg}</div>}

            {/* --- Timetable Form --- */}
            <div className="p-3 border rounded bg-gray-50 mb-4">
                <h4 className="font-medium mb-2">
                    {editingId ? "Edit Timetable" : "Create Timetable"}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                    <input
                        placeholder="Classroom"
                        value={timetableForm.classroom}
                        onChange={(e) =>
                            setTimetableForm({ ...timetableForm, classroom: e.target.value })
                        }
                        className="border p-1 rounded"
                    />
                    <input
                        placeholder="Day"
                        value={timetableForm.day}
                        onChange={(e) =>
                            setTimetableForm({ ...timetableForm, day: e.target.value })
                        }
                        className="border p-1 rounded"
                    />
                    <input
                        placeholder="Start Time (HH:MM)"
                        value={timetableForm.start_time}
                        onChange={(e) =>
                            setTimetableForm({ ...timetableForm, start_time: e.target.value })
                        }
                        className="border p-1 rounded"
                    />
                    <input
                        placeholder="End Time (HH:MM)"
                        value={timetableForm.end_time}
                        onChange={(e) =>
                            setTimetableForm({ ...timetableForm, end_time: e.target.value })
                        }
                        className="border p-1 rounded"
                    />
                    <input
                        placeholder="Section"
                        value={timetableForm.section}
                        onChange={(e) =>
                            setTimetableForm({ ...timetableForm, section: e.target.value })
                        }
                        className="border p-1 rounded"
                    />
                    <input
                        placeholder="Subject"
                        value={timetableForm.subject}
                        onChange={(e) =>
                            setTimetableForm({ ...timetableForm, subject: e.target.value })
                        }
                        className="border p-1 rounded"
                    />
                    <input
                        placeholder="Teacher ID"
                        value={timetableForm.teacher_id}
                        onChange={(e) =>
                            setTimetableForm({ ...timetableForm, teacher_id: e.target.value })
                        }
                        className="border p-1 rounded"
                    />
                </div>
                {editingId ? (
                    <button
                        onClick={() => updateTimetable(editingId)}
                        className="mt-2 bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                        Update Timetable
                    </button>
                ) : (
                    <button
                        onClick={createTimetable}
                        className="mt-2 bg-green-600 text-white px-3 py-1 rounded"
                    >
                        Save Timetable
                    </button>
                )}
            </div>

            {/* --- Timetable List --- */}
            <div className="p-3 border rounded bg-gray-50 mb-4">
                <h4 className="font-medium mb-2">All Timetables</h4>
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="p-2 border">Classroom</th>
                            <th className="p-2 border">Day</th>
                            <th className="p-2 border">Time</th>
                            <th className="p-2 border">Section</th>
                            <th className="p-2 border">Subject</th>
                            <th className="p-2 border">Teacher</th>
                            <th className="p-2 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {timetables.map((t) => (
                            <tr key={t._id}>
                                <td className="p-2 border">{t.classroom}</td>
                                <td className="p-2 border">{t.day}</td>
                                <td className="p-2 border">
                                    {t.start_time} - {t.end_time}
                                </td>
                                <td className="p-2 border">{t.section}</td>
                                <td className="p-2 border">{t.subject}</td>
                                <td className="p-2 border">{t.teacher_id}</td>
                                <td className="p-2 border">
                                    <button
                                        onClick={() => {
                                            setEditingId(t._id);
                                            setTimetableForm({
                                                classroom: t.classroom,
                                                day: t.day,
                                                start_time: t.start_time,
                                                end_time: t.end_time,
                                                section: t.section,
                                                subject: t.subject,
                                                teacher_id: t.teacher_id,
                                            });
                                        }}
                                        className="bg-yellow-500 text-white px-2 py-1 mr-2 rounded"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => deleteTimetable(t._id)}
                                        className="bg-red-600 text-white px-2 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* --- Dashboard stats remain unchanged --- */}
            {stats && (
                <div className="space-y-6">
                    <div className="p-3 border rounded bg-gray-50">
                        <h4 className="font-medium mb-2">Attendance Overview</h4>
                        <Bar
                            data={{
                                labels: stats.attendanceStats.map((s) => s._id),
                                datasets: [
                                    {
                                        label: "Average Present Students",
                                        data: stats.attendanceStats.map((s) => s.avgPresent || 0),
                                        backgroundColor: "rgba(37, 99, 235, 0.6)",
                                    },
                                ],
                            }}
                        />
                    </div>

                    <div className="p-3 border rounded bg-gray-50">
                        <h4 className="font-medium mb-2">Engagement Trends</h4>
                        <Line
                            data={{
                                labels: stats.engagementStats.map((s) => s._id),
                                datasets: [
                                    {
                                        label: "Average Attention",
                                        data: stats.engagementStats.map((s) => s.avgAttention || 0),
                                        borderColor: "rgba(34,197,94,1)",
                                        backgroundColor: "rgba(34,197,94,0.2)",
                                        fill: true,
                                    },
                                ],
                            }}
                        />
                    </div>

                    <div className="p-3 border rounded bg-gray-50">
                        <h4 className="font-medium">Summary</h4>
                        <p>Total Teachers: {stats.teachersCount}</p>
                        <p>Total Students: {stats.studentsCount}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
