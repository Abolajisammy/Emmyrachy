// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Dynamic Year in Footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Set Minimum Booking Date to Today
const dateInput = document.getElementById("date");
if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
}

// Before & After Image Sliders
document.querySelectorAll("[data-slider]").forEach((slider) => {
  const range = slider.querySelector(".ba-range");
  const beforeWrap = slider.querySelector(".ba-before-wrap");
  const handle = slider.querySelector(".ba-handle");

  const updateSlider = (value) => {
    beforeWrap.style.width = `${value}%`;
    handle.style.left = `${value}%`;
  };

  range.addEventListener("input", (e) => updateSlider(e.target.value));
  updateSlider(range.value);
});

// Booking Form Submission Handler
const bookingForm = document.getElementById("bookingForm");
const formStatus = document.getElementById("formStatus");

if (bookingForm && formStatus) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const discount = document.getElementById("newCustomer").checked;

    formStatus.className = "form-status success";
    formStatus.textContent =
      `Thank you, ${name}! Your request for ${service} on ${date} (${time}) has been received` +
      (discount ? " with your 10% new-customer discount noted." : ".") +
      " We will reach out shortly to confirm.";

    // Note: To send submissions straight to emmyrachy@gmail.com,
    // add a Formspree action URL to <form id="bookingForm" action="https://formspree.io/f/YOUR_ID" method="POST">
    // and remove e.preventDefault().
    bookingForm.reset();
  });
}