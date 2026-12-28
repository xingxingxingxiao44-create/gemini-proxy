export default async (req) => {
  const u = new URL(req.url);
  const target = "https://openrouter.ai/api" + u.pathname.slice(3) + u.search;
  const h = new Headers(req.headers);
  h.set("Authorization", "Bearer " + Netlify.env.get("OPENROUTER_KEY"));
  h.delete("host");
  const hasBody = !["GET", "HEAD"].includes(req.method);
  return fetch(target, { method: req.method, headers: h, body: hasBody ? req.body : undefined });
};
