// ======================================
// NoteSphere - Register Page
// ======================================

// Form
const registerForm = document.getElementById("registerForm");

// Inputs
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Eye Icons (only if they exist)
const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

// ======================================
// Show / Hide Password
// ======================================

if (togglePassword) {
  togglePassword.addEventListener("click", () => {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      togglePassword.classList.replace("fa-eye", "fa-eye-slash");
    } else {
      passwordInput.type = "password";
      togglePassword.classList.replace("fa-eye-slash", "fa-eye");
    }
  });
}

// ======================================
// Show / Hide Confirm Password
// ======================================

if (toggleConfirmPassword) {
  toggleConfirmPassword.addEventListener("click", () => {
    if (confirmPasswordInput.type === "password") {
      confirmPasswordInput.type = "text";
      toggleConfirmPassword.classList.replace("fa-eye", "fa-eye-slash");
    } else {
      confirmPasswordInput.type = "password";
      toggleConfirmPassword.classList.replace("fa-eye-slash", "fa-eye");
    }
  });
}

// ======================================
// Register User
// ======================================

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

  // Validation
  if (!name || !email || !password || !confirmPassword) {
    alert("Please fill all the fields.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await response.json();

    console.log("Response:", data);

    if (response.ok) {
      alert(data.message || "Registration Successful!");
      window.location.href = "login.html";
    } else {
      alert(data.message || "Registration Failed!");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Server Error. Please try again.");
  }
});
