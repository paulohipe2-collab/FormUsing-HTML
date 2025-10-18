const registeredUsers = [
  { username: "admin", birthDate: "2000-01-01", password: "1234" },
  { username: "johndoe", birthDate: "1995-06-15", password: "doepass" }
];

function togglePassword(passwordId, iconId) {
  const input = document.getElementById(passwordId);
  const icon = document.getElementById(iconId);
  if (input.type === "password") {
    input.type = "text";
    icon.classList.replace("bx-show", "bx-hide");
  } else {
    input.type = "password";
    icon.classList.replace("bx-hide", "bx-show");
  }
}

function showForm(id) {
  ["loginForm", "registerForm", "forgotForm"].forEach(formId => {
    const form = document.getElementById(formId);
    if (formId === id) {
      form.classList.remove("hidden-form");
      form.classList.add("active-form");
    } else {
      form.classList.remove("active-form");
      form.classList.add("hidden-form");
    }
  });
}

document.getElementById("showRegister").onclick = e => { e.preventDefault(); showForm("registerForm"); };
document.getElementById("showLogin").onclick = e => { e.preventDefault(); showForm("loginForm"); };
document.getElementById("showForgot").onclick = e => { e.preventDefault(); showForm("forgotForm"); };
document.getElementById("backToLogin").onclick = e => { e.preventDefault(); showForm("loginForm"); };

// Login
document.getElementById("loginForm").onsubmit = function (e) {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const message = document.getElementById("loginMessage");

  const user = registeredUsers.find(u => u.username === username && u.password === password);
  if (user) {
    message.textContent = "Login successful!";
    message.className = "form-message success";

    setTimeout(() => {
      // 👇 Replace this with your actual Facebook profile URL
      window.open("https://www.facebook.com/share/178tdF5ivP/", "_blank");
    }, 1500);
  } else {
    message.textContent = "Wrong username or password.";
    message.className = "form-message error";
  }
};

// Register
document.getElementById("registerForm").onsubmit = function (e) {
  e.preventDefault();
  const username = document.getElementById("registerUsername").value.trim();
  const birthDate = document.getElementById("birthDate").value;
  const password = document.getElementById("registerPassword").value.trim();
  const message = document.getElementById("registerMessage");

  if (registeredUsers.some(u => u.username === username)) {
    message.textContent = "Username already taken.";
    message.className = "form-message error";
    return;
  }

  registeredUsers.push({ username, birthDate, password });
  message.textContent = "Registration successful!";
  message.className = "form-message success";

  setTimeout(() => {
    document.getElementById("showLogin").click();
    message.textContent = "";
  }, 2000);
};

// Forgot Password
document.getElementById("forgotForm").onsubmit = function (e) {
  e.preventDefault();
  const username = document.getElementById("forgotUsername").value.trim();
  const birthDate = document.getElementById("forgotBirthDate").value;
  const newPassword = document.getElementById("newPassword").value.trim();
  const confirmPassword = document.getElementById("confirmNewPassword").value.trim();
  const message = document.getElementById("forgotMessage");

  const user = registeredUsers.find(u => u.username === username && u.birthDate === birthDate);

  if (!user) {
    message.textContent = "User not found or birth date mismatch.";
    message.className = "form-message error";
    return;
  }

  if (newPassword !== confirmPassword) {
    message.textContent = "Passwords do not match.";
    message.className = "form-message error";
    return;
  }

  user.password = newPassword;
  message.textContent = "Password reset successful!";
  message.className = "form-message success";

  setTimeout(() => {
    document.getElementById("backToLogin").click();
    message.textContent = "";
  }, 2000);
};
