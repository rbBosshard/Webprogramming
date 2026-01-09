let form = document.querySelector("#myForm");
let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let message = document.querySelector("#message");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let name = nameInput.value;
    let email = emailInput.value;

    if (name === "" || email === "") {
        message.textContent = "Bitte alle Felder ausfüllen!";
        message.style.color = "red";
    } else {
        message.textContent = "Formular erfolgreich abgesendet!";
        message.style.color = "green";

        // Hier würde normalerweise das Formular versendet
        console.log("Name:", name);
        console.log("E-Mail:", email);

        form.reset();  // Formular zurücksetzen
    }
});