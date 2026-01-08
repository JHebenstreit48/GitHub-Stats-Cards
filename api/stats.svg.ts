import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  const user = (req.query.user as string) || "your-username";

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="720" height="180">
  <rect width="100%" height="100%" rx="16" fill="#0d1117"/>
  <text x="24" y="42" font-size="18" font-weight="700" fill="#c9d1d9">${user} • Custom Stats Card</text>
  <text x="24" y="78" font-size="14" fill="#c9d1d9" opacity="0.85">Hello from Vercel + TypeScript ✅</text>
</svg>`;

  res.setHeader("Content-Type", "image/svg+xml");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).send(svg);
}