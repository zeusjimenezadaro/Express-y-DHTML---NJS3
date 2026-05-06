const zona = document.getElementById("zona");
const images = [
  "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=900&q=80",
];

let imageIndex = 0;
let sizeLarge = false;

function getOrCreateTitle() {
  let h1 = document.getElementById("tituloDom");
  if (!h1) {
    h1 = document.createElement("h1");
    h1.id = "tituloDom";
    h1.textContent = "Hola DOM";
    zona.appendChild(h1);
  }
  return h1;
}

document.getElementById("addH1").addEventListener("click", () => {
  const h1 = getOrCreateTitle();
  h1.textContent = h1.textContent === "Hola DOM" ? "Chau DOM" : "Hola DOM";
});

document.getElementById("changeText").addEventListener("click", () => {
  const h1 = getOrCreateTitle();
  h1.textContent = h1.textContent === "Chau DOM" ? "Hola DOM" : "Chau DOM";
});

document.getElementById("changeColor").addEventListener("click", () => {
  const h1 = getOrCreateTitle();
  h1.style.color = h1.style.color === "crimson" ? "#0f766e" : "crimson";
});

document.getElementById("addImage").addEventListener("click", () => {
  const current = document.getElementById("imgDom");

  if (current) {
    current.remove();
    return;
  }

  const img = document.createElement("img");
  img.id = "imgDom";
  img.className = "dynamic";
  img.src = images[imageIndex];
  img.alt = "Imagen dinamica";
  img.style.width = sizeLarge ? "420px" : "280px";
  zona.appendChild(img);
});

document.getElementById("changeImage").addEventListener("click", () => {
  const img = document.getElementById("imgDom");
  if (!img) return;
  imageIndex = (imageIndex + 1) % images.length;
  img.src = images[imageIndex];
});

document.getElementById("resizeImage").addEventListener("click", () => {
  const img = document.getElementById("imgDom");
  if (!img) return;
  sizeLarge = !sizeLarge;
  img.style.width = sizeLarge ? "420px" : "280px";
});
