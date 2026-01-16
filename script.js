// ===============================
// DARK MODE TOGGLE SCRIPT
// ===============================

// Select the dark mode button
const toggleBtn = document.getElementById("theme-toggle");

// Safety check (prevents errors)
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {

    // Toggle dark class on body
    document.body.classList.toggle("dark");

    // Change button icon
    if (document.body.classList.contains("dark")) {
      toggleBtn.textContent = "☀️";
    } else {
      toggleBtn.textContent = "🌙";
    }

  });
}