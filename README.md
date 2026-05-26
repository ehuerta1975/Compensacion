# Curso: Política de Compensación Variable 2026 — ESCALA

Curso e-learning sobre la Política de Compensación Variable vigente a partir del **1 de enero de 2026**, dirigido a Directores, Gerentes y Directores Staff de ESCALA.

Este repositorio contiene el **bosquejo navegable en HTML/CSS/JS**, listo para empaquetarse como **SCORM 1.2** o **SCORM 2004** una vez se definan los criterios de aceptación.

🔗 **Demo en vivo:** https://ehuerta1975.github.io/Compensacion/

---

## Estructura del repo

```
Compensacion/
├── README.md
├── .nojekyll                      # Para GitHub Pages (no procesar con Jekyll)
├── index.html                     # Shell del curso (navegación + contenedor)
├── styles/
│   └── main.css
├── js/
│   ├── navigation.js              # Avance/retroceso entre lecciones
│   ├── progress.js                # Tracking de progreso (luego conecta a SCORM API)
│   └── exam.js                    # Lógica del examen final
├── assets/                        # Imágenes, íconos, diagramas
├── lessons/
│   ├── 00-bienvenida.html
│   ├── 01-objetivo-y-alcance.html
│   ├── 02-definiciones-clave.html
│   ├── 03-responsabilidades.html
│   ├── 04-estructura-bono-grupo1.html   # Directores de proyecto
│   ├── 05-estructura-bono-grupo2.html   # Gerentes
│   ├── 06-estructura-bono-grupo3.html   # Directores Staff
│   ├── 07-distribucion-bolsa.html       # Tabla 1 y distribución
│   ├── 08-bono-escala-ebitda.html
│   ├── 09-casos-practicos.html
│   ├── 10-principios-rectores.html
│   ├── 11-condiciones-acceso.html
│   └── 99-examen-final.html
└── docs/
    ├── guion-del-curso.md         # Guion narrativo lección por lección
    ├── banco-de-preguntas.md      # Preguntas del examen final + distractores
    ├── mapa-de-objetivos.md       # Objetivos de aprendizaje por módulo
    └── criterios-scorm.md         # Checklist pendiente para empaquetado SCORM
```

---

## Plan de módulos

| # | Módulo | Duración aprox. | Tipo |
|---|---|---|---|
| 0 | Bienvenida e instrucciones | 2 min | Lectura |
| 1 | Objetivo y alcance de la política | 3 min | Lectura + 1 check |
| 2 | Definiciones clave | 5 min | Lectura |
| 3 | Responsabilidades por rol | 4 min | Lectura |
| 4 | Estructura y cálculo — Grupo 1 (Directores) | 10 min | Lectura + ejemplo numérico |
| 5 | Estructura y cálculo — Grupo 2 (Gerentes) | 8 min | Lectura + ejemplo numérico |
| 6 | Estructura y cálculo — Grupo 3 (Directores Staff) | 5 min | Lectura |
| 7 | Distribución de la bolsa (Tabla 1) | 6 min | Tabla interactiva |
| 8 | Bono ESCALA y meta EBITDA 2026 ($30.8 mdp) | 5 min | Lectura |
| 9 | Casos prácticos | 8 min | Quiz formativo (sin calificación) |
| 10 | Principios rectores y facultades de interpretación | 3 min | Lectura |
| 11 | Condiciones de acceso al bono | 4 min | Lectura |
| 99 | **Examen final** (20 preguntas, 80% aprobatorio) | 15 min | Evaluación calificada |

**Duración total estimada:** ~80 minutos.

---

## Examen final

- 20 preguntas de opción múltiple y verdadero/falso.
- Banco de preguntas en `docs/banco-de-preguntas.md` (se sortean en cada intento).
- Calificación mínima aprobatoria: **80%** (16/20). *Ajustable según criterios SCORM definitivos.*
- Máximo de intentos: **3** (configurable).
- Al aprobar se marca `cmi.core.lesson_status = "passed"` (SCORM 1.2) o `cmi.completion_status = "completed"` + `cmi.success_status = "passed"` (SCORM 2004).

---

## Cómo verlo localmente

Solo abre `index.html` en cualquier navegador. No requiere servidor.

## Cómo publicarlo en GitHub Pages

1. Sube todo el contenido a la raíz del repo (no dentro de una subcarpeta).
2. En **Settings → Pages**, selecciona la rama `main` y la carpeta `/ (root)`.
3. El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll.

---

## Próximos pasos

1. ✅ Bosquejo navegable (esta versión).
2. ⏳ Recibir criterios de aceptación del SCORM (versión, LMS objetivo, política de intentos, tiempo, etc.).
3. ⏳ Empaquetar con `imsmanifest.xml` y la librería de comunicación con el LMS.
4. ⏳ Pruebas en el LMS objetivo (SCORM Cloud para QA).

---

*Documento base: Política de Compensación Variable 2026 v3 — Departamento de Administración ESCALA.*
