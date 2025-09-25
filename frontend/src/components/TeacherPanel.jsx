import React, { useState } from "react";
import api from "../api";

export default function TeacherPanel() {
    const [classroom, setClassroom] = useState("Room101");
    const [file, setFile] = useState(null);
    const [resp, setResp] = useState(null);
    const [attendanceId, setAttendanceId] = useState("");
    const [corrections, setCorrections] = useState("");

    const upload = async () => {
        if (!file) return alert("pick file");
        const fd = new FormData();
        fd.append("classroom", classroom);
        fd.append("image", file);
        try {
            const r = await api.uploadClassPhoto(fd);
            setResp(r.data);
            // ✅ fix: attendanceDoc instead of attendance
            setAttendanceId(r.data.attendanceDoc?._id || "");
        } catch (e) {
            setResp({ error: e.response?.data || e.message });
        }
    };

    const manual = async () => {
        if (!attendanceId || !corrections)
            return alert("provide attendanceId and corrections JSON");
        try {
            const updates = JSON.parse(corrections);
            const r = await api.manualCorrection({ attendanceId, updates });
            setResp(r.data);
        } catch (e) {
            setResp({ error: e.response?.data || e.message });
        }
    };

    return (
        <div>
            <h3 className="font-semibold mb-2">Teacher Panel</h3>

            <div className="p-3 border rounded mb-4">
                <label className="block text-sm mb-1">Classroom</label>
                <input
                    value={classroom}
                    onChange={(e) => setClassroom(e.target.value)}
                    className="w-full p-2 border rounded mb-2"
                />

                <label className="block text-sm mb-1">Upload class photo</label>
                <input type="file" onChange={(e) => setFile(e.target.files[0])} />

                <div className="mt-2">
                    <button
                        className="px-3 py-1 bg-green-600 text-white rounded"
                        onClick={upload}
                    >
                        Upload & Process
                    </button>
                </div>
            </div>

            <div className="p-3 border rounded mb-4">
                <h4 className="font-medium">Manual Correction</h4>
                <div className="text-sm text-gray-600 mb-2">
                    Provide attendanceId and corrections array JSON like:{" "}
                    <code>[{"{"}"student_id":"10A-1","present":true{"}"}]</code>
                </div>
                <input
                    placeholder="attendanceId"
                    value={attendanceId}
                    onChange={(e) => setAttendanceId(e.target.value)}
                    className="w-full p-2 border rounded mb-2"
                />
                <textarea
                    value={corrections}
                    onChange={(e) => setCorrections(e.target.value)}
                    className="w-full p-2 border rounded h-24"
                />
                <div className="mt-2">
                    <button
                        className="px-3 py-1 bg-yellow-600 text-white rounded"
                        onClick={manual}
                    >
                        Apply Correction
                    </button>
                </div>
            </div>

            <div>
                <h4 className="font-medium">Last Response</h4>
                <pre className="text-xs bg-gray-100 p-2 rounded">
                    {JSON.stringify(resp, null, 2)}
                </pre>
            </div>
        </div>
    );
}
