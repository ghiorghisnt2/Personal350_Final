function showMessage(id, text, error) {
    const message = document.getElementById(id);
    message.textContent = text;
    message.style.color = error ? "#a32222" : "#246b38";
}

// Profile closure
function setupProfile() {
    let profile = {
        name: document.getElementById("display-name").textContent.trim(),
        email: document.getElementById("display-email").textContent.trim(),
        color: "Navy Blue"
    };

    function displayProfile() {
        document.getElementById("display-name").textContent = profile.name;
        document.getElementById("display-email").textContent = profile.email;
        document.getElementById("display-color").textContent = profile.color;
        document.getElementById("avatar").textContent = profile.name.charAt(0).toUpperCase();
        const preview = document.getElementById("color-preview");
        preview.style.backgroundColor = profile.color.toLowerCase().replace(/ /g, "");
        preview.setAttribute("aria-label", profile.color + " color preview");
    }

    document.getElementById("profile-form").addEventListener("submit", function(event) {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const color = document.getElementById("favorite-color").value.trim();

        // Check inputs
        if (!name || !email || !color) {
            showMessage("message", "Please fill in all fields.", true);
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showMessage("message", "Please enter a valid email address.", true);
            return;
        }
        if (!CSS.supports("color", color.toLowerCase().replace(/ /g, ""))) {
            showMessage("message", "Please enter a color like Navy Blue or Red.", true);
            return;
        }
        profile = {name: name, email: email, color: color};
        displayProfile();
        showMessage("message", "Profile updated successfully!", false);
    });
    displayProfile();
}

// Task list closure
function setupTasks() {
    let tasks = [];
    const list = document.getElementById("task-list");
    const filter = document.getElementById("filter");

    // Show tasks
    function displayTasks() {
        list.textContent = "";
        const visible = tasks.filter(function(task) {
            if (filter.value === "completed") return task.done;
            if (filter.value === "pending") return !task.done;
            return true;
        });
        visible.forEach(function(task) {
            const item = document.createElement("li");
            const check = document.createElement("input");
            check.type = "checkbox";
            check.checked = task.done;
            check.setAttribute("aria-label", "Complete " + task.name);
            const name = document.createElement("span");
            name.textContent = task.name;
            if (task.done) name.className = "done";
            check.addEventListener("change", function() {
                task.done = check.checked;
                displayTasks();
            });
            const remove = document.createElement("button");
            remove.textContent = "Delete";
            remove.setAttribute("aria-label", "Delete " + task.name);
            remove.addEventListener("click", function() {
                tasks = tasks.filter(function(other) { return other !== task; });
                displayTasks();
            });
            item.append(check, name, remove);
            list.appendChild(item);
        });
        const completed = tasks.filter(function(task) { return task.done; });
        document.getElementById("count").textContent = completed.length + " of " + tasks.length + " tasks completed";
    }

    document.getElementById("task-form").addEventListener("submit", function(event) {
        event.preventDefault();
        const input = document.getElementById("task");
        if (!input.value.trim()) {
            showMessage("task-message", "Please enter a task first.", true);
            return;
        }
        tasks.push({name: input.value.trim(), done: false});
        input.value = "";
        filter.value = "all";
        displayTasks();
        showMessage("task-message", "Task added!", false);
    });
    filter.addEventListener("change", displayTasks);
    document.getElementById("sort").addEventListener("click", function() {
        tasks.sort(function(a, b) { return a.name.localeCompare(b.name); });
        displayTasks();
    });

    // Save tasks as JSON
    document.getElementById("save").addEventListener("click", function() {
        try {
            localStorage.setItem("personal350Tasks", JSON.stringify(tasks));
            showMessage("task-message", "Tasks saved!", false);
        } catch (error) {
            showMessage("task-message", "Could not save tasks in this browser.", true);
        }
    });

    // Load tasks from JSON
    document.getElementById("load").addEventListener("click", function() {
        try {
            const saved = localStorage.getItem("personal350Tasks");
            if (saved === null) {
                showMessage("task-message", "No saved tasks yet.", true);
                return;
            }
            tasks = JSON.parse(saved);
            filter.value = "all";
            displayTasks();
            showMessage("task-message", "Saved tasks loaded!", false);
        } catch (error) {
            showMessage("task-message", "Could not load saved tasks.", true);
        }
    });
    displayTasks();
}

setupProfile();
setupTasks();
