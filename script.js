const welcomeBtn = document.getElementById("welcomeBtn");
const themeBtn = document.getElementById("themeBtn");
const welcomeMsg = document.getElementById("welcomeMsg");

welcomeBtn.addEventListener("click", () => {
  welcomeMsg.textContent =
    "أهلاً بك! نتمنى لك يوماً مليئاً بالبهجة والورود والهدايا المميزة.";
  welcomeMsg.classList.add("show");
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("alt-theme");
});
