// js/menu.js — Menu hambúrguer da navbar (mobile)

const botaoMenu = document.querySelector(".nav-toggle");
const menuPrincipal = document.getElementById("menu-principal");

if (botaoMenu && menuPrincipal) {
    botaoMenu.addEventListener("click", () => {
        const aberto = menuPrincipal.classList.toggle("aberto");
        botaoMenu.setAttribute("aria-expanded", aberto);
    });
}
 