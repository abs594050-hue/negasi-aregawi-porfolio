// Negasi Aregawi portfolio: interactive features
// Features: (1) contact form validation, (2) dark mode toggle,
// (3) time-based greeting, (4) project category filter.

document.addEventListener("DOMContentLoaded", function () {

  // ---------- Footer: current year ----------
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------- Feature: time-based greeting in the hero ----------
  const greeting = document.getElementById("greeting");
  const hour = new Date().getHours();
  let text = "Good evening";
  if (hour < 12) {
    text = "Good morning";
  } else if (hour < 18) {
    text = "Good afternoon";
  }
  greeting.textContent = text + ", welcome to my portfolio";

  // ---------- Feature: dark / light mode toggle ----------
  const themeToggle = document.getElementById("themeToggle");

  // Apply the saved theme if there is one
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "Light mode";
  }

  themeToggle.addEventListener("click", function () {
    // classList.toggle adds the class if missing and removes it if present
    const isDark = document.body.classList.toggle("dark-mode");
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // ---------- Feature: project category filter ----------
  const filterButtons = document.querySelectorAll("#filterButtons .btn-filter");
  const projects = document.querySelectorAll(".project-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");

      // Mark the clicked button as active
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");

      // Show cards whose categories include the chosen filter
      projects.forEach(function (card) {
        const categories = card.getAttribute("data-category").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("d-none", !show);
      });
    });
  });

  // ---------- Mandatory: contact form validation ----------
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  // Simple email pattern: text@text.text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Show a red (error) or green (success) message
  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = "mt-3 mb-0 " + type;
  }

  form.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // 1. No empty fields
    if (name === "" || email === "" || message === "") {
      showFeedback("Please fill in your name, email and message.", "error");
      return;
    }

    // 2. Valid email format
    if (!emailPattern.test(email)) {
      showFeedback("Please enter a valid email address, for example name@example.com.", "error");
      return;
    }

    // 3. All good
    showFeedback("Thank you, " + name + ". Your message has been sent.", "success");
    form.reset();
  });
});
