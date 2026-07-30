const botaoMenu = document.querySelector("#botao-menu");
const menu = document.querySelector("#menu");
const linksMenu = document.querySelectorAll("#menu a");
const anoAtual = document.querySelector("#ano-atual");

function alternarMenu() {
    const menuEstaAberto = menu.classList.toggle("ativo");

    botaoMenu.setAttribute("aria-expanded", String(menuEstaAberto));
    botaoMenu.textContent = menuEstaAberto ? "✕" : "☰";

    document.body.classList.toggle("menu-aberto", menuEstaAberto);
}

function fecharMenu() {
    menu.classList.remove("ativo");
    document.body.classList.remove("menu-aberto");

    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.textContent = "☰";
}

botaoMenu.addEventListener("click", alternarMenu);

linksMenu.forEach((link) => {
    link.addEventListener("click", fecharMenu);
});

anoAtual.textContent = new Date().getFullYear();
