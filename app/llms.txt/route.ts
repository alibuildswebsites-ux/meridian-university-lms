import { UNIVERSITY, PROGRAMMES } from "@/lib/university-data";

export function GET() {
  const body = `# ${UNIVERSITY.name}\n\n> ${UNIVERSITY.description}\n\n## Public pages\n- /\n- /about\n- /programs\n- /admissions\n- /research\n- /campus\n- /contact\n\n## Featured programmes (illustrative)\n${PROGRAMMES.map((item) => `- ${item.title} (${item.code}) — ${item.level}`).join("\n")}\n\n## Learning portal\n- /login\n- /portal\n- /portal/courses\n- /portal/assignments\n- /portal/calendar\n- /portal/grades\n\n## Important note\nThis is a prototype identity. Programme information, contact details, campus data, institutional claims, and events must be verified before publication. Portal interactions use sample data and do not provide production authentication or persistence.\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
