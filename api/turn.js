export default async function handler(req, res) {
  const { TURN_KEY_ID, TURN_API_TOKEN } = process.env;
  if (!TURN_KEY_ID || !TURN_API_TOKEN) return res.status(503).end();
  const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${TURN_KEY_ID}/credentials/generate-ice-servers`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TURN_API_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ttl: 7200 })
  });
  if (!r.ok) return res.status(502).end();
  res.setHeader('Cache-Control', 'no-store');
  res.json(await r.json());
}
