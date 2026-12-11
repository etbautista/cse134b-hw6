import { saveSettings } from "./localStorage";

const toggle = document.getElementById("theme-switch");

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (toggle) toggle.checked = theme === "dark";
}

toggle.addEventListener("change", () => {
    const theme = toggle.checked ? "dark" : "light";
    applyTheme(theme);
    saveSettings({ theme });
});

if (toggle) toggle.checked = document.documentElement.getAttribute("data-theme") === "dark";
