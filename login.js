function encodeText(text) {
    return btoa(text.split("").reverse().join(""));
}
const validUsername = encodeText("admin");
const validPassword = encodeText("password@123");

function validateLogin() {
    const username = encodeText(document.getElementById("username").value.trim());
    const password = encodeText(document.getElementById("password").value.trim());
    if (username === validUsername && password === validPassword) {
        window.location.href = "C:/Personal/CMA%20seminar/webpage/Student_research_projrct.html";
    } else {
        document.getElementById("error-message").style.display = "block";
    }
}
document.getElementById("username").addEventListener("input", () => {
    document.getElementById("error-message").style.display = "none";
});
document.getElementById("password").addEventListener("input", () => {
    document.getElementById("error-message").style.display = "none";
});

document.addEventListener("contextmenu", (e) => e.preventDefault());

document.addEventListener("keydown", (e) => {
    if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === "I") || (e.ctrlKey && e.key === "U")) {
        e.preventDefault();
    }
});


setInterval(() => {
    debugger;
}, 100);