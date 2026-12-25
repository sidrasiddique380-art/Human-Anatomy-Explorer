/* ==========================================================================
   quiz.js — drives the 10-question interactive multiple choice quiz
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const shell = document.getElementById("quiz-shell");
  if (!shell) return;

  const progressBar = document.getElementById("quiz-progress-bar");
  const metaCurrent = document.getElementById("quiz-current");
  const metaTotal = document.getElementById("quiz-total");
  const quizBody = document.getElementById("quiz-body");

  metaTotal.textContent = QUIZ_QUESTIONS.length;

  let current = 0;
  const userAnswers = new Array(QUIZ_QUESTIONS.length).fill(null);

  function questionTemplate() {
    return `
      <div class="quiz-question" id="quiz-question"></div>
      <div class="quiz-nav">
        <button class="btn btn-outline" id="quiz-prev">Previous</button>
        <button class="btn btn-primary" id="quiz-next">Next Question</button>
      </div>
    `;
  }

  function renderQuestion() {
    const item = QUIZ_QUESTIONS[current];
    metaCurrent.textContent = current + 1;
    progressBar.style.width = `${(current / QUIZ_QUESTIONS.length) * 100}%`;

    const questionBox = document.getElementById("quiz-question");
    questionBox.innerHTML = `
      <h3>${current + 1}. ${item.q}</h3>
      <div class="quiz-options" role="listbox">
        ${item.options.map((opt, i) => `
          <button class="quiz-option" data-index="${i}" role="option">${opt}</button>
        `).join("")}
      </div>
    `;

    const optionEls = questionBox.querySelectorAll(".quiz-option");
    const selected = userAnswers[current];
    if (selected !== null) lockOptions(optionEls, item, selected);

    optionEls.forEach(btn => {
      btn.addEventListener("click", () => {
        if (userAnswers[current] !== null) return; // already answered
        const chosen = Number(btn.dataset.index);
        userAnswers[current] = chosen;
        lockOptions(optionEls, item, chosen);
      });
    });

    const prevBtn = document.getElementById("quiz-prev");
    const nextBtn = document.getElementById("quiz-next");
    prevBtn.disabled = current === 0;
    nextBtn.textContent = current === QUIZ_QUESTIONS.length - 1 ? "See Results" : "Next Question";

    prevBtn.onclick = () => {
      if (current > 0) { current--; renderQuestion(); }
    };
    nextBtn.onclick = () => {
      if (userAnswers[current] === null) {
        questionBox.querySelector(".quiz-options").animate(
          [{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(0)" }],
          { duration: 300 }
        );
        return;
      }
      if (current < QUIZ_QUESTIONS.length - 1) { current++; renderQuestion(); }
      else showResults();
    };
  }

  function lockOptions(optionEls, item, chosen) {
    optionEls.forEach((btn, i) => {
      btn.classList.toggle("selected", i === chosen);
      if (i === item.answer) btn.classList.add("correct");
      else if (i === chosen) btn.classList.add("wrong");
    });
  }

  function showResults() {
    const correctCount = userAnswers.reduce((sum, ans, i) => sum + (ans === QUIZ_QUESTIONS[i].answer ? 1 : 0), 0);
    const wrongCount = QUIZ_QUESTIONS.length - correctCount;
    const pct = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);

    progressBar.style.width = "100%";

    let message = "Nice effort! A quick review of the organs gallery will help.";
    if (pct >= 90) message = "Outstanding! You know your anatomy inside and out. 🎉";
    else if (pct >= 70) message = "Great job! You have a strong grasp of human anatomy. 👏";
    else if (pct >= 50) message = "Good start! Review a few organs and try again. 💪";

    quizBody.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-score-ring" style="--pct:${pct};">
          <span><strong>${pct}%</strong><small>Score</small></span>
        </div>
        <h2>Quiz Complete!</h2>
        <p>${message}</p>
        <div class="quiz-breakdown">
          <div class="correct-count"><strong>${correctCount}</strong><span>Correct</span></div>
          <div class="wrong-count"><strong>${wrongCount}</strong><span>Wrong</span></div>
        </div>
        <div class="hero-actions" style="justify-content:center;">
          <button class="btn btn-primary" id="retry-quiz">Retake Quiz</button>
          <a class="btn btn-outline" href="organs.html">Review Organs</a>
        </div>
      </div>
    `;

    document.getElementById("retry-quiz").addEventListener("click", () => {
      current = 0;
      userAnswers.fill(null);
      quizBody.innerHTML = questionTemplate();
      renderQuestion();
    });
  }

  quizBody.innerHTML = questionTemplate();
  renderQuestion();
});
