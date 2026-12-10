/**
 * ============================================================
 *  Formulario de confirmación de asistencia · Boda Juan & Juli
 * ============================================================
 *
 *  Este script crea, en TU cuenta de Google:
 *    1. Un formulario de Google con 3 secciones (datos → detalles → mensaje),
 *       que se salta los detalles si la persona responde que no podrá ir.
 *    2. Una hoja de cálculo donde se guardan todas las respuestas.
 *    3. Un aviso por correo a los novios cada vez que alguien confirma.
 *    4. En el registro de ejecución, el bloque `rsvp` listo para pegar
 *       en src/data/boda.ts (así los invitados confirman desde la página).
 *
 *  CÓMO USARLO (5 minutos):
 *    a) Entra a https://script.google.com → "Nuevo proyecto".
 *    b) Borra lo que aparece y pega TODO este archivo.
 *    c) Ajusta la sección CONFIG de abajo (correos, fechas…) y guarda (Ctrl+S).
 *    d) Arriba, elige la función `crearFormulario` y pulsa ▶ Ejecutar.
 *    e) Google pedirá permisos: "Revisar permisos" → tu cuenta →
 *       "Configuración avanzada" → "Ir a … (no seguro)" → Permitir.
 *       (Sale ese aviso porque el script lo escribiste tú, no una app publicada.)
 *    f) Abre "Registro de ejecución" y copia lo que imprime.
 *
 *  Más detalles en google-forms/README.md
 */

// ----------------------------- CONFIG -----------------------------
const CONFIG = {
  titulo: 'Juan & Juli · Confirmación de asistencia',
  fechaBoda: 'viernes 17 de septiembre de 2027, 4:30 p. m.',
  lugar: 'Hotel Ciela, Coveñas (Sucre)',
  // Completa la frase 'Por favor, confírmanos tu asistencia ___.'
  fechaLimite: 'a más tardar en agosto de 2027',
  maxPersonas: 4, // máximo de personas por confirmación (igual que en boda.ts)
  urlPagina: 'https://jandreyserna.github.io/boda-rubio-juli/',

  // Quiénes reciben un correo con cada confirmación.
  // Si lo dejas vacío, se usa el correo de la cuenta que ejecuta el script.
  correosNotificacion: [
    // 'correo-de-juli@gmail.com',
    // 'correo-de-juan@gmail.com',
  ],
};

// Deben coincidir EXACTAMENTE con `opciones` en src/data/boda.ts
const OPCIONES = {
  si: 'Sí, ¡allí estaré!',
  no: 'Lo siento, no podré asistir',
  restricciones: ['Ninguna', 'Vegetariana', 'Vegana', 'Sin gluten', 'Sin lactosa'],
};
// ------------------------------------------------------------------

