# 💍 Juan & Juli · Página de la boda

Página web de la boda de **Juan David Rubio Suaza** y **Juliana Sofia Valencia Henao**, hecha con [Astro](https://astro.build) y publicada gratis en GitHub Pages.

Diseño vintage en papel antiguo, con los colores favoritos de los novios: **azul en todos sus tonos** (Juan) y **vinotinto** (Juli).

🔗 **https://jandreyserna.github.io/boda-rubio-juli/**

## ✨ Qué tiene

- **Sobre con sello de lacre**: el invitado rompe el sello y la invitación sale del sobre.
- **Portada** con camafeo dorado, nombres y fecha.
- **Cuenta regresiva** en boletos antiguos.
- **Los novios**: “Dos colores, una historia”, con muestras de color interactivas.
- **Detalles** de ceremonia y recepción, con botones *Cómo llegar* (Google Maps / Waze) y *Agregar al calendario* (Google, Apple, Outlook).
- **Mapa** en una postal con estampilla, con pestañas Ceremonia / Recepción.
- **Itinerario**, **código de vestimenta** con paletas de colores sugeridos y un mensaje: **tu compañía es lo más valioso**.
- **Galería** de polaroids con visor a pantalla completa.
- **Confirmar asistencia** paso a paso, conectado a **Google Forms** (ver [`google-forms/`](google-forms/README.md)), con aviso por correo a los novios, o por **WhatsApp**.
- Botón flotante de confirmación, menú para celular y vista previa bonita al compartir por WhatsApp.

## ✏️ Cómo editar la información

**Todo el contenido está en un solo archivo: [`src/data/boda.ts`](src/data/boda.ts).**
Fecha, lugares, horas, itinerario, vestimenta, confirmación, WhatsApp… Cambien los textos, guarden y suban los cambios: GitHub publica la nueva versión sola en 1–2 minutos.

Mientras un dato esté vacío (`''`), la página muestra “Por confirmar”.

### Fotos

La galería cuenta **nuestra historia** en orden: cada foto es un capítulo.

1. Pongan las fotos originales numeradas (`1.jpeg`, `2.jpeg`, …) en la carpeta `images/` (esa carpeta **no** se sube a GitHub, son muy pesadas).
2. Ejecuten `node scripts/optimizar-fotos.mjs` → crea versiones livianas en `src/assets/galeria/` (solo procesa las nuevas; con `--forzar` las rehace todas).
3. Aparecen solas en la galería, en orden. Los pies de foto se editan en `src/data/boda.ts` → `historia.capitulos` (el primero es para la foto 1, el segundo para la 2…).

Las fotos de la portada, de “Los novios” y la imagen para compartir en redes están en `src/assets/fotos/`.

### Formulario de confirmación

Sigan la guía [`google-forms/README.md`](google-forms/README.md): un script crea el formulario de Google ya diseñado, la hoja de respuestas y el aviso por correo, y les da los datos para pegar en `boda.ts`.

## 💻 Trabajar en el computador

Requiere [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install        # solo la primera vez
npm run dev        # vista previa en http://localhost:4321 (se actualiza al guardar)
npm run build      # genera la página final en dist/
```

## 🚀 Publicación

Cada `git push` a la rama `main` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que compila y publica en GitHub Pages (en el repositorio: *Settings → Pages → Source: GitHub Actions*).

## 📁 Estructura

```
src/
  data/boda.ts          ← ✏️ toda la información de la boda
  components/           ← cada sección de la página
  assets/galeria/       ← fotos de la historia (1.jpg, 2.jpg, …)
  assets/fotos/         ← portada, novios e imagen para compartir
  styles/global.css     ← colores, tipografías y estilos generales
google-forms/           ← script y guía del formulario de confirmación
scripts/                ← utilidades (optimizar fotos)
```
