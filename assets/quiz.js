// Shared quiz widget for Vue 3 Fundamentals lessons.
// Markup contract: a container with class="quiz", holding
// .options > label > input[type=radio][data-correct] + span,
// a button[data-check], and a div.feedback.
(function () {
  function initQuiz(quiz) {
    const button = quiz.querySelector("button[data-check]");
    const feedback = quiz.querySelector(".feedback");
    const inputs = Array.from(quiz.querySelectorAll('input[type="radio"]'));

    button.addEventListener("click", function () {
      const selected = inputs.find((i) => i.checked);
      inputs.forEach((i) => i.closest("label").classList.remove("correct", "wrong"));

      if (!selected) {
        feedback.textContent = "Elegí una opción antes de comprobar.";
        feedback.className = "feedback wrong";
        return;
      }

      const isCorrect = selected.dataset.correct === "true";
      selected.closest("label").classList.add(isCorrect ? "correct" : "wrong");

      if (!isCorrect) {
        const correctLabel = inputs.find((i) => i.dataset.correct === "true").closest("label");
        correctLabel.classList.add("correct");
      }

      feedback.textContent = isCorrect
        ? (quiz.dataset.right || "Correcto.")
        : (quiz.dataset.wrong || "No es esa. Fijate la opción marcada en verde.");
      feedback.className = "feedback " + (isCorrect ? "right" : "wrong");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quiz").forEach(initQuiz);
  });
})();
