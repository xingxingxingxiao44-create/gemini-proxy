export default async (req) => {
  const u = new URL(req.url);
  const target = "https://openrouter.ai/api" + u.pathname.slice(3) + u.search;
  const h = new Headers(req.headers);
  h.set("Authorization", "Bearer " + Netlify.env.get("OPENROUTER_KEY"));
  h.delete("host");
  h.delete("content-length");
  let body;
  if (!["GET", "HEAD"].includes(req.method)) {
    body = await req.text();
    try {
      const j = JSON.parse(body);
      const ok = ["max", "xhigh", "high", "medium", "low", "minimal", "none"];
      if ("reasoning_effort" in j && !ok.includes(j.reasoning_effort)) delete j.reasoning_effort;
      body = JSON.stringify(j);
    } catch (e) {}
  }
  return fetch(target, { method: req.method, headers: h, body });
};

















