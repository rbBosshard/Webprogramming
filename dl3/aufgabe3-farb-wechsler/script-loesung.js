// ✅ LÖSUNG - Aufgabe 3: Farb-Wechsler

// Schritt 1: Array mit verschiedenen Farben erstellen
const farben = [
    "#FF6B6B",  // Rot
    "#4ECDC4",  // Türkis
    "#45B7D1",  // Blau
    "#FFA07A",  // Orange
    "#98D8C8"   // Grün
];

// Schritt 2: Variable für den aktuellen Index (startet bei 0)
let aktuellerIndex = 0;

// Schritt 3: HTML-Elemente auswählen
const colorBox = document.querySelector("#colorBox");
const colorCode = document.querySelector("#colorCode");
const changeColorBtn = document.querySelector("#changeColorBtn");

// Schritt 4: Funktion zum Wechseln der Farbe erstellen
function changeColor() {
    // Index um 1 erhöhen
    aktuellerIndex++;

    // Mit Modulo wieder bei 0 anfangen, wenn das Ende erreicht ist
    // Beispiel: Bei 5 Farben -> 0, 1, 2, 3, 4, 0, 1, 2...
    aktuellerIndex = aktuellerIndex % farben.length;

    // Farbe aus dem Array mit dem aktuellen Index holen
    const neueFarbe = farben[aktuellerIndex];

    // Box-Hintergrundfarbe ändern
    colorBox.style.backgroundColor = neueFarbe;

    // Farbcode-Text aktualisieren
    colorCode.textContent = neueFarbe;
}

// Schritt 5: Event Listener für den Button hinzufügen
changeColorBtn.addEventListener("click", changeColor);
