const contenido = [
  // FRASES
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "PRONÓSTICO DEL FIN DEL MUNDO", texto: "En Ushuaia podés tener cuatro estaciones en una tarde, pero el estado ideal siempre es birra fría." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "CÓDIGO POSTAL", texto: "9410: donde termina la Ruta 3 y empieza la verdadera previa." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "VERDAD DE BARRA", texto: "El que trajo las latas tiene inmunidad diplomática por los próximos 20 minutos." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "CLÁSICO FUEGUINO", texto: "'Hoy nos juntamos tranqui un rato' — las últimas palabras antes de ver amanecer." },

  // MINIJUEGOS
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "CATEGORÍAS AL TOQUE", texto: "El que escaneó tira un tema (ej: lugares de Tierra del Fuego, bandas, autos). En ronda dicen uno sin repetir. El que duda más de 3 segundos, toma." },
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "YO NUNCA (EDICIÓN SUR)", texto: "El dueño de esta lata dice un 'Yo nunca...' real. Todos los que sí lo hicieron toman un trago." },
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "EL MEDUSA", texto: "Todos miran hacia abajo. A la cuenta de tres miran a alguien de la ronda. Si dos cruzan miradas, gritan y toman." },

  // RETOS
  { tipo: "reto", etiqueta: "RETO", titulo: "DUELO DE MIRADAS", texto: "Elegí a alguien de la mesa. El primero que se ríe o parpadea toma." },
  { tipo: "reto", etiqueta: "RETO", titulo: "BRINDIS CONTRA RELOJ", texto: "Usá el reloj de 10 segundos acá abajo para armar un brindis. Si llegás a tiempo y convence, toman todos; si no, tomás vos." },
  { tipo: "reto", etiqueta: "RETO", titulo: "CONFESIÓN O TRAGO", texto: "Contá la peor excusa que metiste para no salir o tomate media lata de una." }
];

const reglasRonda = [
  "MANO IZQUIERDA: Por 10 minutos solo se toma con la mano izquierda.",
  "SIN SÍ NI NO: Durante dos rondas nadie puede decir 'sí' ni 'no'. El que cae toma.",
  "SIN APODOS: Prohibido llamar a alguien por su apodo durante una ronda.",
  "BRINDIS FORMAL: Antes de cada trago hay que chocar y decir 'Salud' en voz alta."
];

const badgeEl = document.getElementById("badge");
const counterEl = document.getElementById("counter");
const titleEl = document.getElementById("card-title");
const textEl = document.getElementById("card-text");
const btnRandom = document.getElementById("btn-random");
const extrasBox = document.getElementById("extras-box");

const btnRule = document.getElementById("btn-rule");
const ruleDisplay = document.getElementById("rule-display");
const btnTimer = document.getElementById("btn-timer");
const timerDisplay = document.getElementById("timer-display");

let ultimoIndice = -1;
let intervaloTimer = null;

function renderizarItem(item, indexGlobal) {
  extrasBox.classList.add("hidden");
  badgeEl.textContent = item.etiqueta;
  counterEl.textContent = `#${String(indexGlobal + 1).padStart(2, '0')}`;
  titleEl.textContent = item.titulo;
  textEl.textContent = item.texto;
}

function mostrarAleatorio(filtroTipo = null) {
  const pool = filtroTipo
    ? contenido.filter(item => item.tipo === filtroTipo)
    : contenido;

  let indice;
  do {
    indice = Math.floor(Math.random() * pool.length);
  } while (pool.length > 1 && contenido.indexOf(pool[indice]) === ultimoIndice);

  const itemElegido = pool[indice];
  ultimoIndice = contenido.indexOf(itemElegido);
  renderizarItem(itemElegido, ultimoIndice);
}

function mostrarCategoria(tipo) {
  mostrarAleatorio(tipo);
}

function mostrarExtra() {
  extrasBox.classList.toggle("hidden");
}

btnRule.addEventListener("click", () => {
  const idx = Math.floor(Math.random() * reglasRonda.length);
  ruleDisplay.textContent = reglasRonda[idx];
});

btnTimer.addEventListener("click", () => {
  if (intervaloTimer) {
    clearInterval(intervaloTimer);
    intervaloTimer = null;
  }
  let restante = 10.0;
  timerDisplay.textContent = "10.0s";
  btnTimer.textContent = "REINICIAR 10s";

  intervaloTimer = setInterval(() => {
    restante = Math.max(0, restante - 0.1);
    timerDisplay.textContent = `${restante.toFixed(1)}s`;
    if (restante <= 0) {
      clearInterval(intervaloTimer);
      intervaloTimer = null;
      timerDisplay.textContent = "¡TIEMPO!";
      btnTimer.textContent = "INICIAR 10s";
    }
  }, 100);
});

window.addEventListener("DOMContentLoaded", () => mostrarAleatorio());
btnRandom.addEventListener("click", () => mostrarAleatorio());