import React, { useState } from "react";
import api from "../api";

export default function AdminPanel() {
    const [timetable, setTimetable] = useState({ classroom: "Room101", day: "Monday", start_time: "09:00", end_time: "09:50", section: "10A", subject: "Math", teacher_id: "T001" });
    const [dashboard, setDashboard] = useState(null);
    const [msg, setMsg] = useState("");

    const create = async () => {
        setMsg("Creating...");
        try {
            const r = await api.createTimetable(timetable);
            setMsg("Timetable created");
        } catch (e) {
            setMsg("Err: " + (e.response?.data?.message || e.message));
        }
    };

    const loadDashboard = async () => {
        try {
            const r = await api.getDashboard();
            setDashboard(r.data);
        } catch (e) {
            setMsg("Err: " + (e.response?.data?.message || e.message));
        }
    };
    const createDemoAllDays = async () => {
        setMsg("Creating demo timetable...");
        try {
            const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            const payload = days.map(day => ({
                classroom: "Room101",
                day,
                start_time: "00:00",
                end_time: "23:59",
                section: "K23RX",        // use your actual section
                subject: "DemoSubject",
                teacher_id: "T-1758789298086" // your demo teacher id
            }));

            await api.createTimetable(payload);
            setMsg("✅ Demo all-day timetable created for Mon-Sat");
        } catch (e) {
            setMsg("Err: " + (e.response?.data?.message || e.message));
        }
    };

    return (
        <div>
            <h3 className="font-semibold mb-2">Admin Panel</h3>
            <div className="grid grid-cols-2 gap-3">
                <div className="p-3 border rounded">
                    <div className="space-y-2">
                        <input className="w-full p-2 border rounded" value={timetable.classroom} onChange={e => setTimetable({ ...timetable, classroom: e.target.value })} />
                        <input className="w-full p-2 border rounded" value={timetable.day} onChange={e => setTimetable({ ...timetable, day: e.target.value })} />
                        <input className="w-full p-2 border rounded" value={timetable.start_time} onChange={e => setTimetable({ ...timetable, start_time: e.target.value })} />
                        <input className="w-full p-2 border rounded" value={timetable.end_time} onChange={e => setTimetable({ ...timetable, end_time: e.target.value })} />
                        <input className="w-full p-2 border rounded" value={timetable.section} onChange={e => setTimetable({ ...timetable, section: e.target.value })} />
                        <input className="w-full p-2 border rounded" value={timetable.subject} onChange={e => setTimetable({ ...timetable, subject: e.target.value })} />
                        <input className="w-full p-2 border rounded" value={timetable.teacher_id} onChange={e => setTimetable({ ...timetable, teacher_id: e.target.value })} />
                        <div className="flex gap-2">
                            <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={create}>Create Timetable</button>
                            <button className="px-3 py-1 bg-gray-200 rounded" onClick={loadDashboard}>Load Dashboard</button>
                        </div>
                        <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={createDemoAllDays}>
                            Create Demo All-Day Timetable
                        </button>

                        <div className="text-sm text-gray-600 mt-2">{msg}</div>
                    </div>
                </div>

                <div className="p-3 border rounded">
                    <h4 className="font-medium mb-2">Dashboard</h4>
                    {dashboard ? (
                        <div>
                            <pre className="text-xs bg-gray-100 p-2 rounded">{JSON.stringify(dashboard, null, 2)}</pre>
                        </div>
                    ) : <div className="text-gray-500">No data loaded</div>}
                </div>
            </div>
        </div>
    )
}
