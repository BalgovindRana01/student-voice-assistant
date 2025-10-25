function startListening() {
    const status = document.getElementById("status");
    status.textContent = "Listening...";

    const recognition = new(window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        status.textContent = `You said: "${transcript}"`;
        document.getElementById("noteInput").value = transcript;
    };

    recognition.onerror = (event) => {
        status.textContent = `Error: ${event.error}`;
    };

    recognition.onend = () => {
        status.textContent = "Tap the mic to speak";
    };
}

function saveNote() {
    const note = document.getElementById("noteInput").value;
    const list = document.getElementById("notesList");
    const item = document.createElement("p");
    item.textContent = note;
    list.appendChild(item);
    document.getElementById("noteInput").value = "";
}

const flashcards = [
    { question: "Define photosynthesis", answer: "Process by which plants make food using sunlight" },
    { question: "What is Newton's second law?", answer: "Force equals mass times acceleration" }
];

function startFlashcardQuiz() {
    const card = flashcards[Math.floor(Math.random() * flashcards.length)];
    document.getElementById("flashcard-display").textContent = card.question;
    setTimeout(() => alert(`Answer: ${card.answer}`), 5000);
}

let timeLeft = 1500;
let timerInterval;

function startPomodoro() {
    clearInterval(timerInterval);
    timeLeft = 1500;
    timerInterval = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        document.getElementById("timer").textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        if (timeLeft <= 0) clearInterval(timerInterval);
    }, 1000);
}