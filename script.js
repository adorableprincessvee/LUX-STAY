// MOBILE MENU
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});


// DARK MODE
const darkToggle = document.getElementById("darkToggle");

darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const icon = darkToggle.querySelector("i");
    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");
});


// LOGIN MODAL
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

loginBtn.addEventListener("click", () => {
    loginModal.classList.add("active");
});

closeLogin.addEventListener("click", () => {
    loginModal.classList.remove("active");
});

loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove("active");
    }
});

const passwordInput = document.getElementById("passwordInput");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }
});

const signupModal = document.getElementById("signupModal");
const openSignup = document.getElementById("openSignup");
const closeSignup = document.getElementById("closeSignup");
const backToLogin = document.getElementById("backToLogin");

openSignup.addEventListener("click", (e) => {
    e.preventDefault();
    loginModal.classList.remove("active");
    signupModal.classList.add("active");
});

closeSignup.addEventListener("click", () => {
    signupModal.classList.remove("active");
});

backToLogin.addEventListener("click", (e) => {
    e.preventDefault();
    signupModal.classList.remove("active");
    loginModal.classList.add("active");
});

signupModal.addEventListener("click", (e) => {
    if (e.target === signupModal) {
        signupModal.classList.remove("active");
    }
});

const signupPassword = document.getElementById("signupPassword");
const toggleSignupPassword = document.getElementById("toggleSignupPassword");

toggleSignupPassword.addEventListener("click", () => {
    if (signupPassword.type === "password") {
        signupPassword.type = "text";
        toggleSignupPassword.textContent = "Hide";
    } else {
        signupPassword.type = "password";
        toggleSignupPassword.textContent = "Show";
    }
});

const signupForm = document.getElementById("signupForm");
const signupName = document.getElementById("signupName");
const userName = document.getElementById("userName");

// Handle sign up
signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = signupName.value;

    signupModal.classList.remove("active");

    loginBtn.style.display = "none";
    userName.style.display = "inline";
    userName.textContent = `Welcome, ${name}`;

    alert("Account created successfully. You are now logged in.");
});

// BOOKING
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(e){
    e.preventDefault();

    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const guests = document.getElementById("guests").value;
    const room = document.getElementById("room").value;

    if (new Date(checkin) >= new Date(checkout)) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    alert(`Booking Successful!\n\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nGuests: ${guests}\nRoom Type: ${room}`);
});


// SCROLL ANIMATION
const items=document.querySelectorAll(".animate");
window.addEventListener("scroll",()=>{
  items.forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight-100){
      el.classList.add("show");
    }
  });
});
