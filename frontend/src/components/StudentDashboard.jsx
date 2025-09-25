import React, { useState } from "react";
import api from "../api";
import { Bar } from "react-chartjs-2";

export default function StudentDashboard({ user }) {
    const [data, setData] = useState(null);
    const [msg, setMsg] = useState("");

    const loadData = async () => {
        try {
            const r = await api.getStudentData(user.id, "10A");
            setData(r.data);
        } catch (e) {
            setMsg("Error: " + (e.response?.data?.message || e.message));
        }
    };

    return (
        <div>
            <h3 className="text-lg font-semibold mb-2">Welcome Student, {user.name}</h3>

            <button
                className="bg-green-600 text-white px-3 py-1 rounded mb-3"
                onClick={loadData}
            >
                Load My Data
            </button>

            {msg && <div className="text-red-600">{msg}</div>}

            {data && (
                <div className="p-3 border rounded bg-gray-50 space-y-4">
                    <div>
                        <h4 className="font-medium mb-2">My Attendance</h4>
                        <Bar
                            data={{
                                labels: data.attendance.map((a) => a.date),
                                datasets: [
                                    {
                                        label: "Present (1=Yes, 0=No)",
                                        data: data.attendance.map((a) =>
                                            a.records.some((r) => r.present) ? 1 : 0
                                        ),
                                        backgroundColor: "rgba(59,130,246,0.6)",
                                    },
                                ],
                            }}
                        />
                    </div>

                    <div>
                        <h4 className="font-medium mb-2">My Engagement</h4>
                        <Bar
                            data={{
                                labels: data.engagement.map((e) => e.date),
                                datasets: [
                                    {
                                        label: "Avg Attention",
                                        data: data.engagement.map((e) => e.avg_attention),
                                        backgroundColor: "rgba(16,185,129,0.6)",
                                    },
                                ],
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
