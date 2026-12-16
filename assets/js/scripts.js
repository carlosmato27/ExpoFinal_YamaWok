const navMenuToggle = document.querySelector(".nav-menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// Detecta cuando se hace click en el botón hamburguesa
navMenuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
} 
);