let zahl = 0;
let zahlElement = document.querySelector("#zahl");
let plusButton = document.querySelector("#plus");
let minusButton = document.querySelector("#minus");
let resetButton = document.querySelector("#reset");

plusButton.addEventListener("click", () => {
    zahl++;
    zahlElement.textContent = zahl;
});

minusButton.addEventListener("click", () => {
    zahl--;
    zahlElement.textContent = zahl;
});

resetButton.addEventListener("click", () => {
    zahl = 0;
    zahlElement.textContent = zahl;
});