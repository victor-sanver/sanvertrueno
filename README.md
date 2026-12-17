# Sanvertrueno · Instalaciones eléctricas en Barcelona

Web de mi empresa de electricidad, hecha para el Endterm de Lenguajes de Marcas (M04, DAW La Salle) con HTML, CSS y JavaScript sin librerías.

## Enlaces

- **Web publicada (Vercel):** https://sanvertrueno.vercel.app/
- **Repositorio (GitHub):** https://github.com/victor-sanver/sanvertrueno

## Planificación (DIB01)

| Apartado | Mi decisión |
|---|---|
| Temática | Página web de negocio: empresa de instalaciones eléctricas |
| Objetivo | Mostrar los servicios y las tarifas, buscar servicios, pedir presupuesto con un formulario y consultar el tiempo para planificar los trabajos |
| Público (target) | Particulares, comunidades, comercios y empresas que necesitan instalaciones o mantenimiento eléctrico |
| Alcance | Local: Barcelona y alrededores |
| Nombre | Sanvertrueno |
| Logo | assets/logo.svg |
| Paleta | Primario #FBC02D (amarillo) · Secundario #8BC34A (verde claro) · Texto #212121 · Fondo #FAFAFA |
| Tipografía principal | Montserrat (títulos): h1 2rem · h2 1.5rem · h3 1.125rem |
| Tipografía secundaria | Open Sans (texto): párrafo 1rem |
| API | Open-Meteo, sin clave: https://api.open-meteo.com/v1/forecast (Barcelona, latitud 41.39 y longitud 2.17) |

## Bocetos (DIB02 y DIB03)

| Móvil | Escritorio |
|---|---|
| ![Boceto móvil](assets/boceto-mobile.jpg) | ![Boceto escritorio](assets/boceto-desktop.jpg) |

## Capturas de la web terminada

| Móvil | Escritorio |
|---|---|
| ![Captura móvil](assets/captura-mobile.png) | ![Captura escritorio](assets/captura-desktop.png) |

## Funcionamiento: comportamientos interactivos

**1. Filtro de búsqueda en tiempo real.** Al escribir en «Buscar servicio», solo se ven las tarjetas que contienen ese texto. En la captura, al escribir «cuadro» solo queda la tarjeta Cuadros.

![Filtro de búsqueda](assets/captura-filtro.png)

**2. Menú desplegable en el móvil.** En pantallas pequeñas el menú se esconde y aparece el botón «Menú», que lo abre y lo cierra.

![Menú desplegable abierto](assets/captura-menu.png)

**3. Modo oscuro.** El botón de la luna cambia la página a colores oscuros, y otra pulsación la devuelve al modo claro.

![Modo oscuro](assets/captura-oscuro.png)

**4. Validación del formulario.** El navegador no deja enviar el formulario si falta un dato o está mal escrito. En la captura falta elegir el servicio.

![Validación del formulario](assets/captura-formulario.png)

**5. El tiempo en Barcelona (API).** La web pide a Open-Meteo la temperatura y el viento actuales y los muestra en la sección «El tiempo en Barcelona» (se ve en la captura de escritorio). Mientras carga sale «Cargando el tiempo...» y, si falla, un mensaje de error.

## Estructura del proyecto

```
/index.html
/README.md
/css/styles.css
/js/main.js
/assets/logo.svg
/assets/boceto-mobile.jpg
/assets/boceto-desktop.jpg
/assets/captura-mobile.png
/assets/captura-desktop.png
/assets/captura-filtro.png
/assets/captura-menu.png
/assets/captura-oscuro.png
/assets/captura-formulario.png
```

## Qué incluye

**HTML (T2):** head con charset, viewport, title, favicon y script con defer; estructura semántica con header, nav, main con 5 section y footer; títulos, párrafos, una tabla de tarifas, imagen con alt; formulario de presupuesto con 4 campos, select obligatorio, label unido a cada campo y validación nativa (required, type email, pattern y minlength).

**CSS (T3):** diseño mobile-first con una media query a partir de 768 px; Grid para las tarjetas y Flexbox para el header, el menú y el formulario; variables en :root (colores, fuentes, espacios y sombra); CSS ordenado por secciones (variables, reset, general, header, main, componentes, formulario, footer, escritorio y modo oscuro); unidades rem y %; zonas táctiles de 48 px; hover y transiciones; foco visible y estados de validación; indicador del menú activo.

**JavaScript (T4):**
1. Filtro de búsqueda de servicios en tiempo real.
2. Menú desplegable en el móvil (control de colapso).
3. Modo oscuro con un botón.
4. Tiempo actual de Barcelona con la API de Open-Meteo, usando fetch, async/await, try/catch y mensajes de carga y de error.

**Despliegue (T5):** publicado en Vercel, que se actualiza solo con cada git push.

## Declaración Transparente de IA

He usado una IA (Claude) como **tutor** durante el proyecto, de esta forma:

- **Para aprender:** me explicaba cada concepto (head, Flexbox, Grid, variables CSS, eventos de JavaScript, fetch...) con teoría corta, analogías de mi trabajo de electricista y ejemplos de otro negocio inventado (un taller de furgonetas), nunca con mis datos.
- **Para montar el código línea a línea:** en muchas líneas me daba tres opciones y yo elegía la correcta razonando por qué; cuando me equivocaba, me daba pistas y un ejemplo de otra cosa hasta que acertaba. En otras partes adapté yo el ejemplo con los datos de mi empresa (textos, colores, servicios, rutas).
- **Para encontrar errores:** revisaba lo que yo escribía y me señalaba los fallos (por ejemplo, un bloque CSS pegado dentro de otro, o una ruta mal puesta) para que los corrigiera yo.
- **Para Git, GitHub y Vercel:** me guió paso a paso para instalar Git, crear el repositorio, hacer los commits y publicar la web.
- **Para este README:** me ayudó a redactarlo a partir de mis datos y yo lo he revisado. 

