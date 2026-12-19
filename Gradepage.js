
let score = Number(localStorage.getItem("score"));
let total = Number(localStorage.getItem("total"));
let firstName = localStorage.getItem("firstName") || "Student";
let lastName = localStorage.getItem("lastName") || "";

let wrong = total - score;

document.getElementById("score").textContent =
    score + " / " + total;

document.getElementById("correct").textContent = score;

document.getElementById("wrong").textContent = wrong;

document.getElementById("total").textContent = total;

document.getElementById("student-message").textContent =
    "Congratulations, " + firstName + " " + lastName +
    "! Your exam has been submitted successfully.";
