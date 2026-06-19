import { useState } from "react";

import ParticipantForm from "./components/ParticipantForm";
import FilterBar from "./components/FilterBar";
import CalendarGrid from "./components/CalendarGrid";
import CommonSlots from "./components/CommonSlots";

export default function App() {
  const [participants, setParticipants] = useState([]);
  const [activeParticipant, setActiveParticipant] = useState("");
  const [availability, setAvailability] = useState({});
  const [filter, setFilter] = useState("all");

  return (
    <div className="p-5 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-6">
        Smart Meeting Scheduler
      </h1>

      <ParticipantForm
        participants={participants}
        setParticipants={setParticipants}
      />

      <div className="flex gap-2 flex-wrap mb-5">
        {participants.map((p) => (
          <button
            key={p}
            onClick={() => setActiveParticipant(p)}
            className={`px-4 py-2 rounded ${
              activeParticipant === p
                ? "bg-green-600 text-white"
                : "bg-gray-300"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <FilterBar
        filter={filter}
        setFilter={setFilter}
      />

      <CalendarGrid
        activeParticipant={activeParticipant}
        availability={availability}
        setAvailability={setAvailability}
        filter={filter}
      />

      <CommonSlots
        participants={participants}
        availability={availability}
      />
    </div>
  );
}