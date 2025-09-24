let usageData = []; // In-memory DB (replaceable with MongoDB/Postgres)

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(usageData);
  } else if (req.method === "POST") {
    const entry = req.body;
    entry.id = Date.now();
    usageData.push(entry);

    // Simple alert system: if > 500L/day warn
    const total = usageData.reduce((sum, u) => sum + Number(u.liters), 0);
    let alert = null;
    if (total > 500) {
      alert = "⚠️ High water usage! Please conserve water.";
    }

    res.status(200).json([...usageData, ...(alert ? [{ id: "alert", activity: alert, liters: 0 }] : [])]);
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
