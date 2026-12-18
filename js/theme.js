
/* ================================
   THEME TOGGLE
================================ */

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Відновлюємо тему після перезавантаження
const savedTheme = localStorage.getItem("theme") || "light";

document.documentElement.dataset.theme = savedTheme;

// Встановлюємо відповідну іконку
function updateThemeIcon(theme) {
    if (theme === "dark") {
        themeIcon.className = "bi bi-sun-fill";
    } else {
        themeIcon.className = "bi bi-moon-fill";
    }
}

updateThemeIcon(savedTheme);

// Перемикання теми
themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;

    const newTheme = currentTheme === "light"
        ? "dark"
        : "light";

    document.documentElement.dataset.theme = newTheme;

    localStorage.setItem("theme", newTheme);

    updateThemeIcon(newTheme);
});
