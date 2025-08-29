// Navbar toggle
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  navbar.classList.toggle("active");
  menuIcon.classList.toggle("bx-x");
};

// Typing Effect
const typingText = document.querySelector(".typing-text");
const roles = ["Web Developer", "Cricketer", "Cinematographer", "Gamer"];
let i = 0, j = 0, currentRole = "", isDeleting = false;

function typeEffect() {
  currentRole = roles[i];
  typingText.textContent = isDeleting
    ? currentRole.substring(0, j--)
    : currentRole.substring(0, j++);

  if (!isDeleting && j === currentRole.length + 1) {
    isDeleting = true;
    setTimeout(typeEffect, 1500);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % roles.length;
    setTimeout(typeEffect, 300);
  } else {
    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
}
typeEffect();
