const scene = document.querySelector(".scene");
const plantTrigger = document.querySelector("#plantTrigger");

const typingState = new WeakMap();

function growScene() {
  scene.classList.add("grown");
}

function typeInside(node) {
  const card = node.querySelector(".type-card");
  const text = `${node.dataset.title}\n${node.dataset.text}`;
  window.clearInterval(typingState.get(node));
  card.textContent = "";

  let index = 0;
  const timer = window.setInterval(() => {
    card.textContent += text[index] || "";
    index += 1;
    if (index > text.length) window.clearInterval(timer);
  }, 30);
  typingState.set(node, timer);
}

function clearTyping(node) {
  window.clearInterval(typingState.get(node));
}

plantTrigger.addEventListener("click", growScene);
plantTrigger.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    growScene();
  }
});

document.querySelectorAll(".node").forEach((node) => {
  node.addEventListener("mouseenter", () => typeInside(node));
  node.addEventListener("focus", () => typeInside(node));
  node.addEventListener("mouseleave", () => clearTyping(node));
  node.addEventListener("blur", () => clearTyping(node));
});
