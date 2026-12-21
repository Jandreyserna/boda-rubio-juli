/**
 * ✏️  TODO EL CONTENIDO DE LA PÁGINA SE EDITA EN ESTE ARCHIVO.
 *
 * Cambien los textos entre comillas y guarden. Al subir los cambios a GitHub
 * la página se vuelve a publicar sola en uno o dos minutos.
 *
 * Los campos vacíos ('') son datos que aún faltan (por ejemplo, las horas).
 * Mientras estén vacíos, la página muestra "Por confirmar".
 */

export type Icono = 'anillos' | 'copas' | 'camara' | 'cena' | 'baile' | 'fiesta' | 'luna' | 'carta';

export const boda = {
  novia: {
    nombre: 'Juliana Sofia Valencia Henao',
    apodo: 'Juli',
    /** Cómo le dicen todos (solo en "Para todos, …" de la sección Los novios). */
    paraTodos: 'Juli',
    color: 'el vinotinto',
  },
  novio: {
    nombre: 'Juan David Rubio Suaza',
    apodo: 'Juan',
    /** Cómo le dicen todos (solo en "Para todos, …" de la sección Los novios). */
    paraTodos: 'Rubio',
    color: 'el azul, en todos sus tonos',
  },

  /**
   * Fecha de la boda. Dos formatos posibles:
   *   - Solo el día:        '2027-09-17'
   *   - Día y hora (Colombia, -05:00): '2027-09-17T16:00:00-05:00'
   * Cuando sepan la hora, cámbienla al segundo formato y la cuenta regresiva
   * y el calendario la usarán.
   */
  fecha: '2027-09-17T16:30:00-05:00',
  /** Duración aproximada del evento (horas), para el calendario cuando haya hora. */
  duracionHoras: 8,
  ciudad: 'Coveñas, Sucre',

  invitacion: 'Con mucha alegría, queremos invitarte a celebrar con nosotros el día en que uniremos nuestras vidas.',
  /** Texto de fe que aparece entre la invitación y el versículo. Déjenlo en '' para ocultarlo. */
  fe: 'Reconocemos que hasta aquí nos ha traído Dios. Fuimos creados por Él, somos de Él y queremos que nuestra unión sea para Él.',
  frase: {
    texto: 'Porque de él, y por él, y para él, son todas las cosas. A él sea la gloria por los siglos. Amén.',
    autor: 'Romanos 11:36',
  },

  /**
   * Si la ceremonia y la recepción tienen el mismo `lugar` y `mapa`,
   * la página las muestra juntas en una sola tarjeta y un solo mapa.
   */
  ceremonia: {
    titulo: 'Ceremonia',
    lugar: 'Hotel Ciela',
    direccion: 'Calle 6 #12-460, Primera Ensenada, sector Punta Piedra',
    hora: '4:30 p. m.',
    /** Lo que escribirían en el buscador de Google Maps (se usa para el mapa y para "Cómo llegar"). */
    mapa: 'Ciela Hotel - Coveñas, CL 6 #12-460, Coveñas, Sucre',
    /** Opcional: enlace del lugar copiado desde la app de Google Maps (botón "Abrir en Google Maps"). */
    enlace: 'https://maps.app.goo.gl/SEF8mXhFjjL4BTxE8',
  },
  recepcion: {
    titulo: 'Recepción',
    lugar: 'Hotel Ciela',
    direccion: 'Calle 6 #12-460, Primera Ensenada, sector Punta Piedra',
    hora: '',
    mapa: 'Ciela Hotel - Coveñas, CL 6 #12-460, Coveñas, Sucre',
    enlace: 'https://maps.app.goo.gl/SEF8mXhFjjL4BTxE8',
  },

  /** Momentos del día. icono: anillos | copas | camara | cena | baile | fiesta | luna | carta */
  itinerario: [
    { hora: '4:30 p. m.', titulo: 'Ceremonia', descripcion: 'El momento en que nos daremos el “sí”.', icono: 'anillos' },
    { hora: '', titulo: 'Fotos y cóctel de bienvenida', descripcion: 'Un brindis y muchos abrazos.', icono: 'copas' },
    { hora: '', titulo: 'Cena', descripcion: 'Compartiremos la mesa con quienes más queremos.', icono: 'cena' },
    { hora: '', titulo: 'Primer baile', descripcion: 'Nuestro primer baile como esposos.', icono: 'baile' },
    { hora: '', titulo: '¡Fiesta!', descripcion: 'A bailar hasta que el cuerpo aguante.', icono: 'fiesta' },
  ] as { hora: string; titulo: string; descripcion: string; icono: Icono }[],

  vestimenta: {
    estilo: 'Tonos suaves',
    descripcion: 'Te invitamos a vestir colores pasteles, tierra o neutros.',
    prendas: [
      { para: 'Ellas', texto: 'Vestido largo' },
      { para: 'Ellos', texto: 'Pantalón largo' },
    ],
    /** Paletas de inspiración: [nombre del tono, color]. */
    paletas: [
      {
        nombre: 'Pasteles',
        tonos: [
          ['Rosa palo', '#efc8cc'],
          ['Lavanda', '#d6cbe8'],
          ['Celeste', '#c4dcef'],
          ['Menta', '#cbe6d4'],
          ['Durazno', '#f4d0b8'],
        ],
      },
      {
        nombre: 'Tierra',
        tonos: [
          ['Terracota', '#bf6e4f'],
          ['Camel', '#c19a6b'],
          ['Mostaza', '#c9a24a'],
          ['Oliva', '#8a8a5c'],
          ['Café', '#7a5a43'],
        ],
      },
      {
        nombre: 'Neutros',
        tonos: [
          ['Arena', '#e2d3bb'],
          ['Beige', '#d6c3a3'],
          ['Caqui', '#bfae8a'],
          ['Gris perla', '#cdccc7'],
          ['Topo', '#a08f80'],
        ],
      },
    ] as { nombre: string; tonos: [string, string][] }[],
    /** Colores que pedimos evitar. */
    evitar: [{ nombre: 'Negro', hex: '#151313' }],
  },

  compania: {
    titulo: 'Tu compañía',
    texto:
      'Lo más valioso para nosotros es compartir este día contigo. Tu presencia, tu cariño y tu alegría son todo lo que deseamos.',
  },

  /**
   * Galería contada como historia. Las fotos están en src/assets/galeria
   * numeradas (1.jpg, 2.jpg, …) y se muestran en ese orden: el primer pie
   * es para 1.jpg, el segundo para 2.jpg, etc.
   * `foco` (opcional) elige qué parte de la foto se ve en el recorte (CSS object-position).
   */
  historia: {
    titulo: 'Nuestra historia',
    subtitulo: 'Los momentos que nos trajeron hasta aquí. Toca una foto para verla en grande.',
    capitulos: [
      { pie: 'Donde todo comenzó...' },
      { pie: 'Compartiendo lugares y momentos...' },
      { pie: 'Disfrutando de nuestra compañía…' },
      { pie: 'Aprendiendo a caminar de la mano…' },
      { pie: 'Y con la guía de Dios, nuestra historia siguió creciendo…' },
      { pie: 'Y ahora será un para siempre.' },
      { pie: '…y un sí para siempre' },
    ] as { pie: string; foco?: string }[],
    /** Última tarjeta, sin foto: lleva a confirmar asistencia. Déjenla en '' para ocultarla. */
    continuara: 'El próximo capítulo, contigo',
  },

  rsvp: {
    /** Completa la frase "Por favor, confírmanos ___." Ej. 'antes del 15 de agosto de 2027'. */
    fechaLimite: 'a más tardar en agosto de 2027',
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

    /**
     * WhatsApp para confirmar. `numero` con indicativo (57) y sin espacios.
     * `nombre` es opcional: aparece en el botón junto al número.
     */
    whatsapp: [
      { nombre: 'Juan', numero: '573128579965' },
      { nombre: 'Juli', numero: '573145129509' },
    ],
  },

  hashtag: '#JuanYJuli',
};

