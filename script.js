const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});



const track = document.querySelector('.slide-track');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;

function updateSlide() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlide();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide();
});



document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const departure = document.getElementById("departure").value;
  const returnLoc = document.getElementById("return").value;
  const pickup = document.getElementById("pickup").value;
  const returnDate = document.getElementById("returnDate").value;

  alert(`Searching for trips from ${departure} to ${returnLoc}\nPickup: ${pickup}\nReturn: ${returnDate}`);
});