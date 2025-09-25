import React, { useState } from "react";
import AuthForm from "./components/AuthForm.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import TeacherDashboard from "./components/TeacherDashboard.jsx";
import StudentDashboard from "./components/StudentDashboard.jsx";

export default function App() {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [user, setUser] = useState(null);

  const onLogin = (token, role, user) => {
    setToken(token);
    setRole(role);
    setUser(user);
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    setUser(null);
  };

  if (!token) {
    return <AuthForm onLogin={onLogin} />;
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Smart Attendance System</h2>
        <button onClick={logout} className="bg-red-600 text-white px-3 py-1 rounded">
          Logout
        </button>
      </div>

      {role === "admin" && <AdminDashboard user={user} />}
      {role === "teacher" && <TeacherDashboard user={user} />}
      {role === "student" && <StudentDashboard user={user} />}
    </div>
  );
}
