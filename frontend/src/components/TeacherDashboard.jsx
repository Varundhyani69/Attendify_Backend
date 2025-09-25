import React, { useState } from "react";
import TeacherPanel from "./TeacherPanel.jsx";
import { Line } from "react-chartjs-2";

export default function TeacherDashboard({ user }) {
    const [engagement, setEngagement] = useState([
        { time: "9:00", score: 0.8 },
        { time: "9:10", score: 0.6 },
        { time: "9:20", score: 0.7 },
    ]); // mock for now

    return (
        <div>
            <h3 className="text-lg font-semibold mb-2">Welcome Teacher, {user.name}</h3>

            <TeacherPanel />

            <div className="mt-6 p-3 border rounded bg-gray-50">
                <h4 className="font-medium mb-2">Class Engagement Trend</h4>
                <Line
                    data={{
                        labels: engagement.map((e) => e.time),
                        datasets: [
                            {
                                label: "Engagement Score",
                                data: engagement.map((e) => e.score),
                                borderColor: "rgba(234,88,12,1)",
                                backgroundColor: "rgba(234,88,12,0.2)",
                                fill: true,
                            },
                        ],
                    }}
                />
            </div>
        </div>
    );
}
