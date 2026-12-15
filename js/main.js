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