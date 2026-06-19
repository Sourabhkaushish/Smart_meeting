import { days, times } from "./calendarData";

export default function CommonSlots({ participants, availability }) {
  const commonSlots = [];
  days.forEach((day) => times.forEach((time) => {
    let count = 0;
    participants.forEach((person) => {
      const key = `${person}-${day}-${time}`;
      if (availability[key]) count++;
    });
    if (participants.length > 1 && count === participants.length) commonSlots.push(`${day} ${time}`);
  }));

  return (
    <div className="mt-6">
      <h2 className="font-bold text-xl mb-2">Common Available Slots</h2>
      <ul className="list-disc ml-6">{commonSlots.map((slot) => <li key={slot}>{slot}</li>)}</ul>
    </div>
  );
}
