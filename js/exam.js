/* exam.js — Lógica del examen final */

const EXAM_CONFIG = {
  questionsToShow: 20,
  passingScore: 80, // %
  maxAttempts: 3
};

// Banco de preguntas (sincronizado con docs/banco-de-preguntas.md)
const QUESTION_BANK = [
  { id: 'P01', q: '¿A partir de qué fecha entra en vigor la Política de Compensación Variable 2026?',
    opts: ['1 de diciembre de 2025', '1 de enero de 2026', '1 de julio de 2026', '1 de enero de 2027'], a: 1 },
  { id: 'P02', q: '¿A quiénes aplica la política?',
    opts: ['Solo Directores', 'Solo Gerentes y Directores Staff', 'Directores, Gerentes y Directores Staff de ESCALA', 'A todo el personal sin excepción'], a: 2 },
  { id: 'P03', q: 'El Bono ESCALA es un componente ligado al desempeño individual del empleado.',
    opts: ['Verdadero', 'Falso'], a: 1 },
  { id: 'P04', q: '¿Qué indicador financiero es la base para la generación de bonos institucionales?',
    opts: ['Ingresos brutos', 'Utilidad neta', 'EBITDA', 'Margen operativo'], a: 2 },
  { id: 'P05', q: '¿Quién es responsable de validar los resultados financieros y cálculos del bono?',
    opts: ['Dirección General', 'Administración', 'Recursos Humanos', 'Consejo de Administración'], a: 1 },
  { id: 'P06', q: '¿Quién es responsable de administrar, comunicar y documentar la política?',
    opts: ['Administración', 'Dirección General', 'Recursos Humanos', 'El director de cada área'], a: 2 },
  { id: 'P07', q: 'En el Grupo 1 (Directores), ¿cuántos rubros componen el Bono Individual?',
    opts: ['2', '3', '4', '5'], a: 1 },
  { id: 'P08', q: 'Para un Director, ¿cuál es el mínimo requerido en Utilidad de proyecto?',
    opts: ['80%', '85%', '90%', '95%'], a: 1 },
  { id: 'P09', q: 'El rubro de Desviación de Margen se calcula proporcionalmente, igual que Utilidad.',
    opts: ['Verdadero', 'Falso'], a: 1 },
  { id: 'P10', q: 'Si uno de los gerentes del director no alcanza el 80% anual:',
    opts: ['Solo se descuenta a ese gerente', 'Se considera como no aprobatorio todo el objetivo del director', 'Se promedia normalmente', 'El director puede sustituirlo'], a: 1 },
  { id: 'P11', q: 'Si un gerente no registra evaluación en Integratec, ese periodo se considera igual a cero.',
    opts: ['Verdadero', 'Falso'], a: 0 },
  { id: 'P12', q: '¿Cuál es la meta anual de EBITDA para 2026?',
    opts: ['$25.0 mdp', '$28.5 mdp', '$30.8 mdp', '$35.0 mdp'], a: 2 },
  { id: 'P13', q: 'Para acceder al Bono ESCALA, el colaborador debe:',
    opts: ['Solo cumplir la meta EBITDA', 'Cumplir el mínimo en cada rubro del Bono Individual', 'Tener antigüedad mínima de 2 años', 'Ser aprobado por RH'], a: 1 },
  { id: 'P14', q: 'En el Grupo 2 (Gerentes), ¿cuáles son los 3 KPIs?',
    opts: ['Productividad, Ventas, Asistencia', 'Utilidad, Margen, Evaluación', 'Satisfacción del Cliente, Cobranza, Auditorías Internas', 'Cobranza, Ventas, Clima'], a: 2 },
  { id: 'P15', q: 'Para un Gerente, ¿cuál es el mínimo requerido en Cobranza?',
    opts: ['80%', '85%', '90%', '95%'], a: 3 },
  { id: 'P16', q: '¿Cuál es el tope máximo de la Bolsa Individual para Gerentes?',
    opts: ['1 mes de sueldo', '2 meses de sueldo', '3 meses de sueldo', '4 meses de sueldo'], a: 1 },
  { id: 'P17', q: '¿Cuál es el tope máximo del bono anual para Directores Staff?',
    opts: ['2 meses de sueldo', '3 meses de sueldo', '4 meses de sueldo', '6 meses de sueldo'], a: 2 },
  { id: 'P18', q: 'Los objetivos de los Directores Staff incluyen Satisfacción de clientes internos, Clima organizacional y 2 o 3 objetivos estratégicos.',
    opts: ['Verdadero', 'Falso'], a: 0 },
  { id: 'P19', q: 'Si el director de Staff no realiza su evaluación semestral en Integratec:',
    opts: ['Se promedia con la del año anterior', 'Su calificación es igual a cero', 'Se reprograma automáticamente', 'Lo evalúa RH directamente'], a: 1 },
  { id: 'P20', q: 'Un director alcanza 90% en Utilidad. ¿Qué porcentaje del rubro obtiene? (90% × 33%)',
    opts: ['27%', '29.7% (aprox. 30%)', '33%', '90%'], a: 1 },
  { id: 'P21', q: 'Un gerente logra 100% Satisfacción, 94% Cobranza, 90% Auditorías. ¿Accede al Bono Individual?',
    opts: ['Sí, dos de tres están sobre 90%', 'No, Cobranza no llega al mínimo de 95%', 'Sí, promedio superior a 90%', 'Sí, con aprobación de RH'], a: 1 },
  { id: 'P22', q: 'Ante eventos extraordinarios, Dirección General y Consejo pueden revisar los criterios.',
    opts: ['Verdadero', 'Falso'], a: 0 },
  { id: 'P23', q: '¿Quién resuelve situaciones NO previstas en la política?',
    opts: ['RH', 'Administración', 'Dirección General y Consejo', 'El comité de bonos'], a: 2 },
  { id: 'P24', q: '¿Cuál grupo incluye a D1, D2 y D3?',
    opts: ['Grupo 1', 'Grupo 2', 'Grupo 3', 'Ninguno'], a: 0 },
  { id: 'P25', q: 'Un gerente cierra el año con: Satisfacción 92%, Cobranza 93%, Auditorías 88%. ¿Cuál es el resultado de su evaluación anual?',
    opts: [
      'Aprobatorio, porque dos KPIs superan el 90%',
      'Aprobatorio, con calificación de 91% (promedio simple)',
      'No aprobatorio: Cobranza entra como 0% y la calificación final es 60%',
      'No aprobatorio: toda la calificación se anula y queda en 0%'
    ], a: 2 },
  { id: 'P26', q: 'En el Grupo 3 (Directores Staff), ¿cómo se compone el bono anual de 4 meses de sueldo?',
    opts: [
      '100% Bono individual basado en KPIs personales',
      '50% Bono individual (KPIs) + 50% Bono ESCALA (EBITDA)',
      '75% Bono ESCALA (EBITDA) + 25% Bono individual',
      '4 meses fijos sin componentes diferenciados'
    ], a: 1 },
  { id: 'P27', q: 'Para que un Director reciba el pago del bono 2026, ¿qué condición debe cumplir?',
    opts: [
      'Tener al menos 6 meses de antigüedad en el año de medición',
      'Estar vigente en la empresa en marzo 2027 (fecha de pago)',
      'Haber sido contratado antes del 1 de enero de 2026',
      'Contar con la aprobación expresa del Consejo de Administración'
    ], a: 1 },
  { id: 'P28', q: '¿Cuál es la antigüedad mínima que un Gerente o Director Staff debe acreditar para acceder al bono?',
    opts: [
      '3 meses en la empresa',
      '6 meses en la empresa con KPIs medidos en Integratec',
      '12 meses completos en la empresa',
      'No hay requisito de antigüedad mínima'
    ], a: 1 },
  { id: 'P29', q: 'Un Gerente cumplió 11 meses en la empresa, fue evaluado correctamente y renunció en febrero 2027. ¿Recibe el bono 2026?',
    opts: [
      'Sí, porque cumplió más de 6 meses con KPIs medidos',
      'Sí, proporcional a los meses trabajados',
      'No, porque no está vigente en la fecha de pago de marzo 2027',
      'Sí, siempre que su calificación haya sido aprobatoria'
    ], a: 2 }
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderExam(containerId) {
  const container = document.getElementById(containerId);
  const selected = shuffle(QUESTION_BANK).slice(0, EXAM_CONFIG.questionsToShow);
  // Cache para reuso al revisar respuestas incorrectas
  const selected_questions_cache = selected;

  container.innerHTML = selected.map((q, idx) => `
    <div class="exam-question" data-qid="${q.id}" data-correct="${q.a}">
      <span class="question-number">Pregunta ${String(idx + 1).padStart(2, '0')} de ${selected.length}</span>
      <p>${q.q}</p>
      <div class="options">
        ${q.opts.map((opt, i) => `
          <label>
            <input type="radio" name="q-${idx}" value="${i}">
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `).join('') + `
    <button id="btn-submit-exam" class="btn-nav primary" style="margin-top: 32px;">Enviar respuestas</button>
    <div id="exam-result"></div>
  `;

  document.getElementById('btn-submit-exam').addEventListener('click', () => {
    let correct = 0;
    const incorrect = [];
    const unanswered = [];
    const questions = container.querySelectorAll('.exam-question');

    questions.forEach((qEl, idx) => {
      const selected = qEl.querySelector(`input[name="q-${idx}"]:checked`);
      const correctAnswer = parseInt(qEl.dataset.correct);
      const qData = selected_questions_cache[idx];

      if (!selected) {
        unanswered.push({ number: idx + 1, q: qData.q });
      } else if (parseInt(selected.value) === correctAnswer) {
        correct++;
      } else {
        incorrect.push({
          number: idx + 1,
          q: qData.q,
          yourAnswer: qData.opts[parseInt(selected.value)],
          correctAnswer: qData.opts[correctAnswer]
        });
      }
    });

    const pct = Math.round((correct / questions.length) * 100);
    const passed = pct >= EXAM_CONFIG.passingScore;

    // Construir bloque de revisión de incorrectas
    let reviewBlock = '';
    if (incorrect.length > 0) {
      reviewBlock = `
        <h2 style="margin-top: 40px;">Preguntas a revisar</h2>
        <p style="margin-bottom: 16px;">Estas son las preguntas que respondiste incorrectamente. Revísalas con atención antes de tu siguiente intento.</p>
        ${incorrect.map(item => `
          <div class="exam-question" style="border-left: 3px solid var(--status-negative);">
            <span class="question-number" style="color: var(--status-negative);">Pregunta ${String(item.number).padStart(2, '0')} · Incorrecta</span>
            <p>${item.q}</p>
            <div style="display: grid; grid-template-columns: max-content 1fr; gap: 8px 16px; margin-top: 12px; font-size: 14px;">
              <span style="text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em; color: var(--fg-3); font-weight: 500;">Tu respuesta</span>
              <span style="color: var(--status-negative);">${item.yourAnswer}</span>
              <span style="text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em; color: var(--fg-3); font-weight: 500;">Respuesta correcta</span>
              <span style="color: var(--status-positive); font-weight: 500;">${item.correctAnswer}</span>
            </div>
          </div>
        `).join('')}
      `;
    }

    if (unanswered.length > 0) {
      reviewBlock += `
        <h2 style="margin-top: 32px;">Preguntas sin responder</h2>
        <p>Quedaron ${unanswered.length} preguntas sin contestar. Estas cuentan como incorrectas.</p>
        <ul>
          ${unanswered.map(u => `<li>Pregunta ${String(u.number).padStart(2, '0')}: ${u.q}</li>`).join('')}
        </ul>
      `;
    }

    // Fecha de finalización en formato ESCALA (es-MX)
    const today = new Date();
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    const finishDate = `${String(today.getDate()).padStart(2, '0')} ${months[today.getMonth()]} ${today.getFullYear()}`;

    // Si aprobó, mostrar pantalla de cierre formal y opcionalmente la revisión
    // de las que falló (a pesar de aprobar). Si no aprobó, mostrar la revisión completa
    // y el botón para volver al inicio.

    let resultHTML = '';

    if (passed) {
      resultHTML = `
        <div class="completion-card">
          <div class="completion-card__eyebrow">Curso aprobado</div>
          <h2 class="completion-card__title">Acreditación completada</h2>
          <p class="completion-card__lead">Has completado el curso obligatorio <em>Política de Compensación Variable 2026</em>. Tu acreditación queda registrada para el ciclo en curso.</p>

          <div class="completion-card__metrics">
            <div class="completion-card__metric">
              <div class="completion-card__metric-value">${correct} / ${questions.length}</div>
              <div class="completion-card__metric-label">Aciertos</div>
            </div>
            <div class="completion-card__metric">
              <div class="completion-card__metric-value">${pct}%</div>
              <div class="completion-card__metric-label">Calificación</div>
            </div>
            <div class="completion-card__metric">
              <div class="completion-card__metric-value">${finishDate}</div>
              <div class="completion-card__metric-label">Fecha</div>
            </div>
          </div>

          <div class="completion-card__actions">
            <button id="btn-finish-course" class="btn-nav primary">Finalizar curso</button>
          </div>

          <p class="completion-card__footnote">Mínimo requerido: ${EXAM_CONFIG.passingScore}%. Tu certificado quedará registrado en el LMS.</p>
        </div>
        ${incorrect.length > 0 ? `
          <details style="margin-top: 32px;">
            <summary>Revisar las ${incorrect.length} ${incorrect.length === 1 ? 'pregunta que respondiste mal' : 'preguntas que respondiste mal'}</summary>
            <div style="padding: 16px 0;">
              ${reviewBlock}
            </div>
          </details>
        ` : ''}
      `;
    } else {
      resultHTML = `
        <div class="callout warning">
          <strong>No aprobado</strong>
          <span class="metric" style="display: block; margin: 12px 0;">${correct} / ${questions.length}</span>
          <p style="margin-bottom: 8px;">Calificación obtenida: <strong>${pct}%</strong>. Mínimo requerido: ${EXAM_CONFIG.passingScore}%.</p>
          <p style="margin: 8px 0 16px;">Para volver a presentar el examen, primero debes repasar el contenido completo del curso.</p>
          <button id="btn-restart-course" class="btn-nav primary">Volver al inicio del curso</button>
        </div>
        ${reviewBlock}
      `;
    }

    document.getElementById('exam-result').innerHTML = resultHTML;

    // Botón Finalizar (sólo si aprobó)
    if (passed) {
      const finishBtn = document.getElementById('btn-finish-course');
      if (finishBtn) {
        finishBtn.addEventListener('click', () => {
          // Cuando esté empaquetado en SCORM, aquí se llama:
          //   API.LMSSetValue("cmi.core.lesson_status", "passed");
          //   API.LMSCommit("");
          //   API.LMSFinish("");
          // y luego se intenta cerrar la ventana.
          if (window.parent && window.parent.CourseProgress) {
            window.parent.CourseProgress.setCompleted(true);
          }
          // Intentos de cierre (en SCORM real funcionan según el LMS)
          try { window.top.close(); } catch (e) {}
          try { window.parent.close(); } catch (e) {}
          try { window.close(); } catch (e) {}
          // Fallback visual si el navegador bloquea el cierre
          finishBtn.disabled = true;
          finishBtn.textContent = 'Curso finalizado';
          const note = document.createElement('p');
          note.className = 'completion-card__footnote';
          note.style.marginTop = '12px';
          note.textContent = 'El curso ha sido completado. Puedes cerrar esta ventana manualmente.';
          finishBtn.parentNode.appendChild(note);
        });
      }
    }

    // Si no pasó, activar el botón para volver al inicio del curso
    if (!passed) {
      const restartBtn = document.getElementById('btn-restart-course');
      if (restartBtn) {
        restartBtn.addEventListener('click', () => {
          // Pedir al shell del curso que cargue la lección 00
          if (window.parent && window.parent.loadLessonByIndex) {
            window.parent.loadLessonByIndex(0);
          } else {
            // Fallback: navegar al index del curso
            window.parent.location.href = '../index.html';
          }
        });
      }
    }

    // Scroll al inicio de resultados
    document.getElementById('exam-result').scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Deshabilitar el botón de enviar para evitar doble envío
    document.getElementById('btn-submit-exam').disabled = true;

    // Reporte a la capa de progreso (futuro SCORM)
    if (window.parent.CourseProgress) {
      window.parent.CourseProgress.setScore(correct, questions.length);
      window.parent.CourseProgress.setCompleted(passed);
    }
  });
}
