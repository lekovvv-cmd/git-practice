const form = document.querySelector("form");
const result = form.querySelector("output");

form.addEventListener("input", () => {
  result.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = "Поля заполнены верно.";
});
