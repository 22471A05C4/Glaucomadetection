// // Show toast message
// function showToast(message, duration = 3000) {
//   const toast = document.getElementById("toast");
//   toast.textContent = message;
//   toast.style.display = "block";

//   setTimeout(() => {
//     toast.style.display = "none";
//   }, duration);
// }

// // Handle contact form submission
// document.addEventListener("DOMContentLoaded", () => {
//   const contactForm = document.getElementById("contactForm");

//   if (contactForm) {
//     contactForm.addEventListener("submit", async (e) => {
//       e.preventDefault();

//       const name = document.getElementById("name").value.trim();
//       const email = document.getElementById("email").value.trim();
//       const message = document.getElementById("message").value.trim();

//       try {
//         const response = await fetch("http://localhost:5000/send-message", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json"
//           },
//           body: JSON.stringify({ name, email, message })
//         });

//         const result = await response.json();

//         if (result.success) {
//           showToast("Message sent successfully!");
//           contactForm.reset();
//         } else {
//           showToast("Failed to send message: " + result.message);
//         }
//       } catch (error) {
//         console.error("Error:", error);
//         showToast("Error: Could not send message.");
//       }
//     });
//   }
// });
// === 1. Preview uploaded image on index.html ===
document.addEventListener("DOMContentLoaded", function () {
  const fileInput = document.getElementById("file");

  if (fileInput) {
    fileInput.addEventListener("change", function (event) {
      const previewContainer = document.getElementById("preview-container");

      if (previewContainer && event.target.files.length > 0) {
        const file = event.target.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
          previewContainer.innerHTML = `<img src="${e.target.result}" alt="Uploaded Image Preview" class="img-thumbnail mt-3" style="max-height: 300px;" />`;
        };

        reader.readAsDataURL(file);
      }
    });
  }

  // === 2. Simple Toast function ===
  function showToast(message, duration = 3000, success = true) {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.backgroundColor = success ? "#28a745" : "#dc3545";
    toast.style.color = "#fff";
    toast.style.padding = "10px 20px";
    toast.style.borderRadius = "5px";
    toast.style.zIndex = 9999;
    toast.style.boxShadow = "0 0 10px rgba(0,0,0,0.2)";
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, duration);
  }

  // === 3. Contact Form Submit (if present) ===
  const contactForm = document.querySelector("form[action='']");
  if (contactForm && contactForm.id !== "signupForm" && contactForm.id !== "loginForm") {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = contactForm.querySelector("input[type='text']").value;
      const email = contactForm.querySelector("input[type='email']").value;
      const message = contactForm.querySelector("textarea").value;

      const res = await fetch("http://localhost:5000/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const result = await res.json();
      if (result.success) {
        showToast("Message sent successfully!");
        contactForm.reset();
      } else {
        showToast("Failed to send message: " + result.message, 5000, false);
      }
    });
  }

  // === 4. Signup Form Submit ===
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;

      if (password.length < 6) {
        showToast("Password must be at least 6 characters", 3000, false);
        return;
      }

      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const result = await res.json();
      showToast(result.message, 3000, result.success);

      if (result.success) {
        signupForm.reset();
        setTimeout(() => {
          window.location.href = "login.html";
        }, 2000);
      }
    });
  }

  // === 5. Login Form Submit ===
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;

      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await res.json();
      showToast(result.message, 3000, result.success);

      if (result.success) {
        setTimeout(() => {
          window.location.href = "index.html";
        }, 2000);
      }
    });
  }
});

