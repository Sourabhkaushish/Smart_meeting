import { useState } from "react";
import { days, times } from "./calendarData";


export default function CalendarGrid({ activeParticipant, availability, setAvailability, filter }) {
  const [dragging, setDragging] = useState(false);

  const visibleTimes = times.filter((time) => {
    const hour = parseInt(time);
    if (filter === "morning") return hour < 12;
    if (filter === "afternoon") return hour >= 12 && hour < 17;
    if (filter === "evening") return hour >= 17;
    return true;
  });

  const toggleSlot = (day, time) => {
    if (!activeParticipant) return;
    const key = `${activeParticipant}-${day}-${time}`;
    setAvailability((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="overflow-auto bg-white rounded shadow" onMouseUp={() => setDragging(false)}>
      <div className="grid" style={{ gridTemplateColumns: "80px repeat(7,1fr)" }}>
        <div></div>
        {days.map((day) => <div key={day} className="border p-2 text-center font-bold">{day}</div>)}
        {visibleTimes.map((time) => (
          <>
            <div key={time} className="border p-2">{time}</div>
            {days.map((day) => {
              const key = `${activeParticipant}-${day}-${time}`;
              return <div key={key} onMouseDown={() => {setDragging(true);toggleSlot(day,time);}} onMouseEnter={() => {if(dragging) toggleSlot(day,time);}} className={`h-12 border cursor-pointer transition ${availability[key] ? "bg-green-400" : "hover:bg-blue-100"}`} />;
            })}
          </>
        ))}
      </div>
    </div>
  );
}
