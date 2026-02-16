// MENU BURGER
const burger = document.getElementById("burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  burger.classList.toggle("open");
});

// FERMER MENU AU CLIC
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// MODAL
function openModal(imgSrc, text) {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modal-img").src = imgSrc;
  document.getElementById("modal-text").innerText = text;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlide() {
  slides.forEach(slide => slide.style.display = "none");
  index++;
  if (index > slides.length) {
    index = 1;
  }
  slides[index - 1].style.display = "block";
}

// Affiche la première image
showSlide();

// Change d’image toutes les 3 secondes
setInterval(showSlide, 3000);
