import { useState, useEffect } from "react";
import UsageForm from "../components/UsageForm";
import UsageList from "../components/UsageList";

export default function Home() {
  const [usage, setUsage] = useState([]);

  useEffect(() => {
    fetch("/api/usage")
      .then((res) => res.json())
      .then((data) => setUsage(data));
  }, []);

  const addUsage = async (entry) => {
    const res = await fetch("/api/usage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    });
    const data = await res.json();
    setUsage(data);
  };

  return (
    <div>
      <h2>💧 Water Usage Tracker</h2>
      <p>Log your daily water usage and monitor your household consumption.</p>
      <UsageForm addUsage={addUsage} />
      <UsageList usage={usage} />
    </div>
  );
}
