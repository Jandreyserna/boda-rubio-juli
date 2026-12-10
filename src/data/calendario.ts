import { boda, fechaBoda, tieneHora, mismoLugar } from './boda';

/**
 * Datos del evento para "Agregar al calendario".
 * Si la fecha no tiene hora todavía, se crea un evento de día completo.
 */
export function eventoCalendario() {
  if (!fechaBoda) return null;

  const { ceremonia, recepcion, novia, novio, ciudad } = boda;
  const titulo = `Boda de ${novio.apodo} & ${novia.apodo}`;
  const lugar = [ceremonia.lugar, ceremonia.direccion, ciudad].filter(Boolean).join(', ');
  const descripcion = mismoLugar
    ? `¡Nos casamos! Ceremonia y recepción en ${ceremonia.lugar}.`
    : `¡Nos casamos! Ceremonia: ${ceremonia.lugar}. Recepción: ${recepcion.lugar}.`;

  if (tieneHora) {
    const utc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const fin = new Date(fechaBoda.getTime() + boda.duracionHoras * 3600_000);
    return { titulo, lugar, descripcion, todoElDia: false, inicio: utc(fechaBoda), fin: utc(fin) };
  }

  // Día completo: el fin es el día siguiente (formato AAAAMMDD)
  const [a, m, d] = boda.fecha.slice(0, 10).split('-').map(Number);
  const dia = (x: Date) => x.toISOString().slice(0, 10).replace(/-/g, '');
  return {
    titulo,
    lugar,
    descripcion,
    todoElDia: true,
    inicio: dia(new Date(Date.UTC(a, m - 1, d))),
    fin: dia(new Date(Date.UTC(a, m - 1, d + 1))),
  };
}

export function enlaceGoogleCalendar() {
  const ev = eventoCalendario();
  if (!ev) return '';
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: ev.titulo,
    dates: `${ev.inicio}/${ev.fin}`,
    details: ev.descripcion,
    location: ev.lugar,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
