let element1 = document.getElementById("meinElement");
console.log(element1);

// Nach ID
element1 = document.querySelector("#meinElement");
console.log(element1);

// Nach Klasse
let element2 = document.querySelector(".meinElement");
console.log(element2);

// Nach Tag
let element3 = document.querySelector("p");
console.log(element3);

// Komplexe Selektoren
let element4 = document.querySelector(".container > p.wichtig");
console.log(element4);

let elemente = document.querySelectorAll(".karte");
// Gibt NodeList zurück (ähnlich wie Array)

elemente.forEach(element => {
    console.log(element);
});