function togglePassword() {
  const input = document.getElementById("loginPassword");
  input.type = input.type === "password" ? "text" : "password";
}

function login() {
  const username = loginUsername.value.trim();
  const password = loginPassword.value;
  const error = document.getElementById("loginError");

  const dataAkun = JSON.parse(localStorage.getItem("dataAkun")) || [];

  const user = dataAkun.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    error.innerText = "❌ Username atau password salah";
    error.style.display = "block";
    return;
  }

  localStorage.setItem("userLogin", JSON.stringify(user));
  window.location.href = "index.html";
}
