function greetUser() {
    const name = document.getElementById("nameInput").value;
    const greeting = document.getElementById("greeting");


    if (name.trim() !== "") {
        greeting.textContent = `Hello, ${name}`;
    } else {
        greeting.textContent = "Hello";
    }
}

const colors = ["red", "blue", "green", "yellow"];

colors.forEach(color => {
    const box = document.getElementById(color);
    box.addEventListener("click", () => {
        box.style.backgroundColor = color;
    })
})