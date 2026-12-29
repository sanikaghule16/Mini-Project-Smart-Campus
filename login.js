
function loginUser() {

    const role = document.getElementById("userRole").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    if (username === "" || password === "") {
        message.textContent = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    if (role === "student") {
        window.location.href = "student.html";
    }

    else {
        message.textContent = "Admin authentication is not connected yet.";
        message.style.color = "red";
    }
}
