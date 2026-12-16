// ===== 1. FILTRO DE BÚSQUEDA =====
// Para qué sirve: al escribir en el buscador, solo se ven las tarjetas que contienen ese texto.
// Si quiero cambiar: qué se busca → textContent · cuándo actúa → 'input'

const buscador = document.querySelector('#buscador');
const tarjetas = document.querySelectorAll('.tarjeta');

buscador.addEventListener('input', () => {
    const texto = buscador.value.toLowerCase();
    tarjetas.forEach((tarjeta) => {
        const contenido = tarjeta.textContent.toLowerCase();
        tarjeta.hidden = !contenido.includes(texto);
    });
});

// ===== 2. DESPLEGABLE DEL MENÚ =====
// Para qué sirve: en el móvil, el botón Menú abre y cierra el menú.
// Si quiero cambiar: qué se abre → #menu · qué lo abre → #boton-menu

const botonMenu = document.querySelector('#boton-menu');
const menu = document.querySelector('#menu');

botonMenu.addEventListener('click', () => {
    menu.classList.toggle('abierto');
});

// ===== 3. MODO OSCURO =====
// Para qué sirve: el botón 🌙 cambia la página entre colores claros y oscuros.
// Si quiero cambiar: qué botón → #boton-oscuro · qué clase → 'oscuro' (colores en el CSS, sección 10)

const botonOscuro = document.querySelector('#boton-oscuro');

botonOscuro.addEventListener('click', () => {
    document.body.classList.toggle('oscuro');
});