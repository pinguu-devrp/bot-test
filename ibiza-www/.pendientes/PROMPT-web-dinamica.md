# Prompt: web pública de Ibiza RP más dinámica (13-dic-2026)

Actúa como diseñador front-end senior. Rehaz el ritmo de la web pública de Ibiza Roleplay
(`ibiza-www`, servida por el bot en www.ibizaroleplayerlc.com) para que sea más dinámica y
«dopamínica», con la sensación de una página de producto de Apple, pero centrada en el roleplay
y sin perder el tono formal. Castellano cercano, nunca condescendiente.

## Lo que pide el owner (literal en el fondo, ordenado)
Portada
1. Quitar la cifra «Norma de la casa · 1 personaje por jugador» de la franja de cifras.
2. «Cómo unirse» se queda como está.
3. El bloque del panel se queda, pero el título pasa de «Tu vida, en un panel» a «Tu personaje, en un panel».

Conócenos
4. Quitar la foto del Barrio Chino. En su lugar, las fotos de las tiendas (img/1, 3, 5, 14, 16, 17
   y 18.webp) que van rotando solas y cambian en cada visita.
5. Añadir más contenido.
6. Quitar la sección «Staff» (los marcadores [NOMBRE]) y poner un resumen de cómo actúa el staff.

Nuestro roleplay
7. Más dinámico: clips de la comunidad (Medal…) reproduciéndose de fondo. Los clips aún no
   están: dejar el hueco preparado y, mientras tanto, un fondo en movimiento con fotos reales.
8. Quitar las tarjetas Identidad (DNI o NIE) y Permisos (carnet y licencias). Lo de los datos clínicos pasa a una frase dentro de «Cómo roleamos».
9. Explicar cómo roleamos: una visión general.

Desbaneos y Contacto: no se tocan.

## Reglas que no se pueden romper
- CSP de `_headers`: nada de `<style>`, `style=""` ni `<script>` en línea. Solo clases y archivos
  propios. Los vídeos necesitarán `media-src 'self'`, y el bot tendrá que servir .mp4/.webm con
  rangos (Range/206: sin eso, Safari en iPhone no los reproduce). Esto entra cuando lleguen los clips.
- Accesibilidad: WCAG AA, foco visible, zonas táctiles de 44 px o más, textos de enlace
  descriptivos. Con `prefers-reduced-motion: reduce`, nada se mueve solo y todo se ve.
- Sin JavaScript, todo el contenido se ve (las animaciones solo se aplican con `html:not(.sin-js)`).
- Mobile first, de 360 a 1440 px. Sin librerías externas ni CDN: el JS va en `assets/sitio.js`.
- Nada inventado: ni cifras ni datos del staff. Lo que no se sepa va como [PLACEHOLDER] o se deja fuera.
- Paleta y tipografías actuales (coral #ff8a5b, turquesa #46d6c3, Bricolage Grotesque, Inter y
  JetBrains Mono). Nada de degradados chillones ni de emojis como iconos.
- Los textos que el owner pidió antes se mantienen (el CK borra también la cuenta de Instagram del rol).
- Al acabar: subir el `?v=` de CSS y JS, `node --check`, copiar a `ibiza-bot/www` con robocopy
  (sin LEEME ni vista previa), `npm.cmd test`, commits en ramas nuevas y SIN push.

## Recursos de movimiento (todos con clase, IntersectionObserver y reduced-motion)
- `.revela`: aparece subiendo al entrar en pantalla, con escalonado por hijos en `.revela-grupo`.
- Frase grande que se ilumina palabra a palabra según el scroll (`.frase-scroll`).
- Cinta de fotos que se desliza sola (`.cinta`): se para al pasar el ratón y con reduced-motion.
- Galería con fundido que rota sola (`.galeria`) y empieza por una foto al azar en cada visita.
- Fondo en movimiento (`.fondo-vivo`): fotos con efecto Ken Burns; cuando haya clips, un `<video muted loop playsinline>`.
- Barra superior que se compacta al hacer scroll y barra fina de progreso de lectura.
- Brillo que sigue al cursor en las tarjetas con enlace (solo con puntero fino).
