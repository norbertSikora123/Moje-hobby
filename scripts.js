const menu = document.querySelector(".nav-menu");
const icon = document.querySelector(".menu-icon");

if (menu && icon) {
  icon.addEventListener("click", () => {
    menu.classList.toggle("menu-active");
  });
}
