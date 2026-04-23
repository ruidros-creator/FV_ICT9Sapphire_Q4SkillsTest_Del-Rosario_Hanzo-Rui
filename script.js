let attempt_counter = 0;

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
        alert("Login successful!");
        window.location.href = "notebooks.html";
    } else {
        attempt_counter++;
        document.getElementById("message").innerHTML =
            "Incorrect login. Attempt " + attempt_counter + " of 3";

        if (attempt_counter >= 3) {
            alert("Too many attempts!");
            document.getElementById("loginBtn").disabled = true;
        }
    }
}

function logout() {
    if (confirm("Logout now?")) {
        window.location.href = "index.html";
    }
}

/* LIVE DATE & TIME */
function updateTime() {
    let now = new Date();
    document.getElementById("time").innerHTML = now.toLocaleString();
}
setInterval(updateTime, 1000);

/* CLICK NOTEBOOK */
function openNotebook(subject) {
    alert(subject + " notebook opened!");
}