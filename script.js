document.documentElement.classList.add("js");
const elementos = document.querySelectorAll(".revelar");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            observador.unobserve(entrada.target);
        }

    });

}, { threshold: 0.2 });
elementos.forEach((elemento) => {
    observador.observe(elemento);
});
const botonMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const iconoMenu = botonMenu.querySelector("i");
const enlacesMenu = menu.querySelectorAll("a");
botonMenu.addEventListener("click", () => {
    menu.classList.toggle("activo");
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", "Abrir menú");
    iconoMenu.classList.toggle("fa-bars");
    iconoMenu.classList.toggle("fa-xmark");
    const abierto = menu.classList.contains("activo");

    botonMenu.setAttribute("aria-expanded", abierto);
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    enlacesMenu.forEach((enlace) => {
        enlace.addEventListener("click", () => {
            menu.classList.remove("activo");
            iconoMenu.classList.remove("fa-xmark");
            iconoMenu.classList.add("fa-bars");
        });
    });
});