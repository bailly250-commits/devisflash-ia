const headers={"content-type":"application/json; charset=utf-8","cache-control":"no-store"};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers});}
export default async (req)=>{
  if(req.method!=="POST") return json({error:"Méthode non autorisée"},405);
  let body;
  try{body=await req.json();}catch{return json({error:"Requête invalide"},400);}
  const message=typeof body?.message==="string"?body.message.trim():"";
  if(!message) return json({error:"Ajoutez une demande client."},400);
  if(message.length>5000) return json({error:"La demande est trop longue (5 000 caractères maximum)."},400);
  const base=process.env.OPENAI_BASE_URL;
  const key=process.env.OPENAI_API_KEY;
  if(!base||!key) return json({error:"L’IA Netlify n’est pas configurée pour ce projet. Vérifiez AI Gateway et votre forfait."},503);
  const prompt=`Tu aides un artisan électricien français à préparer une première réponse à une demande client. Tu ne fixes jamais de prix, tu ne garantis ni conformité, ni diagnostic, ni disponibilité. Tu identifies seulement les travaux demandés, les informations qui manquent avant un chiffrage sérieux et tu proposes une réponse professionnelle courte à faire relire par l'artisan.\n\nDemande client :\n${message}\n\nRéponds UNIQUEMENT en JSON valide, sans markdown, selon ce schéma exact : {"summary":"résumé très court","tasks":["tâche 1"],"missing_information":["question ou vérification 1"],"reply":"message au client"}. Maximum 5 éléments par liste.`;
  try{
    const endpoint=new URL("responses",base.endsWith("/")?base:base+"/").toString();
    const r=await fetch(endpoint,{method:"POST",headers:{"content-type":"application/json","authorization":`Bearer ${key}`},body:JSON.stringify({model:"gpt-6-luna",input:prompt,reasoning:{effort:"none"}})});
    if(!r.ok){const t=await r.text();console.error("AI Gateway",r.status,t.slice(0,500));return json({error:"Le service IA est momentanément indisponible."},502);}
    const out=await r.json();
    const text=(out.output_text||out.output?.flatMap(x=>x.content||[]).map(x=>x.text||"").join("")||"").trim();
    let parsed;
    try{parsed=JSON.parse(text.replace(/^```json\s*|\s*```$/g,""));}catch{return json({error:"L’IA a renvoyé une réponse illisible. Réessayez."},502);}
    return json({summary:String(parsed.summary||"Demande analysée"),tasks:Array.isArray(parsed.tasks)?parsed.tasks.map(String).slice(0,5):[],missing_information:Array.isArray(parsed.missing_information)?parsed.missing_information.map(String).slice(0,5):[],reply:String(parsed.reply||"")});
  }catch(e){console.error(e);return json({error:"Impossible de contacter le service IA."},502);}
};
export const config={path:"/api/analyze"};
