const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthText = document.getElementById("strength");

const lengthReq = document.getElementById("length");
const uppercaseReq = document.getElementById("uppercase");
const numberReq = document.getElementById("number");
const specialReq = document.getElementById("special");

passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  let strength = 0;

  // Check conditions
  if (password.length >= 8) {
    lengthReq.style.color = "green";
    strength++;
  } else {
    lengthReq.style.color = "red";
  }

  if (/[A-Z]/.test(password)) {
    uppercaseReq.style.color = "green";
    strength++;
  } else {
    uppercaseReq.style.color = "red";
  }

  if (/[0-9]/.test(password)) {
    numberReq.style.color = "green";
    strength++;
  } else {
    numberReq.style.color = "red";
  }

  if (/[^A-Za-z0-9]/.test(password)) {
    specialReq.style.color = "green";
    strength++;
  } else {
    specialReq.style.color = "red";
  }

  // Strength Feedback
  if (strength <= 1) {
    strengthText.textContent = "Weak ❌";
    strengthText.style.color = "red";
  } else if (strength === 2 || strength === 3) {
    strengthText.textContent = "Medium ⚠️";
    strengthText.style.color = "orange";
  } else if (strength === 4) {
    strengthText.textContent = "Strong ✅";
    strengthText.style.color = "green";
  } else {
    strengthText.textContent = "-";
  }
});

// Show/Hide Password
togglePassword.addEventListener("click", () => {
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);
  togglePassword.textContent = type === "password" ? "👁️" : "🙈";
});
