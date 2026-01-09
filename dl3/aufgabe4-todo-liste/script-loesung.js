// ✅ LÖSUNG - Aufgabe 4: Mini-Todo-Liste

// Schritt 1: Array für die Todo-Items erstellen
let todos = [];

// Schritt 2: HTML-Elemente auswählen
const todoInput = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");
const totalCount = document.querySelector("#totalCount");

// Schritt 3: Funktion zum Anzeigen aller Todos erstellen
function displayTodos() {
    // Schritt 3a: Liste leeren
    todoList.innerHTML = "";

    // Schritt 3b: Durch alle Todos loopen und anzeigen
    for (let i = 0; i < todos.length; i++) {
        // Schritt 3c: Für jedes Todo ein <li>-Element erstellen
        const li = document.createElement("li");

        // textContent des li-Elements setzen
        li.textContent = todos[i];

        // li-Element zur todoList hinzufügen
        todoList.appendChild(li);
    }

    // Alternative mit forEach:
    /*
    todos.forEach(function(todo) {
        const li = document.createElement("li");
        li.textContent = todo;
        todoList.appendChild(li);
    });
    */

    // Schritt 3d: Counter aktualisieren
    totalCount.textContent = todos.length;
}

// Schritt 4: Funktion zum Hinzufügen eines neuen Todos
function addTodo() {
    // Schritt 4a: Wert aus dem Input-Feld holen
    const todoText = todoInput.value.trim(); // .trim() entfernt Leerzeichen

    // Schritt 4b: Prüfen, ob der Text nicht leer ist
    if (todoText !== "") {
        // Schritt 4c: Text zum Array hinzufügen
        todos.push(todoText);

        // Schritt 4d: Input-Feld leeren
        todoInput.value = "";

        // Schritt 4e: Liste neu anzeigen
        displayTodos();

        // Bonus: Fokus zurück auf Input
        todoInput.focus();
    }
}

// Schritt 5: Event Listener für den Add-Button
addBtn.addEventListener("click", addTodo);

// Schritt 6: Enter-Taste soll auch funktionieren
todoInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTodo();
    }
});



// Bonus 1: Löschen-Funktion
function deleteTodo(index) {
    todos.splice(index, 1); // Entfernt Element an Position index
    displayTodos();
}

// Bonus 2: Erweiterte Version mit Löschen-Button
function displayTodosAdvanced() {
    todoList.innerHTML = "";

    todos.forEach(function (todo, index) {
        const li = document.createElement("li");
        li.textContent = todo;

        // Löschen-Button hinzufügen
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.style.border = "none";
        deleteBtn.style.background = "none";
        deleteBtn.style.cursor = "pointer";
        deleteBtn.style.fontSize = "1rem";

        deleteBtn.addEventListener("click", function () {
            deleteTodo(index);
        });

        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    totalCount.textContent = todos.length;
}

// Um die erweiterte Version zu nutzen, ersetze displayTodos() durch displayTodosAdvanced()
