// Dropdown toggle
const dropdownBtns = document.querySelectorAll(".dropdown-btn");

dropdownBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const dropdown = btn.nextElementSibling;
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
  });
});

// Reservation form
const form = document.getElementById("reservationForm");
const successMsg = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  successMsg.style.display = "block";
  form.reset();
});
