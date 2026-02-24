const quotes = [
    "Success usually comes to those who are too busy to be looking for it.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Do not watch the clock. Do what it does. Keep going.",
    "Dream big and dare to fail.",
    "Push yourself because no one else is going to do it for you."
];

let startTime = null;
let timerInterval = null;
let currentIndex = 0;

const quoteElement = document.getElementById("quote");

function loadQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];

    quoteElement.innerHTML = "";
    currentIndex = 0;

    selectedQuote.split("").forEach((char, index) => {
        const span = document.createElement("span");
        span.innerText = char;
        if (index === 0) span.classList.add("current");
        quoteElement.appendChild(span);
    });
}

document.addEventListener("keydown", (e) => {
    const spans = quoteElement.querySelectorAll("span");
    if (!spans.length) return;

    if (!startTime) {
        startTime = new Date();
        timerInterval = setInterval(updateTime, 1000);
    }

    const currentSpan = spans[currentIndex];

    if (e.key === "Backspace") {
        if (currentIndex > 0) {
            currentIndex--;
            spans[currentIndex].classList.remove("correct", "incorrect");
        }
    } else if (e.key.length === 1) {
        if (e.key === currentSpan.innerText) {
            currentSpan.classList.add("correct");
        } else {
            currentSpan.classList.add("incorrect");
        }
        currentSpan.classList.remove("current");
        currentIndex++;
    }

    spans.forEach(span => span.classList.remove("current"));
    if (spans[currentIndex]) {
        spans[currentIndex].classList.add("current");
    }

    calculateResults();
});

function updateTime() {
    const seconds = Math.floor((new Date() - startTime) / 1000);
    document.getElementById("time").innerText = seconds;
}

function calculateResults() {
    const spans = quoteElement.querySelectorAll("span");
    let correctChars = 0;

    spans.forEach(span => {
        if (span.classList.contains("correct")) correctChars++;
    });

    const timeElapsed = (new Date() - startTime) / 60000;
    const wordsTyped = correctChars / 5;

    const wpm = Math.round(wordsTyped / timeElapsed);
    document.getElementById("wpm").innerText = wpm || 0;

    const accuracy = Math.round((correctChars / currentIndex) * 100);
    document.getElementById("accuracy").innerText = accuracy || 0;

    if (currentIndex === spans.length) {
        clearInterval(timerInterval);
    }
}

function resetTest() {
    clearInterval(timerInterval);
    startTime = null;
    document.getElementById("time").innerText = 0;
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = 0;
    loadQuote();
}

loadQuote();