document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("theme-toggle");

  toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    // Toggle icon 🌙 / ☀️
    if(document.body.classList.contains("dark-mode")){
      toggleBtn.textContent = "☀️";
    } else {
      toggleBtn.textContent = "🌙";
    }
  });
});
