const toggle = document.getElementById("toggle");
const password = document.getElementById("password");
const form = document.getElementById("loginForm");

toggle.addEventListener("click", () => {
  password.type = password.type === "password" ? "text" : "password";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const user = document.getElementById("username").value.trim();
  const pass = password.value.trim();

  if (!user || !pass) {
    alert("Username and Password required");
    return;
  }

  alert("Login successful (demo only)");
});
