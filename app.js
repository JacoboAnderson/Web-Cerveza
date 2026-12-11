const contenido = [
  // FRASES (CON GIRO, IRONÍA Y PROFECÍAS DE NOCHE)
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "¡VALE OTRA BIRRA!", texto: "Naaa mentira, mirá si te vamos a regalar una birra. Andá a buscarla y pagala vos." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "PRONÓSTICO DE LA NOCHE", texto: "Hoy es tu noche de suerte... o al menos de buenas anécdotas para contar después." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "LECTURA DE LATA", texto: "Esta cerveza dice que hoy vas a terminar mandando un mensaje que mañana te va a dar vergüenza. ¡Salud!" },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "PROMESA CUMPLIDA", texto: "Ganaste una ronda gratis... en tu imaginación. La realidad dice que te toca poner plata." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "CLÁSICO DE PREVIA", texto: "'Yo hoy tomo dos y me voy temprano' — dicho por alguien que ya está pensando en la próxima tanda." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "CONSEJO NO SOLICITADO", texto: "Si estás dudando si mandar ese mensaje, tomá otro trago. Tampoco es que vaya a mejorar con agua." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "VEREDICTO DEL FIN DEL MUNDO", texto: "En Ushuaia el frío avisa, pero esta birra no se hace cargo de lo que decidas después de la tercera." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "MODO CONFIANZA", texto: "Hoy tenés carisma de sobra y criterio dudoso. Combinación peligrosa, disfrutala." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "LEY DE LA MESA", texto: "El que dice 'yo no estoy en pedo' suele ser el primero en perder el hilo de la charla." },
  { tipo: "frase", etiqueta: "FRASE 9410", titulo: "CIERRE DE NOCHE", texto: "A las tres de la mañana todos los planes parecen brillantes y todos los kebabs/panchos parecen necesarios." },

  // MINIJUEGOS
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "CATEGORÍAS AL TOQUE", texto: "El que escaneó tira un tema (lugares de Tierra del Fuego, bandas, autos, comidas). En ronda dicen uno sin repetir. El que duda más de 3 segundos, toma." },
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "YO NUNCA (EDICIÓN SUR)", texto: "El dueño de esta lata dice un 'Yo nunca...' real. Todos los que sí lo hicieron toman un trago." },
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "EL MEDUSA", texto: "Todos miran hacia abajo. A la cuenta de tres miran a alguien de la ronda. Si dos cruzan miradas, gritan y toman." },
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "CADENA DE PALABRAS", texto: "Cada uno dice una palabra conectada con la anterior (ej: Lenga -> Fuego -> Asado). Quien repita o corte la lógica, toma." },
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "LA LATA INVISIBLE", texto: "Pasás la ronda diciendo a quién le toca tomar el próximo trago. Si repetís a alguien ya elegido en la vuelta, tomás vos." },
  { tipo: "juego", etiqueta: "MINIJUEGO", titulo: "VERDADERO O HUMO", texto: "Contá una anécdota tuya. El resto vota si es real o inventada. Los que le pifien a la mayoría, toman." },

  // RETOS
  { tipo: "reto", etiqueta: "RETO", titulo: "DUELO DE MIRADAS", texto: "Elegí a alguien de la mesa. El primero que se ríe o parpadea toma." },
  { tipo: "reto", etiqueta: "RETO", titulo: "BRINDIS CONTRA RELOJ", texto: "Abrí el panel MÁS, usá el reloj de 10s y armá un brindis. Si convence a la mesa antes del tiempo, toman todos; si no, tomás vos." },
  { tipo: "reto", etiqueta: "RETO", titulo: "CONFESIÓN O TRAGO", texto: "Contá la peor excusa que metiste para no salir o tomate un buen trago de una." },
  { tipo: "reto", etiqueta: "RETO", titulo: "LOCUTOR DEL CANAL", texto: "Relatá durante 15 segundos lo que está pasando en la mesa como si fuera un documental de naturaleza." },
  { tipo: "reto", etiqueta: "RETO", titulo: "SIN VOLVER A MIRAR", texto: "Elegí a alguien de enfrente: durante las próximas dos rondas no podés mirarlo a los ojos cuando hable. Si te enganchan, tomás." },

  // OTRAS COSAS
  { tipo: "otra", etiqueta: "OTRA COSA", titulo: "CONSEJO DE PREVIA", texto: "Tomá agua entre rondas y no arranques con el estómago vacío si querés aguantar la noche entera." },
  { tipo: "otra", etiqueta: "OTRA COSA", titulo: "DATO RÁPIDO", texto: "Ushuaia está ubicada alrededor de los 54°48' de latitud sur, convirtiéndola en una de las ciudades más australes del planeta." },
  { tipo: "otra", etiqueta: "OTRA COSA", titulo: "CÓDIGO DE GRUPO", texto: "Regla no escrita: si alguien se queda sin birra y hay tanda nueva, se consulta antes de abrir la última." },
  { tipo: "otra", etiqueta: "OTRA COSA", titulo: "MODO NOCHE", texto: "Si el grupo ya está encendido, usá el botón MÁS para sortear reglas de ronda o calcular cuántas latas faltan." }
];

