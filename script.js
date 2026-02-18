
let timeLeft = 60;
let timer;


const quizData = [
    {
        question: "Which language runs in the browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: 3
    },
    {
        question: "HTML stands for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Markup Language",
            "High Text Markup Language",
            "None"
        ],
        answer: 1
    },
    {
        question: "Which is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["int", "var", "string", "float"],
        answer: 1
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Google", "Netscape", "Apple"],
        answer: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "//", "**", "##"],
        answer: 1
    },
    {
        question: "Which HTML tag is used to insert JavaScript?",
        options: ["<script>", "<js>", "<javascript>", "<code>"],
        answer: 0
    },
    {
        question: "Which method is used to display text in JavaScript?",
        options: ["print()", "console.log()", "echo()", "write()"],
        answer: 1
    },
    {
        question: "CSS stands for?",
        options: [
            "Creative Style Sheets",
            "Colorful Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets"
        ],
        answer: 2
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: ["class", "font", "style", "styles"],
        answer: 2
    }
];


let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const feedbackEl = document.getElementById("feedback");

loadQuestion();

function loadQuestion() {
    feedbackEl.textContent = "";
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;

    optionBtns.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.disabled = false;
    });
}

function checkAnswer(selectedIndex) {
    const correctAnswer = quizData[currentQuestion].answer;

    if (selectedIndex === correctAnswer) {
        feedbackEl.textContent = "✅ Correct!";
        score++;
    } else {
        feedbackEl.textContent = "❌ Wrong!";
    }

    optionBtns.forEach(btn => btn.disabled = true);
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector(".quiz-container").innerHTML = `
        <h2>Quiz Completed 🎉</h2>
        <p>Your Score: ${score} / ${quizData.length}</p>
        <button onclick="restartQuiz()">Restart Quiz</button>
    `;
}


function restartQuiz() {
    location.reload();
}


function startTimer() {
    timeLeft = 60;
    document.getElementById("timer").textContent = `Time left: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = `Time left: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            feedbackEl.textContent = "⏰ Time's up!";
            optionBtns.forEach(btn => btn.disabled = true);
        }
    }, 1000);
}

clearInterval(timer);
startTimer();

