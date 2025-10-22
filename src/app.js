// lo había hecho primero con variables normales pero para qué si esto tiene un solo objetivo
const suits = [
  { name: "spade",   symbol: "♠", color: "black" },
  { name: "club",    symbol: "♣", color: "black" },
  { name: "heart",   symbol: "♥", color: "red"   },
  { name: "diamond", symbol: "♦", color: "red"   },
];
// lo mismo que arriba la verdad
const values = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
// Usamos una función flecha típica con el Math.ramdom 
const randIndex = arr => Math.floor(Math.random() * arr.length);

// Haciendo esto guardamos directamente el elemento para que no tenga que hacerlo en cada cambio (O esa fue mi lógica)

const card   = document.getElementById("card");
const topC   = document.getElementById("corner-top");
const center = document.getElementById("value");
const botC   = document.getElementById("corner-bottom");
const btn    = document.getElementById("new-card-btn");
const wIn    = document.getElementById("w");
const hIn    = document.getElementById("h");

// Ésta es la función de dibujo y le agregue el remove y add para que limpie colores y no haya problemas con el css y luego lo pinte bien
function drawRandomCard() {
  const suit  = suits[randIndex(suits)];
  const value = values[randIndex(values)];

  card.classList.remove("red", "black");
  card.classList.add(suit.color);
// Con esto me evito cualquier posible error con los simbolos
  const text = `${suit.symbol} ${value}`;
  topC.textContent = text;
  center.textContent = value;
  botC.textContent = text;
}

// Creo que esta no la habíamos visto pero ya la había usado en formularios tocando js en wp
function applySize() {
  const w = Number(wIn?.value) || 220;
  const h = Number(hIn?.value) || 320;
  card.style.width  = w + "px";
  card.style.height = h + "px";
}


drawRandomCard();
applySize();


btn?.addEventListener("click", drawRandomCard);
wIn?.addEventListener("input", applySize);
hIn?.addEventListener("input", applySize);

// Estuvo muy bueno ya me lo había hecho, en un tutorial de algo parecido pero tenías que generar el deck de cartas completo y hacía el recorrido de nombres y diferentes cartas hasta que quedaba uno