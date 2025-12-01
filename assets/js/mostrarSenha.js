
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-pass");

  const messageBox = document.createElement("div");
  messageBox.className = "login__message";
  form.appendChild(messageBox);

  function showMessage(text, type = "error") {
    messageBox.textContent = text;
    messageBox.className = `login__message login__message--${type}`;
    messageBox.style.display = "block";
  }):

  