// Relais Cloudflare Worker pour « Au-dessus de moi ».
// Certaines API ADS-B refusent les appels faits directement depuis un navigateur (CORS).
// Ce Worker fait la requête à la place du navigateur et ajoute les en-têtes CORS.
//
// Usage : https://<ton-worker>.workers.dev/?url=<URL encodée d'une API autorisée>
// Optionnel : variable secrète ADSB_LOL_KEY (clé gratuite adsb.lol) pour plus de requêtes.

const ALLOWED_HOSTS = [
  "api.adsb.lol",
  "api.airplanes.live",
  "opendata.adsb.fi",
  "opensky-network.org",
];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });

    let target;
    try {
      target = new URL(new URL(request.url).searchParams.get("url") || "");
    } catch {
      return json({ error: "Paramètre ?url= manquant ou invalide" }, 400);
    }
    if (target.protocol !== "https:" || !ALLOWED_HOSTS.includes(target.hostname)) {
      return json({ error: "Hôte non autorisé" }, 403);
    }

    const headers = { "User-Agent": "au-dessus-de-moi/1.0", Accept: "application/json" };
    if (target.hostname === "api.adsb.lol" && env.ADSB_LOL_KEY) headers["x-api-key"] = env.ADSB_LOL_KEY;
    const init = { method: request.method === "POST" ? "POST" : "GET", headers };
    if (init.method === "POST") {
      headers["Content-Type"] = "application/json";
      init.body = await request.text();
    }

    try {
      const upstream = await fetch(target.toString(), init);
      const res = new Response(upstream.body, upstream);
      for (const [k, v] of Object.entries(CORS)) res.headers.set(k, v);
      res.headers.set("Cache-Control", "public, max-age=3");
      return res;
    } catch (e) {
      return json({ error: "Source injoignable : " + e.message }, 502);
    }
  },
};

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, "Content-Type": "application/json; charset=utf-8" },
  });
}
