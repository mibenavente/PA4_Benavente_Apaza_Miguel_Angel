# Casos de Prueba Funcionales — Miguni

Documento de verificación funcional de la aplicación web **Miguni** (gestión de eventos universitarios, participantes e inscripciones).

---

## PF-01: Crear, editar y eliminar un evento

- **Precondiciones:** Backend (`npm run api`) y frontend (`npm run dev`) en ejecución.
- **Datos de entrada:**
  - Registro: Título `Seminario de Pruebas Software`, Tipo `seminario`, Fecha `2027-02-01`, Hora `18:00`, Lugar `Aula Magna 301`, Cupo `35`, Descripción `Sesión práctica de calidad de software.`
  - Edición: Título `Seminario Avanzado de Pruebas`, Cupo `40`.
- **Pasos:**
  1. Navegar a `/eventos/nuevo` desde el enlace **Nuevo evento** de la barra superior.
  2. Completar el formulario con los datos de registro y hacer clic en **Registrar evento**.
  3. Verificar la redirección a `/` y la presencia del nuevo evento en el listado.
  4. Hacer clic en **Editar** en la tarjeta del evento creado, modificar el título y el cupo, y guardar cambios.
  5. Verificar en `/` que la tarjeta refleja los nuevos datos.
  6. Hacer clic en **Eliminar** en la tarjeta, confirmar en el modal **Sí, eliminar** y verificar que desaparece del listado.
- **Resultado esperado:** El evento se crea, se actualiza con los valores precargados y se elimina únicamente tras la confirmación modal.
- **Resultado obtenido:** CUMPLE. Ejecutado el 2026-12-13 con el frontend y `json-server` activos. Se observó el mensaje «Evento registrado correctamente» y la tarjeta en `/`; el formulario de edición apareció precargado; se guardó «Seminario Avanzado de Pruebas» con cupo 40; el modal de confirmación se mostró antes de eliminar y, tras confirmar, apareció «fue eliminado correctamente» y la tarjeta desapareció del listado.

---

## PF-02: Registrar participante, inscribirlo en un evento y comprobarlo en "Inscritos"

- **Precondiciones:** Existe el evento #1 (`Conferencia de Inteligencia Artificial Aplicada`, cupo 80, inscritosCount 0).
- **Datos de entrada:**
  - Participante: Nombre `Sofía Huarcaya`, Email `sofia.huarcaya@continental.edu.pe`, Tipo `estudiante`.
- **Pasos:**
  1. Ir a `/participantes` desde la barra de navegación.
  2. Completar el formulario **Registrar participante** y enviar.
  3. Comprobar el mensaje de éxito y que `Sofía Huarcaya` aparece en la tabla **Participantes registrados**.
  4. Ir a `/` y seleccionar **Ver detalle** en el evento #1.
  5. En **Inscribir participante**, seleccionar `Sofía Huarcaya (estudiante)` y hacer clic en **Inscribir participante**.
- **Resultado esperado:** Se muestra el mensaje de inscripción exitosa, `Sofía Huarcaya` aparece en la sección **Inscritos** y los cupos disponibles disminuyen de `80 / 80` a `79 / 80`.
- **Resultado obtenido:** CUMPLE. Ejecutado el 2026-12-13. Tras registrar el participante se mostró «Participante registrado correctamente» y apareció en la tabla. En el detalle del evento #1, al inscribir a `Sofía Huarcaya` se mostró «Participante inscrito correctamente en el evento», la participante apareció en **Inscritos** y los cupos cambiaron de `80 / 80` a `79 / 80`.

---

## PF-03: Intentar una inscripción duplicada y comprobar el mensaje

- **Precondiciones:** `Sofía Huarcaya` ya está inscrita en el evento #1 (resultado de PF-02).
- **Datos de entrada:** Participante `Sofía Huarcaya` en evento #1.
- **Pasos:**
  1. Permanecer en el detalle del evento #1 (`/eventos/1`).
  2. Seleccionar nuevamente a `Sofía Huarcaya` en el selector **Participante**.
  3. Hacer clic en **Inscribir participante**.
- **Resultado esperado:** Se bloquea la operación y se muestra la alerta con el mensaje exacto: `"Este participante ya está inscrito en el evento"`. El contador de inscritos no cambia.
- **Resultado obtenido:** CUMPLE. Ejecutado el 2026-12-13. Al reintentar la inscripción de `Sofía Huarcaya` en el evento #1 se bloqueó la operación y se mostró la alerta con el mensaje exacto «Este participante ya está inscrito en el evento».

---

## PF-04: Intentar una inscripción con cupo lleno y comprobar el mensaje

- **Precondiciones:** Existe el evento #4 (`Taller Intensivo de Arquitectura Cloud`) con `cupo: 2` e `inscritosCount: 2`.
- **Datos de entrada:** Participante `Carlos Huamán Quispe` (no inscrito en el evento #4).
- **Pasos:**
  1. Navegar a `/eventos/4`.
  2. Verificar que el detalle muestra `Cupos disponibles: 0 / 2 (2 inscritos)` y el indicador `Cupo lleno`.
  3. Seleccionar `Carlos Huamán Quispe` en el selector de participantes.
  4. Hacer clic en **Inscribir participante**.
- **Resultado esperado:** Se rechaza la inscripción y se muestra la alerta con el mensaje exacto: `"El evento no tiene cupos disponibles"`.
- **Resultado obtenido:** CUMPLE. Ejecutado el 2026-12-13. El detalle mostró `Cupos disponibles: 0 / 2 (2 inscritos)` y el indicador «Cupo lleno». Al intentar inscribir a `Carlos Huamán Quispe` se rechazó la operación con el mensaje exacto «El evento no tiene cupos disponibles».
