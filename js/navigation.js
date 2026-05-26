/* navigation.js — Controla la navegación entre lecciones */

const lessons = Array.from(document.querySelectorAll('#lesson-list li'))
  .map(li => li.dataset.lesson);

let currentIndex = 0;
const frame = document.getElementById('lesson-frame');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const indicator = document.getElementById('lesson-indicator');
const lessonItems = document.querySelectorAll('#lesson-list li');

function loadLesson(index) {
  if (index < 0 || index >= lessons.length) return;
  currentIndex = index;
  frame.src = `lessons/${lessons[index]}`;

  // Actualizar sidebar
  lessonItems.forEach((li, i) => {
    li.classList.toggle('active', i === index);
    if (i < index) li.classList.add('completed');
  });

  // Actualizar indicador
  const num = String(index).padStart(2, '0');
  const total = String(lessons.length - 1).padStart(2, '0');
  indicator.textContent = `Lección ${num} / ${total}`;

  // Botones
  btnPrev.disabled = index === 0;
  if (index === lessons.length - 1) {
    btnNext.textContent = 'Examen en curso';
    btnNext.disabled = true;
  } else {
    btnNext.textContent = 'Siguiente';
    btnNext.disabled = false;
  }

  // Progreso
  window.CourseProgress.update(index, lessons.length);
}

btnPrev.addEventListener('click', () => loadLesson(currentIndex - 1));
btnNext.addEventListener('click', () => {
  if (currentIndex < lessons.length - 1) {
    loadLesson(currentIndex + 1);
  } else {
    // Última lección (examen). El examen tiene su propio botón Enviar.
    // Cuando se conecte SCORM, aquí se llama LMSCommit + LMSFinish.
  }
});

// Click directo en sidebar
lessonItems.forEach((li, i) => {
  li.addEventListener('click', () => loadLesson(i));
});

// Exponer al iframe del examen: permite que el examen, si no pasa,
// devuelva al estudiante al inicio del curso y resetee el progreso visible.
window.loadLessonByIndex = function (index) {
  // Limpiar marcas de "completado" para forzar repaso completo
  lessonItems.forEach(li => li.classList.remove('completed'));
  loadLesson(index);
  // Hacer scroll al tope por si el shell estaba desplazado
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Carga inicial
loadLesson(0);
