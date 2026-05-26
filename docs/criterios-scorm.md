# Criterios de aceptación SCORM

Brief que rige el empaquetado SCORM de este curso (y futuros cursos de ESCALA).

---

## Especificaciones técnicas

- **Formato:** ZIP descargable con `imsmanifest.xml` en la **raíz del ZIP** (no dentro de subcarpetas).
- **Estándar:** SCORM 1.2, `masteryscore = 70`.
- **Entregables:**
  - 1 ZIP completo con todos los módulos.
  - 1 ZIP individual por módulo.
- **Archivos por módulo:**
  - `imsmanifest.xml`
  - `content/modules/mXX.html`
  - `content/assets/style.css`
  - `scorm.js`
  - `module.js`
  - `logo-symbol.jpg`
  - `logo-wordmark.jpg`

---

## Estructura de cada módulo (5 pantallas)

1. **Intro hero** — número, título, descripción, objetivos del módulo.
2. **Contenido** — tarjetas con accent colors, alert boxes.
3. **Caso práctico** — escenario narrativo, pregunta interactiva con 4 opciones, feedback inmediato.
4. **Examen** — 5 preguntas mixtas (opción múltiple + verdadero/falso).
5. **Resultados** — score circle, revisión de respuestas, reporte SCORM.

---

## Terminología ESCALA

| Genérico | ESCALA |
|---|---|
| Empleados / colaboradores | **Escalos** |
| Departamento de TI | **SISTEMAS** |

---

## Botón "Finalizar curso"

Al terminar el examen, mostrar botón **"Finalizar Curso ✓"** que ejecute:

```javascript
API.LMSSetValue("cmi.core.lesson_status", "completed");
API.LMSCommit("");
API.LMSFinish("");
window.top.close();    // intento 1
window.parent.close(); // intento 2
window.close();        // intento 3
```

Si el navegador bloquea el cierre, mostrar el siguiente mensaje:

> "El curso ha sido completado. Puedes cerrar esta ventana manualmente."

---

## SCORM API (`scorm.js`)

- **Búsqueda de la API:** recorrer `window.parent` hasta 10 niveles, después intentar con `window.opener`.
- **Separación de responsabilidades:**
  - `finish()` → reporta score/status + `LMSCommit`.
  - `close()` → llama `LMSFinish`.
- **Interfaz expuesta:**

```javascript
{
  setValue,
  getValue,
  finish,
  close,
  initialized
}
```

---

## Examen

- **5 preguntas por cada unidad** (mezcla de opción múltiple + verdadero/falso).
- **Calificación mínima aprobatoria:** 70%.
- **Revisión de respuestas** al finalizar.
- **Botón "↩ Repetir Módulo"** disponible si reprueba.

---

## Notas para este curso específico (Compensación Variable 2026)

El curso actual está estructurado como **un curso continuo de 11 lecciones + examen final** (no como micro-módulos independientes). Al empaquetar a SCORM hay dos rutas posibles:

**Opción A — Curso monolítico (1 SCO).**
Todo el curso es un solo SCO. El `imsmanifest.xml` declara un único `<item>` y el examen final reporta al LMS. La calificación mínima del 80% que tenemos actualmente se ajusta a `masteryscore = 70` si se quiere alinear con el brief, o se mantiene en 80 si Administración decide.

**Opción B — Curso multi-SCO (split por módulos).**
Cada lección (00 a 10) se convierte en un SCO independiente, y el examen final es otro SCO. Esto permite tracking granular por módulo en el LMS, pero requiere reestructurar el examen final actual (que toma de un banco único) en 11 sub-exámenes de 5 preguntas cada uno.

**Decisión pendiente:** confirmar con Administración / SISTEMAS cuál ruta se prefiere antes de empaquetar.

---

## Checklist de aceptación final

Cuando se entregue el paquete SCORM:

- [ ] `imsmanifest.xml` está en la raíz del ZIP.
- [ ] El paquete carga en SCORM Cloud sin errores de validación.
- [ ] El paquete carga en el LMS objetivo de ESCALA sin errores.
- [ ] El estado se reporta correctamente: `lesson_status = completed/passed/failed`.
- [ ] El score se reporta correctamente: `cmi.core.score.raw`, `score.max`, `score.min`.
- [ ] La sesión se cierra limpiamente con `LMSFinish`.
- [ ] El botón "Finalizar curso" funciona o muestra el mensaje fallback.
- [ ] El curso es responsive en desktop, tablet y mobile.
- [ ] La terminología usa "Escalos" y "SISTEMAS" donde corresponda.
- [ ] El branding cumple con el ESCALA Design System (Nimbus Sans, naranja #DB4426, sin gradientes, sin emojis).
