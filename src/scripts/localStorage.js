const STORAGE_KEY = "settings";

export function loadSettings() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    } catch {
        return {};
    }
}

export function saveSettings(changes) {
    try {
        const settings = { ...loadSettings(), ...changes };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (err) {
        console.warn("Could not save settings to localStorage:", err);
    }
}