function crearFormulario() {
  const form = FormApp.create(CONFIG.titulo);

  form
    .setDescription(
      [
        '💌 ¡Nos casamos! Y queremos compartir este día contigo.',
        '',
        `📅 Fecha: ${CONFIG.fechaBoda}`,
        `📍 Lugar: ${CONFIG.lugar}`,
        '',
        `Por favor, confírmanos tu asistencia ${CONFIG.fechaLimite}.`,
        'Solo te tomará un minuto. ✨',
        '',
        `Toda la información de la boda: ${CONFIG.urlPagina}`,
      ].join('\n'),
    )
    .setConfirmationMessage(
      '¡Gracias por confirmar! 💕\n\nTu respuesta nos llegó y nos hace muy felices. ' +
        `Recuerda que toda la información está en ${CONFIG.urlPagina}\n\nCon cariño, Juan & Juli.`,
    )
    .setProgressBar(true)
    .setCollectEmail(false)
    .setAllowResponseEdits(false)
    .setShowLinkToRespondAgain(true);

  // ---------- Sección 1 · Tus datos ----------
  form
    .addSectionHeaderItem()
    .setTitle('💌 Tus datos')
    .setHelpText('Cuéntanos quién nos confirma.');

  const nombre = form.addTextItem().setTitle('Nombre completo').setRequired(true);

  const telefono = form
    .addTextItem()
    .setTitle('Teléfono / WhatsApp')
    .setHelpText('Por si necesitamos avisarte algo de última hora.')
    .setRequired(true);

  const asistencia = form
    .addMultipleChoiceItem()
    .setTitle('¿Nos acompañarás en este día tan especial?')
    .setRequired(true);

  // ---------- Sección 2 · Detalles de tu asistencia ----------
  const paginaDetalles = form
    .addPageBreakItem()
    .setTitle('🥂 Detalles de tu asistencia')
    .setHelpText('¡Qué alegría! Ayúdanos con estos datos para tenerlo todo listo.');

  const personas = form
    .addTextItem()
    .setTitle('¿Cuántas personas asistirán? (incluyéndote)')
    .setHelpText(`Máximo ${CONFIG.maxPersonas} por invitación.`)
    .setValidation(
      FormApp.createTextValidation()
        .setHelpText(`Escribe un número entre 1 y ${CONFIG.maxPersonas}.`)
        .requireNumberBetween(1, CONFIG.maxPersonas)
        .build(),
    );

  const acompanantes = form
    .addParagraphTextItem()
    .setTitle('Nombres de tus acompañantes')
    .setHelpText('Si vienes con alguien más, escribe sus nombres (uno por línea).');

  const restricciones = form
    .addCheckboxItem()
    .setTitle('¿Alguna preferencia o restricción alimentaria?')
    .setChoiceValues(OPCIONES.restricciones);

  const otras = form.addTextItem().setTitle('Alergias u otras indicaciones (opcional)');

  const cancion = form
    .addTextItem()
    .setTitle('🎶 ¿Qué canción no puede faltar en la fiesta?')
    .setHelpText('Artista – canción. ¡La pondremos en la lista del DJ!');

  // ---------- Sección 3 · Mensaje para los novios ----------
  const paginaMensaje = form
    .addPageBreakItem()
    .setTitle('✍️ Un mensaje para Juan & Juli')
    .setHelpText('Opcional, pero nos encantará leerte.');

  const mensaje = form.addParagraphTextItem().setTitle('Escríbenos algo bonito');

  // Si responde que no, salta directo al mensaje
  asistencia.setChoices([
    asistencia.createChoice(OPCIONES.si, paginaDetalles),
    asistencia.createChoice(OPCIONES.no, paginaMensaje),
  ]);

  // ---------- Hoja de respuestas ----------
  const hoja = SpreadsheetApp.create('Respuestas · Boda Juan & Juli');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());

  // ---------- Aviso por correo ----------
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === 'alRecibirRespuesta')
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('alRecibirRespuesta').forForm(form).onFormSubmit().create();

  // ---------- Datos para la página web ----------
  const campos = {
    nombre: idDeEntrada_(form, nombre.createResponse('x')),
    telefono: idDeEntrada_(form, telefono.createResponse('x')),
    asistencia: idDeEntrada_(form, asistencia.createResponse(OPCIONES.si)),
    personas: idDeEntrada_(form, personas.createResponse('1')),
    acompanantes: idDeEntrada_(form, acompanantes.createResponse('x')),
    restricciones: idDeEntrada_(form, restricciones.createResponse([OPCIONES.restricciones[0]])),
    otrasRestricciones: idDeEntrada_(form, otras.createResponse('x')),
    cancion: idDeEntrada_(form, cancion.createResponse('x')),
    mensaje: idDeEntrada_(form, mensaje.createResponse('x')),
  };

  const publicado = form.getPublishedUrl();
  const envio = publicado.replace(/\/viewform.*$/, '/formResponse');

  const bloque = [
    '    formularioUrl: ' + JSON.stringify(publicado) + ',',
    '    envioUrl: ' + JSON.stringify(envio) + ',',
    '    campos: {',
    ...Object.entries(campos).map(([k, v]) => `      ${k}: '${v}',`),
    '    },',
  ].join('\n');

  Logger.log('✅ ¡Formulario creado!');
  Logger.log('📝 Editar el formulario: ' + form.getEditUrl());
  Logger.log('🔗 Enlace para invitados: ' + publicado);
  Logger.log('📊 Hoja de respuestas: ' + hoja.getUrl());
  Logger.log(
    '\n👇 Copia estas líneas y reemplaza las equivalentes dentro de `rsvp` en src/data/boda.ts:\n\n' + bloque + '\n',
  );
}

/** Obtiene el número "entry.XXXX" de una pregunta usando un enlace pre-rellenado. */
function idDeEntrada_(form, respuestaDeItem) {
  const url = form.createResponse().withItemResponse(respuestaDeItem).toPrefilledUrl();
  const m = url.match(/entry\.(\d+)=/);
  return m ? m[1] : '';
}

/** Se ejecuta sola con cada respuesta: envía un correo bonito a los novios. */
function alRecibirRespuesta(e) {
  const respuestas = e.response.getItemResponses();
  const valor = (titulo) => {
    const r = respuestas.find((x) => x.getItem().getTitle().indexOf(titulo) === 0);
    if (!r) return '';
    const v = r.getResponse();
    return Array.isArray(v) ? v.join(', ') : String(v);
  };

  const nombre = valor('Nombre completo') || 'Alguien';
  const va = valor('¿Nos acompañarás') === OPCIONES.si;
  const personas = valor('¿Cuántas personas') || '1';

  const asunto = va
    ? `💍 ${nombre} confirmó asistencia (${personas} ${personas === '1' ? 'persona' : 'personas'})`
    : `✉️ ${nombre} no podrá asistir`;

  const filas = respuestas
    .map(
      (r) =>
        `<tr><td style="padding:6px 12px;color:#8a6a39;font-size:13px;vertical-align:top">${r.getItem().getTitle()}</td>` +
        `<td style="padding:6px 12px;color:#2b221d">${[].concat(r.getResponse()).join(', ')}</td></tr>`,
    )
    .join('');

  const html =
    '<div style="font-family:Georgia,serif;background:#f4ecdd;padding:24px">' +
    '<div style="max-width:560px;margin:auto;background:#fbf6ec;border-top:6px solid #73192d;padding:24px">' +
    `<h2 style="color:#73192d;font-weight:normal;margin:0 0 4px">${va ? '¡Una confirmación más! 🎉' : 'Nueva respuesta'}</h2>` +
    `<p style="color:#2b4670;margin:0 0 16px">${asunto}</p>` +
    `<table style="border-collapse:collapse;width:100%">${filas}</table>` +
    '<p style="color:#8a6a39;font-size:12px;margin-top:20px">Todas las respuestas están en la hoja de cálculo del formulario.</p>' +
    '</div></div>';

  const destinatarios = CONFIG.correosNotificacion.length
    ? CONFIG.correosNotificacion.join(',')
    : Session.getEffectiveUser().getEmail();

  MailApp.sendEmail({ to: destinatarios, subject: asunto, htmlBody: html, name: 'Boda Juan & Juli' });
}
