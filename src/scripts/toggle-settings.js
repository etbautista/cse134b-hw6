const settings = document.getElementById("settings-toggle");
const dropDown = document.querySelector("dropdown");

let toggled = false;

settings.addEventListener("click", () => {
    if (!toggled) {
        dropDown.style.display = "block";
        toggled = true;
    } else {
        dropDown.style.display = "none";
        toggled = false;
    }
})