Todas las decisiones del proyecto (temática, nombre, colores, servicios, bocetos, tarifas) son mías, y todo el código lo he escrito, probado y subido yo. Puedo explicar qué hace cada parte del código. Gracias un abarazo..
> «Trabajo de día, estudio de noche; esta web es la prueba de que el esfuerzo enciende la luz.»# Sanvertrueno · Instalaciones eléctricas en Barcelona

Web de mi empresa de electricidad, hecha para el Endterm de Lenguajes de Marcas (M04, DAW La Salle) con HTML, CSS y JavaScript sin librerías.

## Enlaces

- **Web publicada (Vercel):** https://sanvertrueno.vercel.app/
- **Repositorio (GitHub):** https://github.com/victor-sanver/sanvertrueno

## Planificación (DIB01)

| Apartado | Mi decisión |
|---|---|
| Temática | Página web de negocio: empresa de instalaciones eléctricas |
| Objetivo | Mostrar los servicios y las tarifas, buscar servicios, pedir presupuesto con un formulario y consultar el tiempo para planificar los trabajos |
| Público (target) | Particulares, comunidades, comercios y empresas que necesitan instalaciones o mantenimiento eléctrico |
| Alcance | Local: Barcelona y alrededores |
| Nombre | Sanvertrueno |
| Logo | assets/logo.svg |
| Paleta | Primario #FBC02D (amarillo) · Secundario #8BC34A (verde claro) · Texto #212121 · Fondo #FAFAFA |
| Tipografía principal | Montserrat (títulos): h1 2rem · h2 1.5rem · h3 1.125rem |
| Tipografía secundaria | Open Sans (texto): párrafo 1rem |
| API | Open-Meteo, sin clave: https://api.open-meteo.com/v1/forecast (Barcelona, latitud 41.39 y longitud 2.17) |

## Bocetos (DIB02 y DIB03)

| Móvil | Escritorio |
|---|---|
| ![Boceto móvil](assets/boceto-mobile.jpg) | ![Boceto escritorio](assets/boceto-desktop.jpg) |

## Capturas de la web terminada

| Móvil | Escritorio |
|---|---|
| ![Captura móvil](assets/captura-mobile.png) | ![Captura escritorio](assets/captura-desktop.png) |

## Estructura del proyecto

```
/index.html
/README.md
/css/styles.css
/js/main.js
/assets/logo.svg
/assets/boceto-mobile.jpg
/assets/boceto-desktop.jpg
/assets/captura-mobile.png
/assets/captura-desktop.png
```

## Qué incluye

**HTML (T2):** head con charset, viewport, title, favicon y script con defer; estructura semántica con header, nav, main con 5 section y footer; títulos, párrafos, una tabla de tarifas, imagen con alt; formulario de presupuesto con 4 campos, select obligatorio, label unido a cada campo y validación nativa (required, type email, pattern y minlength).

**CSS (T3):** diseño mobile-first con una media query a partir de 768 px; Grid para las tarjetas y Flexbox para el header, el menú y el formulario; variables en :root (colores, fuentes, espacios y sombra); CSS ordenado por secciones (variables, reset, general, header, main, componentes, formulario, footer, escritorio y modo oscuro); unidades rem y %; zonas táctiles de 48 px; hover y transiciones; foco visible y estados de validación; indicador del menú activo.

**JavaScript (T4):**
1. Filtro de búsqueda de servicios en tiempo real.
2. Menú desplegable en el móvil (control de colapso).
3. Modo oscuro con un botón.
4. Tiempo actual de Barcelona con la API de Open-Meteo, usando fetch, async/await, try/catch y mensajes de carga y de error.

**Despliegue (T5):** publicado en Vercel, que se actualiza solo con cada git push.

## Declaración Transparente de IA

He usado una IA (Claude) como **tutor** durante el proyecto, de esta forma:

- **Para aprender:** me explicaba cada concepto (head, Flexbox, Grid, variables CSS, eventos de JavaScript, fetch...) con teoría corta, analogías de mi trabajo de electricista y ejemplos de otro negocio inventado (un taller de furgonetas), nunca con mis datos.
- **Para montar el código línea a línea:** en muchas líneas me daba tres opciones y yo elegía la correcta razonando por qué; cuando me equivocaba, me daba pistas y un ejemplo de otra cosa hasta que acertaba. En otras partes adapté yo el ejemplo con los datos de mi empresa (textos, colores, servicios, rutas).
- **Para encontrar errores:** revisaba lo que yo escribía y me señalaba los fallos (por ejemplo, un bloque CSS pegado dentro de otro, o una ruta mal puesta) para que los corrigiera yo.
- **Para Git, GitHub y Vercel:** me guió paso a paso para instalar Git, crear el repositorio, hacer los commits y publicar la web.
- **Para este README:** me ayudó a redactarlo a partir de mis datos y yo lo he revisado. 

Todas las decisiones del proyecto (temática, nombre, colores, servicios, bocetos, tarifas) son mías, y todo el código lo he escrito, probado y subido yo. Puedo explicar qué hace cada parte del código. Gracias un abarazo..
> «Trabajo de día, estudio de noche; esta web es la prueba de que el esfuerzo enciende la luz.»