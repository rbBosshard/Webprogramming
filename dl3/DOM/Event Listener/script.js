let button = document.querySelector("button");

button.addEventListener("click", function () {
    console.log("Button wurde geklickt!");
});

// Mit Arrow Function
// button.addEventListener("click", () => {
//     console.log("Button wurde geklickt!");
// });

// Weitere Events

let element = document.querySelector(".box");
let input = document.querySelector("input");
let form = document.querySelector("form");


// Doppelklick
element.addEventListener("dblclick", () => { console.log("Element wurde doppelt geklickt!"); });

// Maus über Element
element.addEventListener("mouseenter", () => { console.log("Maus ist über dem Element!"); });

// Maus verlässt Element
element.addEventListener("mouseleave", () => { console.log("Maus hat das Element verlassen!"); });

// Eingabefeld Änderung
input.addEventListener("input", () => { console.log("Eingabefeld wurde geändert:", input.value); });

// Formular absenden
form.addEventListener("submit", (e) => {
    e.preventDefault();  // Verhindert Seiten-Reload
});