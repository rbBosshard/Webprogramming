// Automatische Tests für Aufgabe 1
// Diese Tests prüfen, ob deine Lösung funktioniert

function runTests() {
    const testResults = document.getElementById("testResults");
    const tests = [];

    // Test 1: Wurden die Elemente korrekt ausgewählt?
    const nameInputElement = document.querySelector("#nameInput");
    const greetButtonElement = document.querySelector("#greetButton");
    const greetingElement = document.querySelector("#greeting");

    tests.push({
        name: "Test 1: Elemente sind vorhanden",
        passed: nameInputElement !== null && greetButtonElement !== null && greetingElement !== null,
        message: "HTML-Elemente korrekt gefunden"
    });

    // Test 2: Hat der Button einen Event Listener?
    // (Dies ist schwer zu testen, aber wir können prüfen, ob Funktionalität existiert)
    let buttonHasListener = false;
    try {
        // Simuliere einen Klick und prüfe, ob etwas passiert
        nameInputElement.value = "TestUser";
        greetButtonElement.click();

        // Warte kurz und prüfe dann
        setTimeout(() => {
            buttonHasListener = !greetingElement.classList.contains("hidden") &&
                greetingElement.textContent.length > 0;

            tests.push({
                name: "Test 2: Button-Klick funktioniert",
                passed: buttonHasListener,
                message: "Button reagiert auf Klicks und zeigt Begrüssung"
            });

            // Test 3: Enthält die Begrüssung den eingegebenen Namen?
            const includesName = greetingElement.textContent.includes("TestUser");
            tests.push({
                name: "Test 3: Name wird in Begrüssung verwendet",
                passed: includesName,
                message: "Begrüssung enthält den eingegebenen Namen"
            });

            // Ergebnisse anzeigen
            displayTestResults(tests);

            // Aufräumen
            nameInputElement.value = "";
            greetingElement.classList.add("hidden");
            greetingElement.textContent = "";
        }, 100);

    } catch (error) {
        tests.push({
            name: "Test 2: Button-Klick funktioniert",
            passed: false,
            message: "Fehler beim Testen: " + error.message
        });
        displayTestResults(tests);
    }
}

function displayTestResults(tests) {
    const testResults = document.getElementById("testResults");
    testResults.innerHTML = "";

    tests.forEach(test => {
        const resultDiv = document.createElement("div");
        resultDiv.className = `test-result ${test.passed ? 'test-pass' : 'test-fail'}`;
        resultDiv.textContent = `${test.passed ? '✅' : '❌'} ${test.name}: ${test.message}`;
        testResults.appendChild(resultDiv);
    });

    // Zusammenfassung
    const passedCount = tests.filter(t => t.passed).length;
    const totalCount = tests.length;
    const summaryDiv = document.createElement("div");
    summaryDiv.className = `test-result ${passedCount === totalCount ? 'test-pass' : 'test-fail'}`;
    summaryDiv.style.fontWeight = "bold";
    summaryDiv.style.marginTop = "10px";
    summaryDiv.textContent = `Ergebnis: ${passedCount}/${totalCount} Tests bestanden`;
    testResults.appendChild(summaryDiv);
}

// Tests beim Laden der Seite ausführen
window.addEventListener("load", () => {
    setTimeout(runTests, 500);
});
