const API_URL = "https://api.github.com/users/etbautista/repos?sort=pushed&direction=desc&per_page=1";

async function recentPush() {
    let data;

    try {
        const res = await fetch(API_URL);
        if(!res.ok) throw new Error(`Failed to Load: ${res.status}`);
        data = await res.json();
        if(!Array.isArray(data)) throw new Error("Failed to Load: Recieved Unexpected Type");
    } catch(err) {
        data = err.toString();
        console.warn(err);
    } finally {
        return data; 
    }

}

class GitTracker extends HTMLElement {
    connectedCallback() {

    }

    disconnectedCallback() {

    }

    render() {
        
    }
}

customElements.define("git-tracker", GitTracker);