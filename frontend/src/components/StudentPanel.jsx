import React, { useState } from "react";
import api from "../api";

export default function StudentPanel({ user }) {
    const [section, setSection] = useState("10A");
    const [data, setData] = useState(null);

    const load = async () => {
        try {
            const r = await api.getStudentData(user?.user?.id ? user.user.id : user.id || user._id, section);
            setData(r.data);
        } catch (e) {
            setData({ error: e.response?.data || e.message });
        }
    };

    return (
        <div>
            <h3 className="font-semibold mb-2">Student Panel</h3>
            <div className="p-3 border rounded mb-4">
                <div className="mb-2">Student ID: <strong>{user?.user?.id || user.id || user._id}</strong></div>
                <input className="p-2 border rounded mb-2 w-full" value={section} onChange={e => setSection(e.target.value)} />
                <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={load}>Load My Data</button>
            </div>

            <div>
                <pre className="text-xs bg-gray-100 p-2 rounded">{JSON.stringify(data, null, 2)}</pre>
            </div>
        </div>
    )
}
