const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("hidden");

  menuToggle.children[0].setAttribute("src", isOpen ? "./assets/images/icon-menu.svg" : "./assets/images/icon-menu-close.svg");
  menuToggle.children[0].setAttribute("alt", isOpen ? "Abrir menu" : "Fechar menu");
  menuToggle.setAttribute("aria-expanded", !isOpen);
});