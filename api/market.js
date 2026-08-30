export default async function handler(req, res) {
  const pair = String(req.query?.pair || "").toUpperCase().trim();
  if (!/^[A-Z0-9]{5,12}$/.test(pair)) return res.status(400).json({error:"Invalid pair"});
  const base = process.env.TMFX_EXTERNAL_API_URL;
  if (!base) return res.status(503).json({error:"External market source not configured"});
  const url = new URL(base); url.searchParams.set("pair", pair);
  const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const r = await fetch(url, {headers: process.env.TMFX_EXTERNAL_API_KEY ? {"Authorization":`Bearer ${process.env.TMFX_EXTERNAL_API_KEY}`} : {}});
    if (!r.ok) throw new Error();
    const d = await r.json(), high = Number(d.high), low = Number(d.low);
    if (!Number.isFinite(high) || !Number.isFinite(low)) throw new Error();
    return res.status(200).json({pair,high,low,source:"external"});
  } catch { return res.status(502).json({error:"External source unavailable"}); }
  finally { clearTimeout(timer); }
}
