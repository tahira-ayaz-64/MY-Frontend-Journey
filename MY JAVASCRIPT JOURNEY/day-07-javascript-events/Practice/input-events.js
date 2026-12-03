let nameInput = document.getElementById("studentName");

let output = document.getElementById("output");

nameInput.addEventListener("input", function() {
    output.textContent = nameInput.value;
});

nameInput.addEventListener("change", function() {
    console.log("Input value changed!");
});