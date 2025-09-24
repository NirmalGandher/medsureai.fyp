

//   // Eye toggle function
//   function setupToggle(iconId, inputId) {
//     const toggleIcon = document.getElementById(iconId);
//     const inputField = document.getElementById(inputId);

//     toggleIcon.addEventListener("click", function () {
//       const isPassword = inputField.type === "password";
//       inputField.type = isPassword ? "text" : "password";
//       this.classList.toggle("fa-eye");
//       this.classList.toggle("fa-eye-slash");
//     });
//   }

//   // Set up both eye toggles
//   setupToggle("togglePassword1", "password1");
//   setupToggle("togglePassword2", "password2");

//   // Match checker
//   function checkMatch() {
//     const pw1 = document.getElementById("password1");
//     const pw2 = document.getElementById("password2");
//     const msg = document.getElementById("message");

//     if (pw2.value === "") {
//       msg.textContent = "";
//       pw2.classList.remove("match", "mismatch");
//       return;
//     }

//     if (pw1.value === pw2.value) {
//       msg.textContent = "✅ Passwords match";
//       msg.className = "success";
//       pw2.classList.add("match");
//       pw2.classList.remove("mismatch");
//     } else {
//       msg.textContent = "❌ Passwords do not match";
//       msg.className = "error";
//       pw2.classList.add("mismatch");
//       pw2.classList.remove("match");
//     }
//   }

//   function previewImage(event) {
//     const reader = new FileReader();
//     reader.onload = function () {
//       const preview = document.getElementById('preview');
//       preview.src = reader.result;
//     }
//     reader.readAsDataURL(event.target.files[0]);
//   }

//   function goBack() {
//     window.location.href = 'index.html';
//   }

//   // Handle sign up form
//   document.getElementById('loginForm').addEventListener('submit', function(e) {
//     e.preventDefault();
//     const email = document.getElementById('email').value;
//     const password1 = document.getElementById('password1').value;
//     const password2 = document.getElementById('password2').value;

//     if (password1 !== password2) {
//       alert('Passwords do not match!');
//       return;
//     }

//     // Save to localStorage
//     localStorage.setItem('userEmail', email);
//     localStorage.setItem('userPassword', password1);

//     alert('Sign Up successful! Redirecting to login page...');
//     window.location.href = 'login form.html';
//   });
 
//     function previewImage(event) {
//       const reader = new FileReader();
//       reader.onload = function () {
//         const preview = document.getElementById('preview');
//         preview.src = reader.result;
//       }
//       reader.readAsDataURL(event.target.files[0]);
//     }

//     document.getElementById('loginForm').addEventListener('submit', function(e) {
//       e.preventDefault();
//       window.location.href = 'login form.html';
//     });

//     function goBack() {
//       window.location.href = 'index.html';
//     }
 