import type { APIRoute } from 'astro';
import { boda, fechaBoda } from '../data/boda';

/** Archivo de calendario (.ics) para Apple Calendar, Outlook, etc. */
export const GET: APIRoute = () => {
  const utc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc = (t: string) => t.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');

  const lineas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Boda Juli y Juan//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];

  if (fechaBoda) {
    const fin = new Date(fechaBoda.getTime() + boda.duracionHoras * 3600_000);
    const lugar = [boda.ceremonia.lugar, boda.ceremonia.direccion].filter(Boolean).join(', ');
    lineas.push(
      'BEGIN:VEVENT',
      `UID:boda-juli-juan-${utc(fechaBoda)}@invitacion`,
      `DTSTAMP:${utc(new Date())}`,
      `DTSTART:${utc(fechaBoda)}`,
      `DTEND:${utc(fin)}`,
      `SUMMARY:${esc(`Boda de ${boda.novia.apodo} & ${boda.novio.apodo}`)}`,
      `DESCRIPTION:${esc(`¡Nos casamos! Ceremonia: ${boda.ceremonia.lugar}. Recepción: ${boda.recepcion.lugar}.`)}`,
      `LOCATION:${esc(lugar)}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc('¡Mañana es la boda de Juli & Juan!')}`,
      'END:VALARM',
      'END:VEVENT',
    );
  }

  lineas.push('END:VCALENDAR');
  return new Response(lineas.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
