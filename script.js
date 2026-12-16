const form = document.querySelector("form");
const result = form.querySelector("output");

form.addEventListener("input", () => {
  result.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = "Поля заполнены верно.";
});

const password = form.querySelector('input[type="password"]');
password.addEventListener("input", () => {
  password.setCustomValidity(passwordError(password.value));
});
