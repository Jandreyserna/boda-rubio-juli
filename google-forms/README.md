# 💌 Formulario de confirmación (Google Forms)

La página tiene una sección **"Confirma tu asistencia"** que funciona de dos maneras:

| Modo | Qué ve el invitado | Qué hay que configurar |
|---|---|---|
| **Integrado** (recomendado) | Un formulario bonito, paso a paso, **dentro de la página**. Al enviar, ve una animación de agradecimiento con lluvia de pétalos. La respuesta llega a Google Forms. | `formularioUrl`, `envioUrl` y `campos` en `src/data/boda.ts` |
| **Enlace** | Un botón que abre el formulario de Google en otra pestaña. | Solo `formularioUrl` |

En los dos casos **los novios reciben un correo** cada vez que alguien responde, y todo queda en una hoja de cálculo.

---

## 1. Crear el formulario (una sola vez, ~5 minutos)

1. Entra a **https://script.google.com** con la cuenta de Google de Juan o de Juli → **Nuevo proyecto**.
2. Borra el contenido y pega todo el archivo [`crear-formulario-rsvp.gs`](./crear-formulario-rsvp.gs).
3. Edita el bloque `CONFIG` del principio:
   - `fechaBoda`, `lugar`, `fechaLimite` (ya vienen con los datos de la boda; revísalos)
   - `correosNotificacion`: los correos que deben recibir el aviso de cada confirmación.
4. Guarda (💾), elige la función **`crearFormulario`** en la barra superior y pulsa **▶ Ejecutar**.
5. Google pedirá permisos: **Revisar permisos** → elige la cuenta → **Configuración avanzada** → **Ir a … (no seguro)** → **Permitir**.
   > Sale ese aviso porque el script lo crearon ustedes y no es una app publicada. Solo pide permiso para crear el formulario, la hoja de respuestas y enviar correos desde su propia cuenta.
6. Abre el **Registro de ejecución** (abajo). Verás:
   - 📝 enlace para **editar** el formulario,
   - 🔗 enlace para **invitados**,
   - 📊 la **hoja de respuestas**,
   - 👇 un bloque como este:

   ```ts
       formularioUrl: "https://docs.google.com/forms/d/e/1FAIpQL.../viewform",
       envioUrl: "https://docs.google.com/forms/d/e/1FAIpQL.../formResponse",
       campos: {
         nombre: '123456789',
         telefono: '987654321',
         ...
       },
   ```

## 2. Conectarlo a la página

Abre `src/data/boda.ts`, busca la sección `rsvp:` y **reemplaza** `formularioUrl`, `envioUrl` y `campos` por lo que copiaste. Guarda, sube los cambios a GitHub y en 1–2 minutos la página mostrará el formulario integrado.

> ⚠️ Si cambias el texto de las opciones ("Sí, ¡allí estaré!", "Vegetariana"...) en Google Forms, cámbialo igual en `opciones` dentro de `boda.ts`. Deben coincidir letra por letra.

**Prueba final:** abre la página, confirma con un nombre de prueba y revisa que aparezca en la hoja de respuestas y que llegue el correo. Luego borra esa fila de prueba.

## 3. Darle el estilo de la boda (opcional, 2 minutos)

Google no permite cambiar los colores desde un script, así que se hace a mano. En el formulario, pulsa el ícono de la **paleta 🎨 (Personalizar tema)**:

| Opción | Valor |
|---|---|
| **Imagen del encabezado** | Sube [`encabezado-formulario.png`](./encabezado-formulario.png) (está en esta carpeta) |
| **Color** | Personalizado → `#73192D` (vinotinto) |
| **Fondo** | El tono más claro que ofrezca |
| **Fuente del encabezado** | *Playfair Display* o *Lora* (si aparecen), si no **Formal** |
| **Fuente de preguntas y texto** | *Lora* o la que más les guste |

Y en **Configuración → Respuestas** pueden activar *"Recibir notificaciones por correo electrónico sobre nuevas respuestas"* como aviso adicional.

## Estructura del formulario

1. **💌 Tus datos** — nombre completo, teléfono/WhatsApp y *¿Nos acompañarás?*
   - "Sí, ¡allí estaré!" → continúa a la sección 2
   - "Lo siento, no podré asistir" → salta a la sección 3
2. **🥂 Detalles de tu asistencia** — número de personas (máx. configurable), nombres de acompañantes, preferencias alimentarias, alergias y la canción que no puede faltar.
3. **✍️ Un mensaje para Juan & Juli** — texto libre opcional.

## Preguntas frecuentes

- **¿Puedo cambiar las preguntas después?** Sí, desde el enlace de edición. Si agregas preguntas nuevas, el formulario integrado de la página no las mostrará: o las agregas también en `src/components/Rsvp.astro`, o dejas solo el modo *Enlace* (borrando `envioUrl`).
- **¿Cómo dejo de recibir correos?** En script.google.com → tu proyecto → ⏰ *Activadores* → elimina el activador `alRecibirRespuesta`.
- **¿Cómo cierro las confirmaciones?** En el formulario → pestaña *Respuestas* → desactiva *Aceptando respuestas*.
