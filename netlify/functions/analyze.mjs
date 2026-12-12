const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
const reply = (data, status = 200) => new Response(JSON.stringify(data), { status, headers });

const trades = {
  electricite: "électricité",
  plomberie: "plomberie",
  menuiserie: "menuiserie/agencement",
  couverture: "couverture/toiture"
};

export default async (req) => {
  if (req.method !== "POST") return reply({ error: "Méthode non autorisée" }, 405);
  let body;
  try { body = await req.json(); } catch { return reply({ error: "Requête invalide" }, 400); }

  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const tradeKey = typeof body?.trade === "string" && trades[body.trade] ? body.trade : "electricite";
  if (!message) return reply({ error: "Ajoutez une demande client." }, 400);
  if (message.length > 5000) return reply({ error: "La demande est trop longue (5 000 caractères maximum)." }, 400);

  const base = process.env.OPENAI_BASE_URL;
  const key = process.env.OPENAI_API_KEY;
  if (!base || !key) return reply({ error: "Le service IA n’est pas disponible pour le moment." }, 503);

  const prompt = `Tu aides un artisan français du métier suivant : ${trades[tradeKey]}.
Ton rôle est de QUALIFIER une demande client, pas de remplacer le jugement professionnel.
Règles impératives :
- N'invente jamais prix, quantité, mesure, matériau, disponibilité, cause de panne, diagnostic, conformité, norme applicable, dimensionnement ou cheminement réel.
- Sépare les informations explicitement confirmées des éléments manquants ou à vérifier.
- Les prix, choix techniques, temps de pose, matériel final et validation du chantier restent des décisions de l'artisan.
- En cas de situation potentiellement dangereuse, reste prudent, n'indique aucune procédure de réparation et recommande une évaluation professionnelle appropriée.
- Prépare UNE prochaine question client, courte, qui permet de réduire l'incertitude la plus importante.
- Signale les contradictions uniquement si la demande contient réellement deux informations incompatibles. Sinon renvoie une liste vide.
- Rédige une réponse client concise et professionnelle qui doit être relue avant envoi.

Demande client :
${message}

Réponds UNIQUEMENT en JSON valide, sans markdown, avec cette structure exacte :
{"summary":"résumé factuel","tasks":["élément demandé"],"confirmed":["fait explicitement confirmé"],"to_verify":["élément à vérifier"],"missing_information":["information nécessaire manquante"],"artisan_decisions":["décision réservée au professionnel"],"contradictions":[{"topic":"sujet","value_a":"information A","value_b":"information B"}],"next_question":"une seule question client","reply":"réponse client"}
Maximum 5 éléments par liste.`;

  try {
    const endpoint = new URL("responses", base.endsWith("/") ? base : base + "/").toString();
    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", "authorization": `Bearer ${key}` },
      body: JSON.stringify({ model: "gpt-6-luna", input: prompt, reasoning: { effort: "none" } })
    });
    if (!r.ok) {
      console.error("AI", r.status, (await r.text()).slice(0, 300));
      return reply({ error: "Le service IA est momentanément indisponible." }, 502);
    }
    const out = await r.json();
    const text = (out.output_text || out.output?.flatMap(x => x.content || []).map(x => x.text || "").join("") || "").trim();
    let p;
    try { p = JSON.parse(text.replace(/^```json\s*|\s*```$/g, "")); }
    catch { return reply({ error: "L’analyse n’a pas pu être lue. Réessayez." }, 502); }
    const arr = x => Array.isArray(x) ? x.map(String).slice(0, 5) : [];
    return reply({
      trade: tradeKey,
      summary: String(p.summary || "Demande analysée"),
      tasks: arr(p.tasks),
      confirmed: arr(p.confirmed),
      to_verify: arr(p.to_verify),
      missing_information: arr(p.missing_information),
      artisan_decisions: arr(p.artisan_decisions),
      contradictions: Array.isArray(p.contradictions) ? p.contradictions.slice(0, 5) : [],
      next_question: String(p.next_question || ""),
      reply: String(p.reply || "")
    });
  } catch (e) {
    console.error(e);
    return reply({ error: "Impossible de contacter le service IA." }, 502);
  }
};

export const config = { path: "/api/analyze" };
