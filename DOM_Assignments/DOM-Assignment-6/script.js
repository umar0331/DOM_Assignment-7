// 1. Select HTML Elements

let form = document.getElementById("registrationForm");

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");

let errorMessage = document.getElementById("errorMessage");

// 2. Handle Form Submission

form.addEventListener("submit", function (e) {
  // Prevent page reload
  e.preventDefault();

  // Get input values
  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let password = passwordInput.value;

  // Clear previous error message
  errorMessage.textContent = "";

  // 3. Name Validation

  if (name === "") {
    errorMessage.textContent = "Name is required";
    return;
  }

  // 4. Email Validation

  if (!email.includes("@")) {
    errorMessage.textContent = "Invalid Email";
    return;
  }

  // 5. Password Length Validation

  if (password.length < 6) {
    errorMessage.textContent = "Password must be at least 6 characters";
    return;
  }

  // 6. Success Message

  errorMessage.style.color = "green";
  errorMessage.textContent = "Form Submitted Successfully";
});

// 7. Clear Error Message When Input Changes

nameInput.addEventListener("input", function () {
  errorMessage.textContent = "";
  errorMessage.style.color = "red";
});

emailInput.addEventListener("input", function () {
  errorMessage.textContent = "";
  errorMessage.style.color = "red";
});

passwordInput.addEventListener("input", function () {
  errorMessage.textContent = "";
  errorMessage.style.color = "red";
});

// 8. Reset Form

form.addEventListener("reset", function () {
  errorMessage.textContent = "";
  errorMessage.style.color = "red";
});
