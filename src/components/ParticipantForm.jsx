import { useState } from "react";

export default function ParticipantForm({ participants, setParticipants }) {
  const [name, setName] = useState("");
  const addParticipant = () => {
    if (!name.trim()) return;
    setParticipants([...participants, name]);
    setName("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input className="border p-2 rounded flex-1" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Participant Name" />
      <button onClick={addParticipant} className="bg-blue-600 text-white px-4 rounded">Add</button>
    </div>
  );
}
