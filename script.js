const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const form = document.querySelector(".signup");
const message = document.querySelector(".form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#email");
  message.textContent = `You're on the list — ${email.value}`;
  form.reset();
});
