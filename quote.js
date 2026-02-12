const quotes = [
    "Progress, not perfection.",
    "Do something today your future self will thank you for.",
    "Stay focused and never give up.",
    "Every effort counts.",
    "Be consistent. Results will follow.",

];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}
