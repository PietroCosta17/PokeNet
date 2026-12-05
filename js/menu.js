/* js/menu.js — Menu hambúrguer da navbar (mobile) */
document.addEventListener('DOMContentLoaded', () => {
  const botao = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu-principal');
  if (!botao || !menu) return;

  botao.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', String(aberto));
  });
});
