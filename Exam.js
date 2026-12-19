

let currentIndex = 0;
let selectedAnswers = [];
let markedQuestions = [];

// Timer 
let timeLeft = 15 * 60;
let timerInterval;

//  questions randomly
function Randomqueusion() {
    questions.sort(() => Math.random() - 0.5);
}

// Display current question
function displayQuestion() {

    let currentQuestion = questions[currentIndex];

    document.getElementById("question-number").textContent =
        "Question " + (currentIndex + 1);

    document.getElementById("question-text").textContent =
        currentQuestion.questionText;

    let answersContainer =
        document.getElementById("answers-container");

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(function(answer, index) {

        let answerDiv = document.createElement("div");

        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        // Restore selected answer
        if (selectedAnswers[currentIndex] === index) {
            radio.checked = true;
        }

        radio.addEventListener("change", function() {
            selectedAnswers[currentIndex] = index;
        });

        let label = document.createElement("label");
        label.textContent = answer.answerText;

        answerDiv.appendChild(radio);
        answerDiv.appendChild(label);

        answersContainer.appendChild(answerDiv);
    });

    updateButtons();
    displayMarkedQuestions();
}

// Previous button
document.getElementById("previous-btn").addEventListener("click", function() {

    if (currentIndex > 0) {
        currentIndex--;
        displayQuestion();
    }

});

// Next button
document.getElementById("next-btn").addEventListener("click", function() {

    if (currentIndex < questions.length - 1) {
        currentIndex++;
        displayQuestion();
    }

});

// Update Previous and Next buttons
function updateButtons() {

    document.getElementById("previous-btn").disabled =
        currentIndex === 0;

    document.getElementById("next-btn").disabled =
        currentIndex === questions.length - 1;
}

// Mark button
document.getElementById("mark-btn").addEventListener("click", function() {

    if (markedQuestions.includes(currentIndex)) {

        markedQuestions = markedQuestions.filter(function(index) {
            return index !== currentIndex;
        });

    } else {

        markedQuestions.push(currentIndex);

    }

    displayMarkedQuestions();
});

// Display marked questions
function displayMarkedQuestions() {

    let markedContainer =
        document.getElementById("marked-questions");

    markedContainer.innerHTML = "";

    markedQuestions.forEach(function(index) {

        let button = document.createElement("button");

        button.textContent = "Question " + (index + 1);

        button.addEventListener("click", function() {
            currentIndex = index;
            displayQuestion();
        });

        markedContainer.appendChild(button);
    });
}

// Timer
function startTimer() {

    timerInterval = setInterval(function() {

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        document.getElementById("timer").textContent =
            minutes + ":" + String(seconds).padStart(2, "0");

        let percentage = (timeLeft / (15 * 60)) * 100;

        document.getElementById("progress").style.width =
            percentage + "%";

        timeLeft--;

        if (timeLeft < 0) {
            clearInterval(timerInterval);
            window.location.href = "timeout.html";
        }

    }, 1000);
}

// Submit button
document.getElementById("submit-btn").addEventListener("click", function() {

    let score = 0;

    for (let i = 0; i < questions.length; i++) {

        let selectedIndex = selectedAnswers[i];

        if (selectedIndex !== undefined &&
            questions[i].answers[selectedIndex].isCorrect) {

            score++;
        }
    }

    localStorage.setItem("score", score);
    localStorage.setItem("total", questions.length);

   
    clearInterval(timerInterval);

    window.location.href = "Gradepage.html";
});


Randomqueusion();
displayQuestion();
startTimer();
