// ===== Settings =====
const TIME_LIMIT = 10 * 60; // quiz length in seconds (10 minutes)
const LETTERS = ["A", "B", "C", "D"];

// ===== Quiz state (what the app needs to remember) =====
let current = 0;   // index of the question being shown
let answers = [];  // the option the student picked for each question (null = not answered)
let timeLeft = TIME_LIMIT;
let timerId = null;

// ===== Grab the parts of the page we need to change =====
const quizInfo = document.getElementById("quiz-info");
const startBtn = document.getElementById("start-btn");
const questionNumber = document.getElementById("question-number");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreText = document.getElementById("score-text");
const reviewEl = document.getElementById("review");
const restartBtn = document.getElementById("restart-btn");

quizInfo.textContent = `${questions.length} questions · ${TIME_LIMIT / 60} minutes`;

// Show one screen and hide the others
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.toggle("hidden", screen.id !== id);
  });
}

// ===== Starting the quiz =====
function startQuiz() {
  current = 0;
  answers = new Array(questions.length).fill(null);
  timeLeft = TIME_LIMIT;

  showScreen("quiz-screen");
  renderQuestion();
  updateTimer();

  clearInterval(timerId);
  timerId = setInterval(tick, 1000); // run tick() every second
}

// ===== Timer =====
function tick() {
  timeLeft--;
  updateTimer();
  if (timeLeft <= 0) finishQuiz(); // time is up
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = String(timeLeft % 60).padStart(2, "0");
  timerEl.textContent = `⏱ ${minutes}:${seconds}`;
  timerEl.classList.toggle("warning", timeLeft <= 60); // turn red in the last minute
}

// ===== Showing a question =====
function renderQuestion() {
  const q = questions[current];

  questionNumber.textContent = `Question ${current + 1} of ${questions.length}`;
  progressBar.style.width = `${(current / questions.length) * 100}%`;
  questionText.textContent = q.question;

  // Build one button per option
  optionsEl.innerHTML = "";
  q.options.forEach((option, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = `${LETTERS[i]}. ${option}`;
    if (answers[current] === i) btn.classList.add("selected");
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
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

// ===== Results =====
function finishQuiz() {
  clearInterval(timerId);

  let score = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) score++;
  });

  const percent = Math.round((score / questions.length) * 100);
  scoreText.textContent = `${score} / ${questions.length} (${percent}%)`;

  // List every question the student got wrong or skipped
  reviewEl.innerHTML = "";
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) return; // skip correct ones

    const item = document.createElement("div");
    item.className = "review-item";

    const title = document.createElement("p");
    title.className = "review-question";
    title.textContent = `${i + 1}. ${q.question}`;

    const yours = document.createElement("p");
    yours.className = "wrong";
    yours.textContent = answers[i] === null
      ? "Your answer: not answered"
      : `Your answer: ${LETTERS[answers[i]]}. ${q.options[answers[i]]}`;

    const correct = document.createElement("p");
    correct.className = "right";
    correct.textContent = `Correct answer: ${LETTERS[q.answer]}. ${q.options[q.answer]}`;

    const why = document.createElement("p");
    why.className = "muted";
    why.textContent = q.explanation;

    item.append(title, yours, correct, why);
    reviewEl.appendChild(item);
  });

  if (score === questions.length) {
    reviewEl.innerHTML = "<p class='right'>Perfect score! 🎉</p>";
  }

  showScreen("result-screen");
}

// ===== Connect buttons to functions =====
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);
