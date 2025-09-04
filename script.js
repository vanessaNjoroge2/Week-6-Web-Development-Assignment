// ===============================
// PART 1: EVENT HANDLING
// ===============================

// Light/Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  // Toggle dark mode by adding/removing a class
  document.body.classList.toggle("dark-mode");
});


// ===============================
// PART 2: INTERACTIVE ELEMENTS
// ===============================

// Fish Orders Counter
let orderCount = 0;
const orderCountDisplay = document.getElementById("orderCount");
const addOrder = document.getElementById("addOrder");
const resetOrder = document.getElementById("resetOrder");

// Add Order button
addOrder.addEventListener("click", () => {
  orderCount++;
  orderCountDisplay.textContent = orderCount;
});

// Reset Orders button
resetOrder.addEventListener("click", () => {
  orderCount = 0;
  orderCountDisplay.textContent = orderCount;
});

// FAQ Toggle Section
const faqButtons = document.querySelectorAll(".faq-toggle");

faqButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Select the next sibling element (the answer paragraph)
    const content = btn.nextElementSibling;
    // Toggle display between hidden and visible
    content.style.display =
      content.style.display === "block" ? "none" : "block";
  });
});


// ===============================
// PART 3: FORM VALIDATION
// ===============================

const form = document.getElementById("orderForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formMessage = document.getElementById("formMessage");

// Helper function to validate email using regex
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Form submit event
form.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevent page reload
  let isValid = true;

  // Validate Name
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  } else {
    nameError.textContent = "";
  }

  // Validate Email
  if (!isValidEmail(emailInput.value)) {
    emailError.textContent = "Please enter a valid email.";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  // Validate Password (at least 6 characters)
  if (passwordInput.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  } else {
    passwordError.textContent = "";
  }

  // Final Feedback
  if (isValid) {
    formMessage.textContent = "✅ Order submitted successfully!";
    formMessage.style.color = "green";
    form.reset();
  } else {
    formMessage.textContent = "❌ Please fix the errors above.";
    formMessage.style.color = "red";
  }
});
