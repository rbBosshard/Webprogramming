let input = document.querySelector("#todoInput");
let button = document.querySelector("#addButton");
let liste = document.querySelector("#todoList");

button.addEventListener("click", () => {
    let text = input.value;

    if (text !== "") {
        let li = document.createElement("li");
        li.textContent = text;
        liste.appendChild(li);

        input.value = "";  // Eingabefeld leeren
    }
});