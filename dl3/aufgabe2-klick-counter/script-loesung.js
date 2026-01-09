// ✅ LÖSUNG - Aufgabe 2: Klick-Counter

// Schritt 1: Variable für den Counter-Wert erstellen
let counter = 0;

// Schritt 2: HTML-Elemente auswählen
const counterDisplay = document.querySelector("#counterValue");
const increaseBtn = document.querySelector("#increaseBtn");
const decreaseBtn = document.querySelector("#decreaseBtn");
const resetBtn = document.querySelector("#resetBtn");

// Schritt 3: Funktion zum Aktualisieren der Anzeige erstellen
function updateDisplay() {
    counterDisplay.textContent = counter;

    // Bonus: Farbe ändern basierend auf Wert
    if (counter > 0) {
        counterDisplay.style.color = "#28a745"; // Grün
    } else if (counter < 0) {
        counterDisplay.style.color = "#dc3545"; // Rot
    } else {
        counterDisplay.style.color = "#f5576c"; // Original
    }
}

// Schritt 4: Event Listener für den Plus-Button
increaseBtn.addEventListener("click", function () {
    counter++;
    updateDisplay();
});

// Schritt 5: Event Listener für den Minus-Button
decreaseBtn.addEventListener("click", function () {
    counter--;
    updateDisplay();
});

// Schritt 6: Event Listener für den Reset-Button
resetBtn.addEventListener("click", function () {
    counter = 0;
    updateDisplay();
});

// Alternative: Arrow Functions (moderne Syntax)
/*
increaseBtn.addEventListener("click", () => {
    counter++;
    updateDisplay();
});

decreaseBtn.addEventListener("click", () => {
    counter--;
    updateDisplay();
});

resetBtn.addEventListener("click", () => {
    counter = 0;
    updateDisplay();
});
*/
