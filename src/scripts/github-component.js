import { saveSettings, loadSettings } from "./localStorage";

const API_URL = "https://api.github.com/users/etbautista/repos?sort=pushed&direction=desc&per_page=1";

async function recentPush(signal) {
    let res;
    try {
        res = await fetch(API_URL, { signal });
    } catch (err) {
        if (err.name === "AbortError") throw err;
        throw new Error("Couldn't reach GitHub. Check your connection.");
    }

    if (res.status === 403 || res.status === 429) {
        throw new Error("GitHub's rate limit was reached. Please Try again later.");
    }
    
    if (!res.ok) throw new Error(`Failed to load (HTTP ${res.status}).`);

    let data;
    try {
        data = await res.json();
    } catch {
        throw new Error("Failed to load: GitHub sent an unreadable response.");
    }
    if (!Array.isArray(data)) throw new Error("Failed to load: received an unexpected response.");

    return data[0] ?? null; 
}

class GitTracker extends HTMLElement {
    #controller = null;

    connectedCallback() {
        this.setAttribute("aria-live", "polite");
        this.#load();
    }

    disconnectedCallback() {
        this.#controller?.abort();
    }

    async #load() {
        this.#controller?.abort();
        this.#controller = new AbortController();

        this.render({ state: "loading" });
        try {
            const repo = await recentPush(this.#controller.signal);
            this.render(repo ? { state: "success", repo } : { state: "empty" });
        } catch (err) {
            if (err.name === "AbortError") return;
            console.warn(err);
            this.render({ state: "error", message: err.message });
        }
    }

    render({ state, repo, message }) {
        this.dataset.state = state;

        const header = document.createElement("h3");
        header.textContent = "What I'm up to right now:";
        const parts = [header];

        if (state === "loading") {
            const p = document.createElement("p");
            p.textContent = "Loading latest activity…";
            parts.push(p);
        }

        if (state === "empty") {
            const p = document.createElement("p");
            p.textContent = "No public repositories yet.";
            parts.push(p);
        }

        if (state === "error") {
            const p = document.createElement("p");
            p.className = "git-tracker-error";
            p.textContent = message;

            const retry = document.createElement("button");
            retry.type = "button";
            retry.textContent = "Try again";
            retry.addEventListener("click", () => this.#load());

            parts.push(p, retry);
        }

        if (state === "success") {
            const repoName = document.createElement("h4");
            repoName.textContent = repo.name;

            const repoDesc = document.createElement("p");
            repoDesc.textContent = repo.description ?? "No description provided.";

            const pushed = document.createElement("p");
            const time = document.createElement("time");
            time.dateTime = repo.pushed_at;
            time.textContent = new Date(repo.pushed_at).toLocaleDateString(undefined, {
                year: "numeric", month: "short", day: "numeric",
            });
            pushed.append("Last pushed ", time);

            const repoLink = document.createElement("a");
            repoLink.href = repo.html_url;
            repoLink.target = "_blank";
            repoLink.rel = "noopener noreferrer";
            repoLink.textContent = "View on GitHub";

            parts.push(repoName, repoDesc, pushed, repoLink);
        }

        this.replaceChildren(...parts);
    }
}

customElements.define("git-tracker", GitTracker);

const el = document.querySelector("git-tracker");
const toggle = document.getElementById("widget-toggle");
// On by default: only hidden if the visitor has explicitly turned it off
const showWidget = loadSettings().widget_pref !== "false";

if (el) el.hidden = !showWidget;
if (toggle) {
    toggle.checked = showWidget;
    toggle.addEventListener("change", () => {
        if (el) el.hidden = !toggle.checked;
        saveSettings({ widget_pref: toggle.checked ? "true" : "false" });
    });
}
