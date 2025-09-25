import Timetable from "../models/Timetable.js";

function timeToMinutes(t) { // "HH:MM"
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
}

export const getCurrentClass = async (classroom) => {
    const now = new Date();
    const day = now.toLocaleString("en-US", { weekday: "long" });
    const minutesNow = now.getHours() * 60 + now.getMinutes();

    // Fetch all schedules for this classroom + day
    const all = await Timetable.find({ classroom, day });

    for (let t of all) {
        const s = timeToMinutes(t.start_time);
        const e = timeToMinutes(t.end_time);
        if (minutesNow >= s && minutesNow <= e) {
            return t;
        }
    }
    return null;
};
