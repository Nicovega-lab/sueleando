// Genera el correo de la newsletter (La Suela del Lunes) con los datos reales de la web.
// Uso:  node scripts/newsletter-email.mjs            → edición del próximo lunes
//       node scripts/newsletter-email.mjs 2026-12-21 → edición de ese lunes
// Escribe newsletter/plantilla-email.html. La parte entre «INICIO GHOST» y «FIN GHOST»
// se pega en una tarjeta HTML del editor de Ghost; Ghost añade su propia cabecera, pie y enlace de baja.
// Diseño para email: una sola columna de 600 px, tablas y estilos en línea, sin imágenes
// (fichas solo informativas) y sin enlaces de compra.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import vm from 'node:vm';

const BASE = 'https://nicovega-lab.github.io/sueleando/';
const root = new URL('../', import.meta.url);
const ctx = vm.createContext({console, Intl, Date});
for (const f of ['data.js', 'fichas-auto.js', 'fichas-avance.js', 'carreras.js', 'comunidad.js', 'novedades-secciones.js', 'newsletter.js'])
  vm.runInContext(readFileSync(new URL(f, root), 'utf8'), ctx, {filename: f});
const lunes = process.argv[2] || vm.runInContext('proximoLunesNewsletter()', ctx);
if (!/^\d{4}-\d{2}-\d{2}$/.test(lunes) || new Date(lunes + 'T00:00:00Z').getUTCDay() !== 1) {
  console.error('La fecha tiene que ser un lunes en formato AAAA-MM-DD.'); process.exit(1);
}
const ed = vm.runInContext(`edicionNewsletter(${JSON.stringify(lunes)})`, ctx);

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const url = h => h.startsWith('http') ? h : BASE + h;
const day = iso => new Date(iso + 'T00:00:00Z');
const fDate = new Intl.DateTimeFormat('es-ES', {weekday: 'long', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});
const fRace = new Intl.DateTimeFormat('es-ES', {weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC'});
const fLong = new Intl.DateTimeFormat('es-ES', {dateStyle: 'long', timeZone: 'UTC'});
const num = new Intl.NumberFormat('es-ES');
const dist = k => k >= 42 ? 'Maratón' : k >= 21 ? 'Media maratón' : num.format(k) + ' km';
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

const INK = '#202B30', MUTED = '#4E6169', ORANGE = '#FF6A3D', WARM = '#B44224', LINE = '#D8DFE0', TEAL = '#0E5E5B';
const FONT = "Arial, Helvetica, sans-serif";
const HEAD = "'Arial Narrow', 'Roboto Condensed', Arial, Helvetica, sans-serif";
const draft = p => p.borrador ? ` <span style="display:inline-block; border:1px solid ${LINE}; padding:0 6px; font-size:11px; color:${MUTED}; text-transform:none; letter-spacing:0;">Borrador</span>` : '';

const dorsal = (n, title, color = INK, sub = '') => `
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;">
            <tr>
              <td width="58" valign="middle" style="width:58px;">
                <div style="background-color:${color}; color:#FFFFFF; text-align:center; font-family:${HEAD}; padding:4px 0 5px 0; width:52px;">
                  <div style="font-size:9px; letter-spacing:1.5px; font-weight:700;">DORSAL</div>
                  <div style="font-size:20px; font-weight:800; line-height:20px;">${n}</div>
                </div>
              </td>
              <td valign="middle" style="font-family:${HEAD}; font-size:19px; font-weight:800; color:${INK}; text-transform:uppercase; letter-spacing:0.5px; line-height:1.2;">
                ${title}${sub ? `<div style="font-family:${FONT}; font-size:12px; font-weight:400; color:${MUTED}; text-transform:none; letter-spacing:0; margin-top:2px;">${sub}</div>` : ''}
              </td>
            </tr>
          </table>`;
const button = (href, label, bg = WARM) => `
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tr><td align="center" bgcolor="${bg}" style="background-color:${bg}; border-radius:3px;">
              <a href="${esc(url(href))}" target="_blank" style="display:inline-block; padding:10px 18px; font-family:${HEAD}; font-size:14px; font-weight:700; color:#FFFFFF; text-decoration:none; text-transform:uppercase; letter-spacing:0.6px;">${label} &rarr;</a>
            </td></tr>
          </table>`;
const link = (href, label, color = WARM) => `<a href="${esc(url(href))}" target="_blank" style="font-family:${HEAD}; font-size:14px; font-weight:700; color:${color}; text-decoration:underline;">${label} &rarr;</a>`;
const sep = label => `
      <tr><td style="padding:4px 32px;" class="pad">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="border-top:2px dashed ${LINE}; font-size:1px; line-height:1px;">&nbsp;</td>
          <td width="1%" style="padding:0 10px; white-space:nowrap; font-family:${FONT}; font-size:10px; letter-spacing:3px; color:#8A979B; text-transform:uppercase;">${label}</td>
          <td style="border-top:2px dashed ${LINE}; font-size:1px; line-height:1px;">&nbsp;</td>
        </tr></table>
      </td></tr>`;

// 01 · Fichas: una fila por zapatilla (en 600 px tres columnas quedan en tarjetas de unos 180 px).
const ficha = f => `
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${LINE}; border-left:4px solid ${ORANGE}; background-color:#FBFAF8; margin-bottom:10px;">
            <tr><td style="padding:14px 16px;">
              <div style="font-family:${FONT}; font-size:11px; font-weight:700; color:${WARM}; text-transform:uppercase; letter-spacing:0.8px;">${esc(f.marca)} &bull; ${esc(f.estilo)}</div>
              <div style="font-family:${HEAD}; font-size:19px; font-weight:800; color:${INK}; margin:3px 0 8px 0;">${esc(f.nombre)}</div>
              <div style="font-family:${FONT}; font-size:13px; line-height:1.5; color:${MUTED};"><strong style="color:${INK};">Espuma:</strong> ${esc(f.espuma)}</div>
              <div style="font-family:${FONT}; font-size:13px; line-height:1.5; color:${MUTED}; margin-bottom:10px;"><strong style="color:${INK};">Vida útil orientativa:</strong> ${f.km ? `${num.format(f.km[0])}–${num.format(f.km[1])} km` : 'sin estimación'}</div>
              ${link(f.enlace, 'Ver ficha')}
            </td></tr>
          </table>`;
const pieza = (p, text, label) => `
          <div style="font-family:${FONT}; font-size:11px; font-weight:700; color:${WARM}; text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">${esc(p.tipo)}${draft(p)}</div>
          <div style="font-family:${HEAD}; font-size:20px; font-weight:800; color:${INK}; line-height:1.25; margin-bottom:8px;"><a href="${esc(url(p.enlace))}" target="_blank" style="color:${INK}; text-decoration:none;">${esc(p.titulo)}</a></div>
          <p style="margin:0 0 8px 0; font-family:${FONT}; font-size:15px; line-height:1.55; color:${INK};">${esc(text)}</p>
          <p style="margin:0 0 20px 0;">${link(p.enlace, label)}</p>`;
const carrera = r => `
            <tr>
              <td style="padding:11px 4px; border-bottom:1px solid ${LINE}; font-family:${FONT}; font-size:14px; color:${INK};">
                <strong>${esc(r.nombre)}</strong> <span style="color:${MUTED};">(${esc(r.ciudad)})</span><br />
                <span style="font-size:12px; color:${MUTED};">${cap(fRace.format(day(r.fecha)))} &bull; ${r.distancias.map(dist).join(' y ')}</span>
              </td>
              <td align="right" valign="middle" width="110" style="padding:11px 4px; border-bottom:1px solid ${LINE}; width:110px;">
                ${r.inscripcion ? `<a href="${esc(r.inscripcion)}" target="_blank"${r.afiliado ? ' rel="sponsored"' : ''} style="font-family:${HEAD}; font-size:13px; font-weight:700; color:${WARM}; text-decoration:underline; text-transform:uppercase;">Inscripción</a>` : `<span style="font-family:${FONT}; font-size:12px; color:${MUTED};">Enlace pronto</span>`}
              </td>
            </tr>`;

const q = ed.quincenal, study = q && q.salud;
const preheader = [ed.fichas.length && `${ed.fichas.length} fichas nuevas`, ed.rotativo[0] && ed.rotativo[0].titulo, ed.carreras.length && 'próximas carreras'].filter(Boolean).join(' · ');
const body = `
<!-- INICIO GHOST: desde aquí, pegar en una tarjeta HTML de Ghost -->
<div style="display:none; font-size:1px; color:#F4F4F2; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F4F4F2;">
  <tr><td align="center" style="padding:20px 8px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background-color:#FFFFFF; border:1px solid ${LINE};">
      <tr><td style="background-color:${ORANGE}; height:5px; line-height:5px; font-size:1px;">&nbsp;</td></tr>
      <tr><td style="background-color:#FFFFFF; height:3px; line-height:3px; font-size:1px;">&nbsp;</td></tr>
      <tr><td style="background-color:${ORANGE}; height:3px; line-height:3px; font-size:1px;">&nbsp;</td></tr>
      <tr><td class="pad" style="padding:22px 32px 16px 32px; border-bottom:2px dashed ${LINE};">
        <div style="font-family:${HEAD}; font-size:30px; font-weight:900; letter-spacing:1px; color:${INK}; line-height:1;">SUELE<span style="color:${WARM};">ANDO</span></div>
        <div style="font-family:${FONT}; font-size:12px; color:${MUTED}; margin-top:5px; letter-spacing:0.5px; text-transform:uppercase;">${esc(ed.nombre)} &bull; Calzado de running y biomecánica</div>
        <div style="margin-top:10px;"><span style="display:inline-block; background-color:#F1EEEA; border:1px solid ${LINE}; padding:4px 10px; font-family:${HEAD}; font-size:13px; font-weight:700; color:${INK};">${cap(fDate.format(day(ed.lunes)))}</span></div>
      </td></tr>

      <!-- DORSAL 01 · Fichas de la semana -->
      <tr><td class="pad" style="padding:26px 32px 14px 32px;">${dorsal('01', 'Fichas de la semana')}
          <p style="margin:0 0 12px 0; font-family:${FONT}; font-size:13px; color:${MUTED};">${ed.fichas.length ? `${ed.fichas.length === 1 ? 'Una ficha nueva' : ed.fichas.length + ' fichas nuevas'} en la biblioteca${ed.fichasFecha ? ' (actualización del ' + fLong.format(day(ed.fichasFecha)) + ')' : ''}. Por marca, sin ranking.` : 'Esta semana no hay fichas nuevas.'}</p>
          ${ed.fichas.map(ficha).join('')}
      </td></tr>
${sep('&middot; &middot; huella &middot; &middot;')}
      <!-- DORSAL 02 · Sección rotativa (semana A o B) -->
      <tr><td class="pad" style="padding:22px 32px 4px 32px;">${dorsal('02', 'Esta semana en Novedades', INK, `Semana ${ed.tanda} &bull; ${esc(ed.tandaNombre)}`)}
          ${ed.rotativo.length ? ed.rotativo.map(p => pieza(p, p.entradilla, 'Leer en Novedades')).join('') : `<p style="margin:0 0 20px 0; font-family:${FONT}; font-size:14px; color:${MUTED};">Las piezas de esta semana todavía no están preparadas.</p>`}
      </td></tr>
${sep('perfil técnico')}
      <!-- DORSAL 03 · Próximas carreras -->
      <tr><td class="pad" style="padding:22px 32px 24px 32px;">${dorsal('03', 'Próximas carreras (España)')}
          ${ed.carreras.length ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:2px solid ${INK};">${ed.carreras.map(carrera).join('')}
          </table>
          <p style="margin:12px 0 0 0;">${link('#calendario', 'Todo el calendario')}</p>` : `<p style="margin:0; font-family:${FONT}; font-size:14px; color:${MUTED};">No hay carreras con fecha confirmada en las próximas semanas.</p>`}
      </td></tr>
${q ? `${sep('cada dos semanas')}
      <!-- DORSAL 04 · ${study ? 'Estudio científico (aislado, enlaza a Salud, sin zapatillas ni tiendas)' : 'Historia'} -->
      <tr><td class="pad" style="padding:22px 32px 8px 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="${study ? `background-color:#F3F6F7; border:1px solid ${LINE}; border-left:4px solid ${TEAL};` : ''}">
          <tr><td style="${study ? 'padding:18px 18px 4px 18px;' : ''}">${dorsal('04', study ? 'Salud &bull; Estudio científico' : esc(q.tipo), study ? TEAL : INK)}
          ${pieza(q, study ? 'Lo contamos en una página de Salud aparte, sin fichas de zapatillas ni enlaces de compra.' : q.entradilla, study ? 'Leer en Salud' : 'Leer la historia').replace(new RegExp(WARM, 'g'), study ? TEAL : WARM)}
          ${study ? `<p style="margin:0 0 16px 0; padding-top:8px; border-top:1px solid ${LINE}; font-family:${FONT}; font-size:12px; color:${MUTED};">Contenido divulgativo. No sustituye la consulta con un profesional sanitario.</p>` : ''}
          </td></tr>
        </table>
      </td></tr>` : ''}
      <!-- DORSAL 05 · Pregunta de la Comunidad -->
      <tr><td class="pad" style="padding:18px 32px 30px 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:2px dashed #E89880; background-color:#FFF8F5;">
          <tr><td align="center" style="padding:20px 22px;">
            <div style="font-family:${HEAD}; font-size:12px; font-weight:700; color:${WARM}; text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Dorsal 05 &bull; Pregunta de la Comunidad</div>
            <p style="margin:0 0 14px 0; font-family:${FONT}; font-size:16px; font-weight:600; line-height:1.45; color:${INK};">«${esc(ed.pregunta)}»</p>
            ${button('#comunidad', 'Responder en la Comunidad', INK)}
          </td></tr>
        </table>
      </td></tr>
      <tr><td class="pad" style="background-color:${INK}; padding:20px 32px; font-family:${FONT}; font-size:12px; line-height:1.5; color:#D5DCDE;">
        <p style="margin:0 0 8px 0; color:#FFFFFF; font-weight:700;">Contenido informativo. No sustituye la consulta con un profesional sanitario.</p>
        <p style="margin:0;">Sueleando no recomienda zapatillas: describe sus datos, con la fuente citada, y con qué usos encajan.</p>
      </td></tr>
    </table>
  </td></tr>
</table>
<!-- FIN GHOST -->`;

const html = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="es">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(ed.nombre)} · ${esc(fLong.format(day(ed.lunes)))}</title>
  <!-- Generado con: node scripts/newsletter-email.mjs ${ed.lunes}. No editar a mano: se rehace cada semana. -->
  <style type="text/css">
    body { margin:0; padding:0; background-color:#F4F4F2; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table { border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; }
    @media only screen and (max-width:620px) { .pad { padding-left:16px !important; padding-right:16px !important; } }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#F4F4F2;">
${body}
<!-- Fuera de Ghost (vista previa en el navegador): Ghost añade solo el enlace para darse de baja. -->
<p style="text-align:center; font-family:${FONT}; font-size:12px; color:${MUTED}; margin:0 0 24px 0;">Recibes este correo cada lunes porque te apuntaste a ${esc(ed.nombre)}. <a href="#" style="color:${WARM};">Darse de baja</a></p>
</body>
</html>
`;
mkdirSync(new URL('newsletter/', root), {recursive: true});
writeFileSync(new URL('newsletter/plantilla-email.html', root), html);
console.log(`Edición del ${ed.lunes} (semana ${ed.tanda}): ${ed.fichas.length} fichas, ${ed.rotativo.length} piezas, ${ed.carreras.length} carreras${q ? ', ' + q.tipo : ''}. → newsletter/plantilla-email.html`);
