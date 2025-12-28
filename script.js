// CONTACT FORM VALIDATION
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const output = document.getElementById("formMessage");

      if (name === "" || email === "" || message === "") {
        output.style.color = "red";
        output.textContent = "Please fill in all fields.";
        return;
      }

      output.style.color = "green";
      output.textContent = "Message sent successfully!";
      form.reset();
    });
  }
});
