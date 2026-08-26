const intro = document.getElementById("intro");
const heartScreen = document.getElementById("heartScreen");
const treeScreen = document.getElementById("treeScreen");
const startButton = document.getElementById("startButton");
const heartButton = document.getElementById("heartButton");
const fallingHeart = document.getElementById("fallingHeart");
const tree = document.getElementById("tree");
const message = document.getElementById("message");
const leaves = document.getElementById("leaves");

let finished = false;

function createFallingLeaves() {
  leaves.innerHTML = "";

  // Hojas que nacen desde distintas zonas de la copa.
  for (let i = 0; i < 34; i++) {
    const leaf = document.createElement("span");
    leaf.className = "falling-leaf";

    const left = 36 + Math.random() * 47;
    const top = 9 + Math.random() * 33;
    const duration = 3.8 + Math.random() * 4.5;
    const delay = Math.random() * 5.5;

    leaf.style.setProperty("--left", `${left}%`);
    leaf.style.setProperty("--top", `${top}%`);
    leaf.style.setProperty("--duration", `${duration}s`);
    leaf.style.setProperty("--delay", `${delay}s`);

    leaves.appendChild(leaf);
  }
}

function showScreen(element) {
  intro.classList.add("hidden");
  heartScreen.classList.add("hidden");
  treeScreen.classList.add("hidden");
  element.classList.remove("hidden");
}

startButton.addEventListener("click", () => {
  showScreen(heartScreen);
});

heartButton.addEventListener("click", () => {
  if (finished) return;
  finished = true;

  // Cambiamos a la escena del árbol y colocamos el corazón en el centro.
  showScreen(treeScreen);

  fallingHeart.classList.remove("drop");
  void fallingHeart.offsetWidth;
  fallingHeart.classList.add("drop");

  // El árbol comienza a crecer mientras el corazón cae.
  setTimeout(() => {
    tree.classList.add("grow");
  }, 650);

  // Las hojas comienzan a caer después de que la copa aparece.
  setTimeout(() => {
    createFallingLeaves();
  }, 2400);

  // El mensaje aparece suavemente después de la animación principal.
  setTimeout(() => {
    message.classList.add("show");
  }, 3600);
});

// Evita que la página se desplace con gestos/táctil.
document.addEventListener("touchmove", (event) => {
  event.preventDefault();
}, { passive: false });