// ---------- utilidades (no es necesario editar) ----------

const zona = 'America/Bogota';
const soloDia = /^\d{4}-\d{2}-\d{2}$/.test(boda.fecha);

/** true si `fecha` incluye la hora de inicio. */
export const tieneHora = Boolean(boda.fecha) && !soloDia;

/** Inicio de la boda (si solo hay día, la medianoche de ese día en Colombia). */
export const fechaBoda = boda.fecha ? new Date(soloDia ? `${boda.fecha}T00:00:00-05:00` : boda.fecha) : null;

export const mismoLugar =
  boda.ceremonia.lugar === boda.recepcion.lugar && boda.ceremonia.mapa === boda.recepcion.mapa;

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
    hora: tieneHora ? f({ hour: 'numeric', minute: '2-digit', hour12: true }) : '',
    numerica: [f({ day: '2-digit' }), f({ month: '2-digit' }), f({ year: 'numeric' })].join(' · '),
  };
}

/** Número de WhatsApp en formato legible: 314 512 9509 */
export const telefonoLegible = (n: string) =>
  n.replace(/\D/g, '').replace(/^57(?=\d{10}$)/, '').replace(/^(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3');

export const rsvpEmbebido = Boolean(
  boda.rsvp.envioUrl && boda.rsvp.campos.nombre && boda.rsvp.campos.asistencia,
);

export const mapsBusqueda = (q: string) => q || boda.ciudad || 'Colombia';
export const mapsEmbed = (q: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(mapsBusqueda(q))}&z=${q ? 16 : boda.ciudad ? 12 : 5}&output=embed`;
export const mapsComoLlegar = (q: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsBusqueda(q))}`;
export const wazeComoLlegar = (q: string) => `https://waze.com/ul?q=${encodeURIComponent(mapsBusqueda(q))}&navigate=yes`;
