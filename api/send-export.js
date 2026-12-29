// Vercel serverless function. Runs on the server, so the API key stays private.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  const { RESEND_API_KEY, EMAIL_TO, EXPORT_CODE } = process.env;
  if (!RESEND_API_KEY || !EMAIL_TO || !EXPORT_CODE) return res.status(500).json({ error: "Email is not set up in Vercel yet." });
  const { code, filename, content } = req.body || {};
  if (code !== EXPORT_CODE) return res.status(401).json({ error: "Wrong email code." });
  if (!/^rupee-ledger-[\w-]+\.xlsx$/.test(filename || "") || typeof content !== "string" || content.length > 4000000)
    return res.status(400).json({ error: "Invalid file." });

  const reply = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Rupee Ledger <onboarding@resend.dev>",
      to: [EMAIL_TO], // fixed on the server, so nobody can send to other people
      subject: "Your Rupee Ledger export",
      text: "Your Excel export is attached.",
      attachments: [{ filename, content }],
    }),
  });
  if (!reply.ok) return res.status(502).json({ error: "The email service refused the message." });
  return res.status(200).json({ ok: true });
}
