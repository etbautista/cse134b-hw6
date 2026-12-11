const STORAGE_KEY = "settings";
const toggle = document.getElementById("theme-switch");

function loadSettings() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    } catch {
        return {};
    }
}

function saveSettings(changes) {
    try {
        const settings = { ...loadSettings(), ...changes };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (err) {
        console.warn("Could not save settings to localStorage:", err);
    }
}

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
