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

// ===== 4. API DEL TIEMPO =====
// Para qué sirve: pide a Open-Meteo la temperatura y el viento de Barcelona y los muestra; si falla, avisa.
// Si quiero cambiar: la ciudad → latitude y longitude · los datos → current=...

const tiempoEstado = document.querySelector('#tiempo-estado');

async function cargarTiempo() {
    try {
        const respuesta = await fetch('https://api.open-meteo.com/v1/forecast?latitude=41.39&longitude=2.17&current=temperature_2m,wind_speed_10m');
        if (!respuesta.ok) {
            throw new Error('Error del servidor');
        }
        const datos = await respuesta.json();
        const temperatura = datos.current.temperature_2m;
        const viento = datos.current.wind_speed_10m;
        tiempoEstado.textContent = 'Ahora en Barcelona: ' + temperatura + ' °C y viento de ' + viento + ' km/h.';
    } catch (error) {
        tiempoEstado.textContent = 'No se ha podido cargar el tiempo. Inténtalo más tarde.';
    }
}

cargarTiempo();