const reglasRonda = [
  "MANO IZQUIERDA: Por 10 minutos solo se toma con la mano izquierda.",
  "SIN SÍ NI NO: Durante dos rondas nadie puede decir 'sí' ni 'no'. El que cae toma.",
  "SIN APODOS: Prohibido llamar a alguien por su apodo durante una ronda.",
  "BRINDIS FORMAL: Antes de cada trago hay que chocar y decir 'Salud 9410' en voz alta.",
  "CERO CELULAR EN MESA: El primero que agarre el celular sin permiso de la ronda toma un trago."
];

const excusas = [
  "Me está fallando el termotanque y tengo que revisar antes de que se inunde.",
  "Mañana temprano tengo que hacer un trámite que no se puede mover.",
  "Me duele un poco la cabeza, prefiero pasar este trago.",
  "Quedé en avisar cuando salga y ya se me hizo tarde.",
  "Estoy cuidando el ritmo para no quedar nocaut antes de las dos."
];

const badgeEl = document.getElementById("badge");
const counterEl = document.getElementById("counter");
const titleEl = document.getElementById("card-title");
const textEl = document.getElementById("card-text");
const btnRandom = document.getElementById("btn-random");
const btnMore = document.getElementById("btn-more");
const morePanel = document.getElementById("more-panel");

const btnExtrasToggle = document.getElementById("btn-extras-toggle");
const extrasBox = document.getElementById("extras-box");

const btnRule = document.getElementById("btn-rule");
const ruleDisplay = document.getElementById("rule-display");
const btnTimer = document.getElementById("btn-timer");
const timerDisplay = document.getElementById("timer-display");

const calcPeople = document.getElementById("calc-people");
const calcHours = document.getElementById("calc-hours");
const btnCalc = document.getElementById("btn-calc");
const calcResult = document.getElementById("calc-result");

const btnExcuse = document.getElementById("btn-excuse");
const excuseDisplay = document.getElementById("excuse-display");

let ultimoIndice = -1;
let intervaloTimer = null;

function renderizarItem(item, indexGlobal) {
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
  window.scrollTo({ top: 0, behavior: "smooth" });
}

btnMore.addEventListener("click", () => {
  const estaOculto = morePanel.classList.contains("hidden");
  morePanel.classList.toggle("hidden", !estaOculto);
  btnMore.classList.toggle("active", estaOculto);
  btnMore.setAttribute("aria-expanded", String(estaOculto));
  if (!estaOculto) {
    extrasBox.classList.add("hidden");
  }
});

btnExtrasToggle.addEventListener("click", () => {
  extrasBox.classList.toggle("hidden");
});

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

btnCalc.addEventListener("click", () => {
  const personas = Math.max(1, parseInt(calcPeople.value, 10) || 1);
  const horas = Math.max(1, parseInt(calcHours.value, 10) || 1);
  const latasEstimadas = Math.ceil(personas * horas * 1.5);
  calcResult.textContent = `Estimado sugerido: ${latasEstimadas} latas (473 ml) para ${personas} personas durante ${horas} h.`;
});

btnExcuse.addEventListener("click", () => {
  const idx = Math.floor(Math.random() * excusas.length);
  excuseDisplay.textContent = excusas[idx];
});

// Siempre arranca con una frase aleatoria
window.addEventListener("DOMContentLoaded", () => mostrarAleatorio("frase"));

// El botón principal sigue sorteando entre todo el contenido
btnRandom.addEventListener("click", () => mostrarAleatorio());
