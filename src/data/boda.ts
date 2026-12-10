/**
 * ✏️  TODO EL CONTENIDO DE LA PÁGINA SE EDITA EN ESTE ARCHIVO.
 *
 * Cambien los textos entre comillas y guarden. Al subir los cambios a GitHub
 * la página se vuelve a publicar sola en uno o dos minutos.
 *
 * Los campos con "Por confirmar" o vacíos ('') son datos que aún faltan
 * (fecha, lugares, horas...). Mientras estén vacíos, la página muestra
 * "Por confirmar" y oculta la cuenta regresiva y el botón de calendario.
 */

export type Icono = 'anillos' | 'copas' | 'camara' | 'cena' | 'baile' | 'fiesta' | 'luna' | 'carta';

export const boda = {
  novia: {
    nombre: 'Juliana Sofía Valencia Henao',
    apodo: 'Juli',
    color: 'el vinotinto',
  },
  novio: {
    nombre: 'Juan David Rubio Suaza',
    apodo: 'Juan',
    color: 'el azul, en todos sus tonos',
  },

  /**
   * Fecha y hora en que empieza la ceremonia, con la zona horaria de Colombia (-05:00).
   * Ejemplo: '2027-06-12T16:00:00-05:00'.  Déjenla en '' mientras no esté confirmada.
   */
  fecha: '',
  /** Duración aproximada del evento (horas), para el recordatorio en el calendario. */
  duracionHoras: 8,
  /** Ciudad o municipio, ej. 'Medellín, Antioquia'. */
  ciudad: '',

  invitacion:
    'Con la alegría de nuestras familias, tenemos el honor de invitarte a celebrar el día en que uniremos nuestras vidas.',
  frase: {
    texto: 'Amar no es mirarse el uno al otro; es mirar juntos en la misma dirección.',
    autor: 'Antoine de Saint-Exupéry',
  },

  ceremonia: {
    titulo: 'Ceremonia',
    lugar: 'Por confirmar',
    direccion: '',
    hora: '', // texto libre, ej. '4:00 p. m.'
    /** Lo que escribirían en el buscador de Google Maps, ej. 'Parroquia Santa Gertrudis, Envigado'. */
    mapa: '',
  },
  recepcion: {
    titulo: 'Recepción',
    lugar: 'Por confirmar',
    direccion: '',
    hora: '',
    mapa: '',
  },

  /** Momentos del día. icono: anillos | copas | camara | cena | baile | fiesta | luna | carta */
  itinerario: [
    { hora: '', titulo: 'Ceremonia', descripcion: 'El momento en que nos daremos el “sí”.', icono: 'anillos' },
    { hora: '', titulo: 'Fotos y cóctel de bienvenida', descripcion: 'Un brindis y muchos abrazos.', icono: 'copas' },
    { hora: '', titulo: 'Cena', descripcion: 'Compartiremos la mesa con quienes más queremos.', icono: 'cena' },
    { hora: '', titulo: 'Primer baile', descripcion: 'Nuestro primer baile como esposos.', icono: 'baile' },
    { hora: '', titulo: '¡Fiesta!', descripcion: 'A bailar hasta que el cuerpo aguante.', icono: 'fiesta' },
  ] as { hora: string; titulo: string; descripcion: string; icono: Icono }[],

  vestimenta: {
    estilo: 'Formal',
    descripcion:
      'Queremos verte elegante y cómodo para celebrar toda la noche. Ellas: vestido largo o de coctel. Ellos: traje y corbata.',
    /** Colores que pedimos evitar. */
    reservados: [{ nombre: 'Blanco', hex: '#ffffff', nota: 'reservado para la novia' }],
  },

  regalos: {
    titulo: 'Lluvia de sobres',
    texto:
      'Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, el día de la boda habrá un buzón para la lluvia de sobres.',
    /** Opcional: datos de una cuenta bancaria. Déjenlo vacío para no mostrarlo. */
    cuenta: { banco: '', tipo: '', numero: '', titular: '' },
  },

  rsvp: {
    /** Fecha límite para confirmar, en texto. Ej. '15 de mayo de 2027'. */
    fechaLimite: '',
    /** Máximo de personas que puede registrar cada invitación (incluyéndose). */
    maxPersonas: 4,

    // ↓↓↓ Estos datos los imprime el script de Google (carpeta google-forms/) ↓↓↓
    /** Enlace público del formulario de Google (…/viewform). */
    formularioUrl: '',
    /** Dirección de envío (…/formResponse). Con esto, los invitados confirman sin salir de la página. */
    envioUrl: '',
    campos: {
      nombre: '',
      telefono: '',
      asistencia: '',
      personas: '',
      acompanantes: '',
      restricciones: '',
      otrasRestricciones: '',
      cancion: '',
      mensaje: '',
    },
    /** Secciones del formulario que recorre cada respuesta (no cambiar si usan el script tal cual). */
    paginas: { si: '0,1,2', no: '0,2' },
    /** Deben coincidir EXACTAMENTE con las opciones del formulario de Google. */
    opciones: {
      si: 'Sí, ¡allí estaré!',
      no: 'Lo siento, no podré asistir',
      restricciones: ['Ninguna', 'Vegetariana', 'Vegana', 'Sin gluten', 'Sin lactosa'],
    },
    // ↑↑↑ ------------------------------------------------------------------ ↑↑↑

    /** Opcional: WhatsApp para confirmar, con indicativo y sin espacios. Ej. '573001234567'. */
    whatsapp: '',
  },

  hashtag: '#JuliYJuan',
};

// ---------- utilidades (no es necesario editar) ----------

const zona = 'America/Bogota';

export const fechaBoda = boda.fecha ? new Date(boda.fecha) : null;

export function fechaLarga(d: Date | null = fechaBoda) {
  if (!d) return '';
  const txt = new Intl.DateTimeFormat('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: zona,
  }).format(d);
  return txt.charAt(0).toUpperCase() + txt.slice(1);
}

export function fechaPartes(d: Date | null = fechaBoda) {
  if (!d) return null;
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('es-CO', { ...o, timeZone: zona }).format(d);
  return {
    diaSemana: f({ weekday: 'long' }),
    dia: f({ day: 'numeric' }),
    mes: f({ month: 'long' }),
    anio: f({ year: 'numeric' }),
    hora: f({ hour: 'numeric', minute: '2-digit', hour12: true }),
    numerica: [f({ day: '2-digit' }), f({ month: '2-digit' }), f({ year: 'numeric' })].join(' · '),
  };
}

export const rsvpEmbebido = Boolean(
  boda.rsvp.envioUrl && boda.rsvp.campos.nombre && boda.rsvp.campos.asistencia,
);

export const mapsBusqueda = (q: string) => q || boda.ciudad || 'Colombia';
export const mapsEmbed = (q: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(mapsBusqueda(q))}&z=${q ? 16 : boda.ciudad ? 12 : 5}&output=embed`;
export const mapsComoLlegar = (q: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsBusqueda(q))}`;
export const wazeComoLlegar = (q: string) => `https://waze.com/ul?q=${encodeURIComponent(mapsBusqueda(q))}&navigate=yes`;
