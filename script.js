// Button click alert
document.getElementById("clickMeBtn").addEventListener("click", () => {
  alert("Hello! Thanks for clicking the button.");
});

// Contact form submission
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  document.getElementById("formResponse").textContent =
    `Thank you, ${name}! We'll reply to you at ${email}.`;
});
