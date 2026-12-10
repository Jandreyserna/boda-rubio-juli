import type { APIRoute } from 'astro';
import { boda } from '../data/boda';
import { eventoCalendario } from '../data/calendario';

/** Archivo de calendario (.ics) para Apple Calendar, Outlook, etc. */
export const GET: APIRoute = () => {
  const esc = (t: string) => t.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
  const ahora = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const lineas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Boda Juli y Juan//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];

  const ev = eventoCalendario();
  if (ev) {
    const inicio = ev.todoElDia ? `DTSTART;VALUE=DATE:${ev.inicio}` : `DTSTART:${ev.inicio}`;
    const fin = ev.todoElDia ? `DTEND;VALUE=DATE:${ev.fin}` : `DTEND:${ev.fin}`;
    lineas.push(
      'BEGIN:VEVENT',
      `UID:boda-juli-juan-${ev.inicio}@invitacion`,
      `DTSTAMP:${ahora}`,
      inicio,
      fin,
      `SUMMARY:${esc(ev.titulo)}`,
      `DESCRIPTION:${esc(ev.descripcion)}`,
      `LOCATION:${esc(ev.lugar)}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(`¡Mañana es la boda de ${boda.novia.apodo} & ${boda.novio.apodo}!`)}`,
      'END:VALARM',
      'END:VEVENT',
    );
  }

  lineas.push('END:VCALENDAR');
  return new Response(lineas.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
