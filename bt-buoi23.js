const form = document.getElementById("registerForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Kiểm tra realtime
[username, email, password, confirmPassword].forEach((input) => {
  input.addEventListener("input", validateAll);
});

function validateAll() {
  validateUsername();
  validateEmail();
  validatePassword();
  validateConfirmPassword();
}

function validateUsername() {
  const value = username.value.trim();
  if (value === "") {
    setError(username, "Username cannot be blank");
  } else {
    setSuccess(username);
  }
}

function validateEmail() {
  const value = email.value.trim();
  if (value === "") {
    setError(email, "Email cannot be blank");
  } else if (!isValidEmail(value)) {
    setError(email, "Please enter a valid email address");
  } else {
    setSuccess(email);
  }
}

function validatePassword() {
  const value = password.value.trim();
  if (value === "") {
    setError(password, "Password cannot be blank");
  } else {
    setSuccess(password);
  }
  validateConfirmPassword(); // cập nhật luôn phần confirm khi thay đổi pass
}

function validateConfirmPassword() {
  const pass = password.value.trim();
  const confirm = confirmPassword.value.trim();

  if (confirm === "") {
    setError(confirmPassword, "Password confirmation required");
  } else if (confirm !== pass) {
    setError(confirmPassword, "Passwords do not match");
  } else {
    setSuccess(confirmPassword);
  }
}

// Hàm xử lý giao diện
function setError(input, message) {
  const group = input.parentElement;
  group.classList.add("invalid");
  group.classList.remove("valid");
  group.querySelector(".error-msg").textContent = message;
}

function setSuccess(input) {
  const group = input.parentElement;
  group.classList.add("valid");
  group.classList.remove("invalid");
  group.querySelector(".error-msg").textContent = "";
}

// Ngăn form reload
form.addEventListener("submit", (e) => e.preventDefault());