const checkbox = document.getElementById("checkbox-toggle")
const note = document.getElementsByClassName("note")

checkbox.addEventListener("input", () => {
    note.classList.toggle("show")
})