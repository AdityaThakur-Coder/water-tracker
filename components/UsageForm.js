import { useState } from "react";

export default function UsageForm({ addUsage }) {
  const [activity, setActivity] = useState("");
  const [liters, setLiters] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addUsage({ activity, liters: Number(liters) });
    setActivity("");
    setLiters("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Activity (e.g. Shower)"
        value={activity}
        onChange={(e) => setActivity(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Liters used"
        value={liters}
        onChange={(e) => setLiters(e.target.value)}
        required
      />
      <button type="submit">Add Usage</button>
    </form>
  );
}
