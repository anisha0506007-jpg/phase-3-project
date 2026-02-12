const questions = [
    {
        question: "What is 9 * 3?",
        options: ["32", "27", "43", "33"],
        answer: 1
    },
    {
        question: "What does console.log() do?",
        options: ["Shows a popup", "Prints output to the console", "Takes user input", "Creates a variable"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["A. < !-- --> ","B. #" ,"C. //","D. **"],
        answer:2
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("questions");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const scoreElement = document.getElementById("score");
const quizBox = document.getElementById("quiz-box");

function showQuestions() {
    const q = questions[currentQuestion];
    questionElement.textContent = (currentQuestion + 1) + ". " + q.question;
    optionsElement.innerHTML = "";

    q.options.forEach((opt, index) => {
        const button = document.createElement("button");
        button.textContent = opt;
        button.classList.add("option-btn");
        button.onclick = () => checkAnswer(index);
        optionsElement.appendChild(button);
    });
}


function checkAnswer(selected) {
    const correct = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option-btn");

    
    buttons[correct].classList.add("correct");

    
    if (selected !== correct) {
        buttons[selected].classList.add("wrong");
    } else {
        score++;
    }

    
    buttons.forEach(btn => btn.disabled = true);

    nextButton.style.display = "inline";
}


nextButton.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestions();
        nextButton.style.display = "none";
    } else {
        endQuiz();
    }
});

function endQuiz() {
    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");
    scoreElement.textContent = score + "/" + questions.length;
}

function restartquiz() {
    currentQuestion = 0;
    score = 0;
    quizBox.classList.remove("hide");
    resultBox.classList.add("hide");
    nextButton.style.display = "none";
    showQuestions();
}

showQuestions();
nextButton.style.display = "none";

