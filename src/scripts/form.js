const form = document.querySelector("footer form");
const fields = [...form.querySelectorAll("input:not([type=hidden]), textarea")];
const errorHistory = form.querySelector('[name="form-errors"]');

const WARN_WITHIN = { message: 50 };
const DEFAULT_WARN_WITHIN = 10;

const formErrors = new Set();

form.noValidate = true;

function labelFor(field) {
    return form.querySelector(`label[for="${field.id}"]`)?.textContent.trim() ?? field.name;
}

function getErrorMessage(field) {
    const label = labelFor(field);
    const length = field.value.trim().length;

    if (field.required && length === 0) return `Please enter your ${label}.`;
    if (field.validity.typeMismatch && field.type === "email") {
        return "Please enter a valid email, like you@example.com.";
    }
    if (field.minLength > 0 && length < field.minLength) {
        return `Your ${label} must be at least ${field.minLength} characters.`;
    }
    if (field.maxLength > 0 && field.value.length > field.maxLength) {
        return `Your ${label} can be at most ${field.maxLength} characters.`;
    }
    return "";
}

function showError(field, message) {
    const output = document.getElementById(`${field.id}-err`);
    field.setCustomValidity(message);
    field.setAttribute("aria-invalid", message ? "true" : "false");
    field.classList.toggle("not-valid", Boolean(message));
    if (output) output.textContent = message;
    if (message) formErrors.add(`${field.name}: ${message}`);
}

function validate(field) {
    const message = getErrorMessage(field);
    showError(field, message);
    return !message;
}

function updateCounter(field) {
    const counter = document.getElementById(`${field.id}-ct`);
    if (!counter || field.maxLength <= 0) return;

    const length = field.value.length;
    const max = field.maxLength;
    const warnWithin = WARN_WITHIN[field.name] ?? DEFAULT_WARN_WITHIN;

    let note = "";
    if (length >= max) note = " · limit reached";
    else if (length > max - warnWithin) note = ` · ${max - length} left`;

    counter.textContent = `${length}/${max}${note}`;
    counter.classList.toggle("warn", note !== "");
}

for (const field of fields) {
    updateCounter(field);

    field.addEventListener("input", () => {
        updateCounter(field);

        if (field.getAttribute("aria-invalid") === "true") validate(field);
    });


    field.addEventListener("blur", () => {
        if (field.value !== "" || field.getAttribute("aria-invalid") === "true") validate(field);
    });
}

form.addEventListener("submit", (event) => {
    const invalid = fields.filter((field) => !validate(field));

    if (invalid.length > 0) {
        event.preventDefault();
        invalid[0].focus();
        return;
    }

    errorHistory.value = JSON.stringify([...formErrors]);
});
