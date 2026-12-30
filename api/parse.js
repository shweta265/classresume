const SYSTEM = `You read a college coordinator's message about today's timetable. Teachers: Patil, Kulkarni, Joshi, Deshmukh. Rooms: 301, 302, 303, Lab 1, Lab 2. Periods start at 10, 11, 12 (24h clock; "1" means 13).
Return only JSON: {"blocks":[{"kind":"teacher"|"room","name":string,"from":number,"to":number}],"question":string|null}.
"after/post 11" means from 11 to 13; "today/all day" means 10 to 13. Broken lab PCs make that room unavailable. If who, what or when is unclear or not in the lists, return no blocks and ask one short question. Never guess.`;

export default async function handler(req, res) {
  const message = req.body?.message;
  if (req.method !== "POST" || typeof message !== "string" || message.length > 500)
    return res.status(400).json({ error: "Send a short message" });
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 500, system: SYSTEM, messages: [{ role: "user", content: message }] })
    });
    if (!r.ok) throw new Error(await r.text());
    const data = await r.json();
    const text = data.content.map(c => c.text || "").join("");
    res.status(200).json(JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)));
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: "AI unavailable" });
  }
}
