/* progress.js — Tracking de progreso. Diseñado como puente hacia SCORM API. */

window.CourseProgress = (function () {
  const fill = document.getElementById('progress-fill');
  const text = document.getElementById('progress-text');

  // TODO SCORM: cuando se empaquete, aquí se inicializa LMSInitialize("")
  // y se lee cmi.core.lesson_location para reanudar.

  function update(currentIndex, totalLessons) {
    const pct = Math.round((currentIndex / (totalLessons - 1)) * 100);
    fill.style.width = pct + '%';
    text.textContent = pct + '%';

    // TODO SCORM:
    // - LMSSetValue("cmi.core.lesson_location", String(currentIndex));
    // - LMSSetValue("cmi.suspend_data", JSON.stringify({ idx: currentIndex }));
    // - LMSCommit("");
  }

  function setScore(score, max) {
    // TODO SCORM:
    // - LMSSetValue("cmi.core.score.raw", String(score));
    // - LMSSetValue("cmi.core.score.max", String(max));
    // - LMSSetValue("cmi.core.score.min", "0");
    console.log(`[Progress] Score: ${score}/${max}`);
  }

  function setCompleted(passed) {
    // TODO SCORM 1.2:
    //   LMSSetValue("cmi.core.lesson_status", passed ? "passed" : "failed");
    // TODO SCORM 2004:
    //   LMSSetValue("cmi.completion_status", "completed");
    //   LMSSetValue("cmi.success_status", passed ? "passed" : "failed");
    console.log(`[Progress] Curso completado: ${passed ? 'APROBADO' : 'NO APROBADO'}`);
  }

  return { update, setScore, setCompleted };
})();
