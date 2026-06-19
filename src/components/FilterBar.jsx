export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="flex gap-2 mb-4 flex-wrap">
      <button onClick={() => setFilter("all")} className="bg-gray-200 px-4 py-2 rounded">All</button>
      <button onClick={() => setFilter("morning")} className="bg-yellow-200 px-4 py-2 rounded">Morning</button>
      <button onClick={() => setFilter("afternoon")} className="bg-orange-200 px-4 py-2 rounded">Afternoon</button>
      <button onClick={() => setFilter("evening")} className="bg-purple-200 px-4 py-2 rounded">Evening</button>
    </div>
  );
}
