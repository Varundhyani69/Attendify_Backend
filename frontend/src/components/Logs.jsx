import React, { useEffect, useState } from "react";
import { getLogs } from "../api";

export default function Logs() {
    const [tick, setTick] = useState(0);

    useEffect(() => {
        const iv = setInterval(() => setTick(t => t + 1), 1500);
        return () => clearInterval(iv);
    }, []);

    const logs = getLogs();

    return (
        <div className="log text-xs">
            {logs.length === 0 && <div className="text-gray-500">No logs yet</div>}
            {logs.map((l, i) => (
                <div key={i} className="mb-2">
                    <div className="text-gray-400">{l.ts} • {l.type} • {l.method || ""} {l.url || ""} {l.status ? `• ${l.status}` : ""}</div>
                    <pre className="bg-gray-50 p-2 rounded text-xs">{JSON.stringify(l.data || l.message || l, null, 2)}</pre>
                </div>
            ))}
        </div>
    )
}
