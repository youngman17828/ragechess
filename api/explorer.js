export default async function handler(req, res) {
  const play = String(req.query.play || '');
  if (!/^([a-h][1-8][a-h][1-8][qrbn]?,?){0,40}$/.test(play)) return res.status(400).end();
  const token = process.env.LICHESS_TOKEN;
  if (!token) return res.status(503).end();
  const r = await fetch(`https://explorer.lichess.org/masters?moves=0&topGames=4&play=${play}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) return res.status(r.status).end();
  res.setHeader('Cache-Control', 's-maxage=604800');
  res.json(await r.json());
}
