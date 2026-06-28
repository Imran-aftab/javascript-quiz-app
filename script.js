const quizData = [
    {
        question: "Question 1: Which of the following is the correct definition of JavaScript?",
        a: "It is a low-level, compiled programming language.",
        b: "It is a high-level, interpreted or Just-In-Time compiled language.",
        c: "It is a strictly typed, server-only language.",
        d: "It is a markup language used for styling web pages.",
        ans: "b"
    },
    {
        question: "Question 2: Which keywords are used to declare block-scoped variables in JavaScript?",
        a: "var",
        b: "let",
        c: "const",
        d: "Both B and C",
        ans: "d"
    },
    {
        question: "Question 3: Which of the following is NOT a primitive data type in JavaScript?",
        a: "String",
        b: "Object",
        c: "Boolean",
        d: "Number",
        ans: "b"
    },
    {
        question: "Question 4: Which operator is used for strict equality?",
        a: "==",
        b: "=",
        c: "===",
        d: "!=",
        ans: "c"
    },
    {
        question: "Question 5: What does DOM stand for?",
        a: "Data Object Management",
        b: "Document Object Model",
        c: "Digital Output Mode",
        d: "Document Orientation Matrix",
        ans: "b"
    },
    {
        question: "Question 6: Which array method removes the last element from an array?",
        a: "pop()",
        b: "shift()",
        c: "push()",
        d: "unshift()",
        ans: "a"
    },
    {
        question: "Question 7: How do you write a single-line comment in JavaScript?",
        a: "/ comment",
        b: "# comment",
        c: "// comment",
        d: "/* comment */",
        ans: "c"
    },
    {
        question: "Question 8: What does NaN stand for?",
        a: "Negative Array Number",
        b: "Null and Next",
        c: "Not a Number",
        d: "Name and Number",
        ans: "c"
    },
    {
        question: "Question 9: What is Closure?",
        a: "Hoisting",
        b: "Closure",
        c: "Inheritance",
        d: "Event Bubbling",
        ans: "b"
    },
    {
        question: "Question 10: What is the purpose of the Event Loop?",
        a: "Memory Allocation",
        b: "Compilation",
        c: "Managing asynchronous tasks",
        d: "Styling HTML",
        ans: "c"
    }
];

// DOM Elements
const quiz = document.getElementById("quiz");
const question = document.getElementById("question");

const answerEls = document.querySelectorAll(".answer");

const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");

const submit = document.getElementById("submit");

// Variables
let currentQuiz = 0;
let score = 0;

// Load First Question
loadQuiz();

// Load Quiz
function loadQuiz() {

    deselectAnswers();

    const currentData = quizData[currentQuiz];

    question.innerText = currentData.question;

    a_text.innerText = currentData.a;
    b_text.innerText = currentData.b;
    c_text.innerText = currentData.c;
    d_text.innerText = currentData.d;
}

// Uncheck Radio Buttons
function deselectAnswers() {

    answerEls.forEach(answer => {

        answer.checked = false;

    });

}

// Get Selected Answer
function getSelected() {

    let selectedAnswer = undefined;

    answerEls.forEach(answer => {

        if (answer.checked) {

            selectedAnswer = answer.id;

        }

    });

    return selectedAnswer;

}

// Submit Button
submit.addEventListener("click", () => {

    const selectedAnswer = getSelected();

    if (!selectedAnswer) {

        alert("Please select an answer!");

        return;

    }

    if (selectedAnswer === quizData[currentQuiz].ans) {

        score++;

    }

    currentQuiz++;

    if (currentQuiz < quizData.length) {

        loadQuiz();

    } else {

        const wrong = quizData.length - score;
        const percentage = ((score / quizData.length) * 100).toFixed(0);

        quiz.innerHTML = `
            <div style="text-align:center;padding:20px;">

                <h1>🎉 Quiz Completed</h1>

                <hr><br>

                <h2>Total Questions : ${quizData.length}</h2>

                <h2 style="color:green;">
                    ✅ Correct Answers : ${score}
                </h2>

                <h2 style="color:red;">
                    ❌ Wrong Answers : ${wrong}
                </h2>

                <h2>
                    📊 Percentage : ${percentage}%
                </h2>

                <h2 style="color:${percentage >= 50 ? "green" : "red"}">

                    ${percentage >= 50 ? "🎉 PASS" : "😔 FAIL"}

                </h2>

                <br>

                <button onclick="location.reload()">
                    Restart Quiz
                </button>

            </div>
        `;
    }

});