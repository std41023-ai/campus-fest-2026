// JavaScript: DOM manipulation, event handling, and form validation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const interest = document.getElementById("interest").value;

  if (fullName.length < 2) {
    formMessage.textContent = "Please enter a name containing at least 2 characters.";
    formMessage.style.color = "#b42318";
    document.getElementById("fullName").focus();
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "#b42318";
    document.getElementById("email").focus();
    return;
  }

  if (!interest) {
    formMessage.textContent = "Please choose an area of interest.";
    formMessage.style.color = "#b42318";
    document.getElementById("interest").focus();
    return;
  }

  formMessage.textContent = `Thank you, ${fullName}! Your interest in ${interest} has been recorded for this demo.`;
  formMessage.style.color = "#167044";
  registrationForm.reset();
});
