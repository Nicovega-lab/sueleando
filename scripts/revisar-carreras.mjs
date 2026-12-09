// Revisión semanal del calendario de carreras.
// Lee carreras.js, comprueba los enlaces y escribe un informe en Markdown (informe-carreras.md).
// No cambia ningún archivo de la web: la revisión y las correcciones las hace una persona.
import {readFileSync, writeFileSync} from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../carreras.js', import.meta.url), 'utf8');
const {carreras, actualizado} = vm.runInNewContext(code + ';calendario');

const madrid = new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Madrid'}).format(new Date());
const today = new Date(madrid + 'T00:00:00Z');
const day = iso => new Date(iso + 'T00:00:00Z');
const inDays = n => new Date(today.getTime() + n * 864e5);
const fmt = iso => new Intl.DateTimeFormat('es-ES', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'}).format(day(iso));
const line = r => `- **${r.nombre}** (${r.fecha ? fmt(r.fecha) : 'mes ' + r.mes_aprox}) · ${r.web_oficial || 'sin web'}`;

async function check(url) {
  if (!url) return 'sin enlace';
  try {
    const res = await fetch(url, {redirect: 'follow', signal: AbortSignal.timeout(20000), headers: {'user-agent': 'Mozilla/5.0 (revision semanal de enlaces)'}});
    return res.ok ? null : 'HTTP ' + res.status;
  } catch (e) {
    return 'no responde (' + (e.cause?.code || e.name) + ')';
  }
}

const upcoming = carreras.filter(r => !r.fecha || day(r.fecha) >= today);
const past = carreras.filter(r => r.fecha && day(r.fecha) < today);
const soon = upcoming.filter(r => r.fecha && day(r.fecha) <= inDays(14));
const pending = upcoming.filter(r => !r.fecha_confirmada || !r.inscripcion_url);
const closing = upcoming.filter(r => r.cierre_inscripcion && day(r.cierre_inscripcion) >= today && day(r.cierre_inscripcion) <= inDays(14));

const broken = [];
for (const r of upcoming) {
  const problem = await check(r.inscripcion_url);
  if (problem && problem !== 'sin enlace') broken.push(`- **${r.nombre}**: ${problem} · ${r.inscripcion_url}`);
}

const section = (title, list, empty) => `## ${title}\n\n${list.length ? list.join('\n') : empty}\n`;
const report = [
  `Revisión del ${fmt(madrid)}. Datos comprobados por última vez el ${fmt(actualizado)}. ${upcoming.length} carreras próximas.\n`,
  section('Próximas dos semanas: confirmar fecha y enlace', soon.map(line), 'Ninguna.'),
  section('Cierre de inscripción en las próximas dos semanas', closing.map(r => `- **${r.nombre}**: cierra el ${fmt(r.cierre_inscripcion)}`), 'Ninguno.'),
  section('Fecha o enlace pendientes', pending.map(line), 'Ninguna.'),
  section('Enlaces que fallan', broken, 'Todos los enlaces responden. Algunas webs bloquean visitas automáticas, así que un fallo aquí no siempre significa que la web esté caída.'),
  section('Ya celebradas (se pueden quitar de carreras.js)', past.map(line), 'Ninguna.'),
  '## Qué hacer\n\n1. Revisa las carreras de arriba en su web oficial.\n2. Corrige `carreras.js` y cambia la fecha de `actualizado`.\n3. Añade las carreras nuevas que quieras destacar.\n'
].join('\n');

writeFileSync('informe-carreras.md', report);
console.log(report);
