const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = document.getElementById("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtn.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

scrollReveal().reveal(".container-left h1", {
  ...scrollRevealOption,
});
scrollReveal().reveal(".container-left .continer-btn", {
  ...scrollRevealOption,
  delay: 500,
});

scrollReveal().reveal(".container-right h4", {
  ...scrollRevealOption,
  delay: 2000,
});
scrollReveal().reveal(".container-right h2", {
  ...scrollRevealOption,
  delay: 2500,
});
scrollReveal().reveal(".container-right h3", {
  ...scrollRevealOption,
  delay: 3000,
});
scrollReveal().reveal(".container-right p", {
  ...scrollRevealOption,
  delay: 3500,
});

scrollReveal().reveal(".container-right .tent-1", {
  duration: 1000,
  delay: 3500,
});
scrollReveal().reveal(".container-right .tent-2", {
  duration: 1000,
  delay: 3500,
});

scrollReveal().reveal(".location", {
  ...scrollRevealOption,
  origin: "left",
  delay: 3500,
});
scrollReveal().reveal(".social span", {
  ...scrollRevealOption,
  origin: "top",
  delay: 5500,
  interval: 500,
});
