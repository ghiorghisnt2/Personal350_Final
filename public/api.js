const users = document.getElementById("users");
const loadButton = document.getElementById("load-users");
const saveButton = document.getElementById("save-user");

// Get users from the API
async function loadUsers() {
    users.textContent = "";
    showMessage("api-message", "Loading data...", false);
    loadButton.disabled = true;

    try {
        const response = await fetch("/api/items");
        if (!response.ok) {
            throw new Error("Request failed");
        }
        const data = await response.json();
        if (data.length === 0) {
            showMessage("api-message", "No results found", false);
            return;
        }

        for (const user of data) {
            const card = document.createElement("div");
            card.className = "user-card";
            const name = document.createElement("strong");
            name.textContent = user.name;
            const email = document.createElement("p");
            email.textContent = user.email;
            card.append(name, email);
            users.appendChild(card);
        }
        showMessage("api-message", "Users loaded!", false);
    } catch (error) {
        showMessage("api-message", "Could not load users. Please try again.", true);
    } finally {
        loadButton.disabled = false;
    }
}

// Save a user
async function saveUser() {
    showMessage("save-message", "Saving sample profile...", false);
    saveButton.disabled = true;
    try {
        const response = await fetch("/api/items", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({name: "Sample User", email: "sample@example.com"})
        });
        if (!response.ok) {
            throw new Error("Request failed");
        }
        const data = await response.json();
        loadUsers();
        showMessage("save-message", "Sample profile saved. ID: " + data.id, false);
    } catch (error) {
        showMessage("save-message", "Could not save. Please try again.", true);
    } finally {
        saveButton.disabled = false;
    }
}

loadButton.addEventListener("click", loadUsers);
saveButton.addEventListener("click", saveUser);

async function loadTitle() {
    try {
        const response = await fetch("/api/title");
        const data = await response.json();
        document.getElementById("api-title").textContent = data.title;
    } catch (error) {
        showMessage("api-message", "Could not load title.", true);
    }
}

loadTitle();
