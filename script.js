// 1. Store all quiz questions and answers in an array of objects
const questions = [
  {
    question: "Which keyword is used to declare a variable that can change?",
    answers: [
      { text: "const", correct: false },
      { text: "let", correct: true },
      { text: "fixed", correct: false },
      { text: "static", correct: false }
    ]
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "HyperText Markup Language", correct: true },
      { text: "HighText Machine Language", correct: false },
      { text: "Hyperlink and Text Management Language", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "Which method selects an HTML element by its id in JavaScript?",
    answers: [
      { text: "document.getElement()", correct: false },
      { text: "document.queryId()", correct: false },
      { text: "document.getElementById()", correct: true },
      { text: "document.findById()", correct: false }
    ]
  },
  {
    question: "Which CSS property changes the text color of an element?",
    answers: [
      { text: "font-color", correct: false },
      { text: "text-style", correct: false },
      { text: "background-color", correct: false },
      { text: "color", correct: true }
    ]
  },
  {
    question: "Inside which HTML tag do we link a JavaScript file?",
    answers: [
      { text: "<js>", correct: false },
      { text: "<script>", correct: true },
      { text: "<javascript>", correct: false },
      { text: "<link>", correct: false }
    ]
  }
];

// 2. Get references to HTML elements we need to update
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressElement = document.getElementById("progress");

// 3. Track which question the user is on and their current score
let currentQuestionIndex = 0;
let score = 0;

// 4. Start (or restart) the quiz from the beginning
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.textContent = "Next Question";
  showQuestion();
}

// 5. Display the current question and its answer buttons
function showQuestion() {
  resetState();

  const currentQuestion = questions[currentQuestionIndex];
  const questionNumber = currentQuestionIndex + 1;

  progressElement.textContent = `Question ${questionNumber} of ${questions.length}`;
  questionElement.textContent = `${questionNumber}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // Save whether this answer is correct inside a data attribute
    if (answer.correct) {
      button.dataset.correct = "true";
    }

    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

// 6. Clear old answer buttons and hide the Next button before showing a new question
function resetState() {
  nextButton.classList.add("hide");
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

// 7. Run when the user clicks an answer button
function selectAnswer(event) {
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("wrong");
  }

  // Highlight the right answer and disable all buttons so user cannot click twice
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.classList.remove("hide");
}

// 8. Show the final score at the end of the quiz
function showScore() {
  resetState();
  progressElement.textContent = "Quiz Completed!";
  questionElement.textContent = `You scored ${score} out of ${questions.length}!`;
  nextButton.textContent = "Play Again";
  nextButton.classList.remove("hide");
}

// 9. Decide whether to show the next question or the final score
function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

// 10. Listen for clicks on the Next / Play Again button
nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

// Start the quiz as soon as the page loads
startQuiz();
