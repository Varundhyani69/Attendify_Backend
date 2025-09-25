import React, { useState } from "react";
import api, { setToken } from "../api";

export default function AuthForm({ onLogin }) {
    const [mode, setMode] = useState("login");
    const [form, setForm] = useState({
        identifier: "",
        password: "",
        name: "",
        email: "",
        student_id: "",
        section: "",
        parent_email: "",
    });
    const [file, setFile] = useState(null);
    const [msg, setMsg] = useState("");

    const onChange = (k) => (e) =>
        setForm((prev) => ({ ...prev, [k]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setMsg("Working...");
        try {
            if (mode === "login") {
                const resp = await api.login({
                    identifier: form.identifier,
                    password: form.password,
                });
                const { token, role, user } = resp.data;

                setToken(token); // ✅ save & attach token automatically

                setMsg("Login success ✅");
                onLogin(token, role, user);
            } else if (mode === "register-admin") {
                await api.registerAdmin({
                    admin_id: `A-${Date.now()}`,
                    name: form.name,
                    email: form.email,
                    password: form.password,
                });
                setMsg("Admin registered");
            } else if (mode === "register-teacher") {
                await api.registerTeacher({
                    teacher_id: `T-${Date.now()}`,
                    name: form.name,
                    email: form.email,
                    password: form.password,
                });
                setMsg("Teacher registered");
            } else if (mode === "register-student") {
                const fd = new FormData();
                fd.append("student_id", form.student_id || `S-${Date.now()}`);
                fd.append("name", form.name);
                fd.append("email", form.email);
                fd.append("section", form.section || "10A");
                fd.append("parent_email", form.parent_email || "");
                fd.append("password", form.password || "stud123");
                if (file) fd.append("image", file);
                await api.registerStudent(fd);
                setMsg("Student registered");
            }
        } catch (err) {
            setMsg("Error: " + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div>
            <div className="flex gap-2 mb-4">
                <button
                    type="button"
                    className={`px-2 py-1 rounded ${mode === "login" ? "bg-blue-600 text-white" : "bg-gray-100"
                        }`}
                    onClick={() => setMode("login")}
                >
                    Login
                </button>
                <button
                    type="button"
                    className={`px-2 py-1 rounded ${mode === "register-admin" ? "bg-blue-600 text-white" : "bg-gray-100"
                        }`}
                    onClick={() => setMode("register-admin")}
                >
                    Register Admin
                </button>
                <button
                    type="button"
                    className={`px-2 py-1 rounded ${mode === "register-teacher" ? "bg-blue-600 text-white" : "bg-gray-100"
                        }`}
                    onClick={() => setMode("register-teacher")}
                >
                    Register Teacher
                </button>
                <button
                    type="button"
                    className={`px-2 py-1 rounded ${mode === "register-student" ? "bg-blue-600 text-white" : "bg-gray-100"
                        }`}
                    onClick={() => setMode("register-student")}
                >
                    Register Student
                </button>
            </div>

            <form onSubmit={submit} className="space-y-3">
                {mode !== "login" && (
                    <input
                        placeholder="Name"
                        value={form.name}
                        onChange={onChange("name")}
                        className="w-full p-2 border rounded"
                    />
                )}
                {mode !== "login" && (
                    <input
                        placeholder="Email"
                        value={form.email}
                        onChange={onChange("email")}
                        className="w-full p-2 border rounded"
                    />
                )}

                {mode === "register-student" && (
                    <>
                        <input
                            placeholder="Student ID"
                            value={form.student_id}
                            onChange={onChange("student_id")}
                            className="w-full p-2 border rounded"
                        />
                        <input
                            placeholder="Section"
                            value={form.section}
                            onChange={onChange("section")}
                            className="w-full p-2 border rounded"
                        />
                        <input
                            placeholder="Parent Email"
                            value={form.parent_email}
                            onChange={onChange("parent_email")}
                            className="w-full p-2 border rounded"
                        />
                    </>
                )}

                {mode === "login" && (
                    <>
                        <input
                            placeholder="Identifier (email or ID)"
                            value={form.identifier}
                            onChange={onChange("identifier")}
                            className="w-full p-2 border rounded"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={onChange("password")}
                            className="w-full p-2 border rounded"
                        />
                    </>
                )}

                {mode !== "login" && (
                    <input
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={onChange("password")}
                        className="w-full p-2 border rounded"
                    />
                )}

                {mode === "register-student" && (
                    <div>
                        <label className="block text-sm">Upload face photo (optional)</label>
                        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
                    </div>
                )}

                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-green-600 text-white rounded" type="submit">
                        Submit
                    </button>
                    <div className="text-sm text-gray-600 pt-2">{msg}</div>
                </div>
            </form>
        </div>
    );
}
