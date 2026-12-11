const settings = document.getElementById("settings-toggle");
const dropDown = document.querySelector("dropdown");

let toggled = false;
settings.setAttribute("aria-expanded", "false");

settings.addEventListener("click", () => {
    toggled = !toggled;
    dropDown.style.display = toggled ? "block" : "none";
    settings.setAttribute("aria-expanded", String(toggled));
})
