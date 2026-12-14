// ===== Settings =====
const SECONDS_PER_QUESTION = 60; // time allowed per question
const LETTERS = ["A", "B", "C", "D"];

// ===== App state (what the app needs to remember) =====
let activeProgramme = PROGRAMMES[0]; // which programme tab is selected
let activeSubject = null;            // the subject being practised
let current = 0;                     // index of the question being shown
let answers = [];                    // option picked for each question (null = not answered)
let timeLeft = 0;
let timerId = null;

// ===== Grab the parts of the page we need to change =====
const $ = id => document.getElementById(id);

const tabsEl = $("programme-tabs");
const gridEl = $("subject-grid");

const quizProgramme = $("quiz-programme");
const quizSubject = $("quiz-subject");
const timerEl = $("timer");
const progressBar = $("progress-bar");
const questionNumber = $("question-number");
const questionText = $("question-text");
const optionsEl = $("options");
const nextBtn = $("next-btn");

const resultSubject = $("result-subject");
const scoreRing = $("score-ring");
const scorePercent = $("score-percent");
const scoreRaw = $("score-raw");
const gradeEl = $("grade");
const resultMessage = $("result-message");
const reviewTitle = $("review-title");
const reviewEl = $("review");

// Show one screen and hide the others
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.toggle("hidden", screen.id !== id);
  });
  window.scrollTo(0, 0);
}

// Helper: create an element with a class and text in one line
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// ============================================================
// HOME SCREEN
// ============================================================
function renderTabs() {
  tabsEl.innerHTML = "";
  PROGRAMMES.forEach(programme => {
    const tab = el("button", "tab", programme.name);
    if (programme === activeProgramme) tab.classList.add("active");
    tab.addEventListener("click", () => {
      activeProgramme = programme;
      renderHome();
    });
    tabsEl.appendChild(tab);
  });
}

function renderSubjects() {
  gridEl.innerHTML = "";
  activeProgramme.subjects.forEach(subject => {
    const count = subject.questions.length;
    const minutes = Math.ceil((count * SECONDS_PER_QUESTION) / 60);

    const card = el("button", "subject-card");
    card.append(
      el("span", "subject-icon", subject.icon),
      el("strong", "subject-name", subject.name),
      el("span", "subject-meta", count ? `${count} questions · ${minutes} min` : "Coming soon")
    );

    if (count === 0) {
      card.disabled = true;
    } else {
      card.addEventListener("click", () => startQuiz(subject));
    }
    gridEl.appendChild(card);
  });
}

function renderHome() {
  renderTabs();
  renderSubjects();
}

// ============================================================
// QUIZ
// ============================================================
function startQuiz(subject) {
  activeSubject = subject;
  current = 0;
  answers = new Array(subject.questions.length).fill(null);
  timeLeft = subject.questions.length * SECONDS_PER_QUESTION;

  quizProgramme.textContent = activeProgramme.name;
  quizSubject.textContent = subject.name;

  showScreen("quiz-screen");
  renderQuestion();
  updateTimer();

  clearInterval(timerId);
  timerId = setInterval(tick, 1000); // run tick() every second
}

function tick() {
  timeLeft--;
  updateTimer();
  if (timeLeft <= 0) finishQuiz(); // time is up
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = String(timeLeft % 60).padStart(2, "0");
  timerEl.textContent = `⏱ ${minutes}:${seconds}`;
  timerEl.classList.toggle("warning", timeLeft <= 60); // turns red in the last minute
}

function renderQuestion() {
  const questions = activeSubject.questions;
  const q = questions[current];

  questionNumber.textContent = `Question ${current + 1} of ${questions.length}`;
  progressBar.style.width = `${((current + 1) / questions.length) * 100}%`;
  questionText.textContent = q.question;

  // One button per option, with a letter badge
  optionsEl.innerHTML = "";
  q.options.forEach((option, i) => {
    const btn = el("button", "option");
    if (answers[current] === i) btn.classList.add("selected");
    btn.append(el("span", "letter", LETTERS[i]), el("span", "option-text", option));
    btn.addEventListener("click", () => selectOption(i));
    optionsEl.appendChild(btn);
  });

  nextBtn.disabled = answers[current] === null; // must pick an answer first
  nextBtn.textContent = current === questions.length - 1 ? "Finish" : "Next";
}

function selectOption(i) {
  answers[current] = i;
  renderQuestion(); // redraw so the chosen option is highlighted
}

function nextQuestion() {
  if (current < activeSubject.questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

// ============================================================
// RESULTS
// ============================================================

// Approximate WASSCE grade bands
function wassceGrade(percent) {
  if (percent >= 75) return "A1";
  if (percent >= 70) return "B2";
  if (percent >= 65) return "B3";
  if (percent >= 60) return "C4";
  if (percent >= 55) return "C5";
  if (percent >= 50) return "C6";
  if (percent >= 45) return "D7";
  if (percent >= 40) return "E8";
  return "F9";
}

function gradeMessage(grade) {
  if (["A1", "B2", "B3"].includes(grade)) return "Excellent work! Keep this standard up.";
  if (["C4", "C5", "C6"].includes(grade)) return "Good, that's a credit pass. Review the corrections to push higher.";
  if (["D7", "E8"].includes(grade)) return "You're close. Go through the corrections below and try again.";
  return "Don't give up. Study the corrections below, then have another go.";
}

function finishQuiz() {
  clearInterval(timerId);

  const questions = activeSubject.questions;
  let score = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) score++;
  });

  const percent = Math.round((score / questions.length) * 100);
  const grade = wassceGrade(percent);

  resultSubject.textContent = `${activeProgramme.name} · ${activeSubject.name}`;
  scoreRing.style.setProperty("--p", percent);
  scorePercent.textContent = `${percent}%`;
  scoreRaw.textContent = `${score} of ${questions.length} correct`;
  gradeEl.textContent = grade;
  gradeEl.className = "grade " + (percent >= 65 ? "good" : percent >= 50 ? "ok" : "low");
  resultMessage.textContent = gradeMessage(grade);

  // List every question the student got wrong or skipped
  reviewEl.innerHTML = "";
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) return; // skip correct ones

    const item = el("div", "review-item");
    const yourAnswer = answers[i] === null
      ? "Not answered"
      : `${LETTERS[answers[i]]}. ${q.options[answers[i]]}`;

    item.append(
      el("p", "review-question", `${i + 1}. ${q.question}`),
      el("p", "wrong", `✗ Your answer: ${yourAnswer}`),
      el("p", "right", `✓ Correct: ${LETTERS[q.answer]}. ${q.options[q.answer]}`),
      el("p", "explanation", q.explanation)
    );
    reviewEl.appendChild(item);
  });

  const perfect = score === questions.length;
  reviewTitle.classList.toggle("hidden", perfect);
  if (perfect) reviewEl.appendChild(el("p", "perfect", "Perfect score! 🎉"));

  showScreen("result-screen");
}

// ============================================================
// Connect buttons to functions
// ============================================================
nextBtn.addEventListener("click", nextQuestion);

$("quit-btn").addEventListener("click", () => {
  clearInterval(timerId);
  showScreen("home-screen");
});

$("retry-btn").addEventListener("click", () => startQuiz(activeSubject));

$("home-btn").addEventListener("click", () => {
  renderHome();
  showScreen("home-screen");
});

// Draw the home screen when the page loads
renderHome();
