// ✅ LÖSUNG - Aufgabe 1: Namensbegrüssung

// Schritt 1: Elemente aus dem HTML auswählen
const nameInput = document.querySelector("#nameInput");
const greetButton = document.querySelector("#greetButton");
const greetingDiv = document.querySelector("#greeting");

// Schritt 2: Event Listener für den Button hinzufügen
greetButton.addEventListener("click", function () {

    // Schritt 3: Den eingegebenen Namen aus dem Input-Feld holen
    const userName = nameInput.value;

    // Schritt 4: Prüfen, ob ein Name eingegeben wurde
    if (userName !== "") {

        // Schritt 5: Begrüssungstext erstellen
        const greetingText = `Hallo, ${userName}! 👋`;

        // Schritt 6: Text im greetingDiv anzeigen
        greetingDiv.textContent = greetingText;

        // Schritt 7: Die "hidden" Klasse entfernen
        greetingDiv.classList.remove("hidden");

    } else {
        // Optional: Fehlermeldung bei leerer Eingabe
        greetingDiv.textContent = "Bitte einen Namen eingeben!";
        greetingDiv.classList.remove("hidden");
    }
});

// Bonus: Enter-Taste soll auch funktionieren
nameInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        greetButton.click();
    }
});
