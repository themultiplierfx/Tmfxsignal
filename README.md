# TMFX_SIGNAL

GitHub project structure:

- `index.html` — TMFX_SIGNAL surface and hidden engine
- `api/market.js` — optional server-side external market-data adapter
- `vercel.json` — deployment routing
- `README.md` — project notes

Surface entry:
- USER ID = Currency Pair
- PASSWORD = Timeframe

The currency selection is registered internally as L2. H/L, Magic Room, Fibonacci construction, Trading Map and other engine values remain hidden from the user.

Accepted timeframes: 1min, 5min, 15min, 30min, 1hr.

No API key belongs in `index.html` or GitHub. If live external data is enabled later, keep credentials in server-side environment variables.
