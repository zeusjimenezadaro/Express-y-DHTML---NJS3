const output = document.getElementById("output");
const resultado = document.getElementById("resultado");
const addChildBtn = document.getElementById("addChild");
const countChildBtn = document.getElementById("countChild");

let childNumber = output.children.length + 1;

addChildBtn.addEventListener("click", () => {
  const child = document.createElement("div");
  child.className = "event-card";
  child.textContent = `Hijo dinamico ${childNumber++}`;
  output.appendChild(child);
});

countChildBtn.addEventListener("click", () => {
  resultado.textContent = `Cantidad de hijos actuales: ${output.children.length}`;
});
