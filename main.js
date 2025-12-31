const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const startBtn = document.getElementById("startBtn");

const questionEl = document.getElementById("question");
const answerBtns = document.querySelectorAll(".answer");
const nextBtn = document.getElementById("nextBtn");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const resultEl = document.getElementById("result");

const questions = [
    {
        question: "JavaScript qaysi til?",
        answers: [
            { text: "Markup language", correct: false },
            { text: "Programming language", correct: true },
            { text: "Database", correct: false },
            { text: "OS", correct: false },
        ],
    },
    {
        question: "HTML nimani anglatadi?",
        answers: [
            { text: "HyperText Markup Language", correct: true },
            { text: "HighText Machine Language", correct: false },
            { text: "HyperLoop Machine Language", correct: false },
            { text: "None", correct: false },
        ],
    },
    {
        question: "CSS nimaga xizmat qiladi?",
        answers: [
            { text: "Logic", correct: false },
            { text: "Design", correct: true },
            { text: "Backend", correct: false },
            { text: "Database", correct: false },
        ],
    },
];

let index = 0;
let score = 0;
let time = 15;
let timer;
let startTime;

startBtn.addEventListener("click", () => {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    startTime = Date.now();
    showQuestion();
});

function showQuestion() {
    resetState();
    resetTimer();

    const q = questions[index];
    questionEl.textContent = q.question;

    answerBtns.forEach((btn, i) => {
        btn.textContent = q.answers[i].text;
        btn.onclick = () => selectAnswer(btn, q.answers[i].correct);
    });
}

function resetTimer() {
    clearInterval(timer);
    time = 15;
    timerEl.textContent = time;

    progressBar.style.animation = "none";
    progressBar.offsetHeight;
    progressBar.style.animation = "shrink 15s linear forwards";

    timer = setInterval(() => {
        time--;
        timerEl.textContent = time;

        if (time === 0) {
            clearInterval(timer);
            answerBtns.forEach(b => b.disabled = true);
            nextBtn.style.display = "block";
        }
    }, 1000);
}

function selectAnswer(btn, correct) {
    clearInterval(timer);

    if (correct) {
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");
    }

    answerBtns.forEach(b => b.disabled = true);
    nextBtn.style.display = "block";
}

function resetState() {
    nextBtn.style.display = "none";
    answerBtns.forEach(b => {
        b.classList.remove("correct", "wrong");
        b.disabled = false;
    });
}

nextBtn.addEventListener("click", () => {
    index++;
    if (index < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    const totalTime = Math.floor((Date.now() - startTime) / 1000);
    const min = Math.floor(totalTime / 60);
    const sec = totalTime % 60;

    quizScreen.innerHTML = `
    <h2>Quiz tugadi 🎉</h2>
    <p>Natija: ${score} / ${questions.length}</p>
    <p>Vaqt: ${min}m ${sec}s</p>
  `;
}
