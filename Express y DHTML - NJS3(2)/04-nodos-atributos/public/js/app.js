function go(path) {
  window.location.href = path;
}

const go1 = document.getElementById("go1");
const go2 = document.getElementById("go2");
const go3 = document.getElementById("go3");
const go4 = document.getElementById("go4");
const go5 = document.getElementById("go5");

if (go1) go1.addEventListener("click", () => go("/componente-1.html"));
if (go2) go2.addEventListener("click", () => go("/componente-2.html"));
if (go3) go3.addEventListener("click", () => go("/componente-3.html"));
if (go4) go4.addEventListener("click", () => go("/componente-4.html"));
if (go5) go5.addEventListener("click", () => go("/componente-5.html"));

const volver = document.getElementById("volver");
if (volver) volver.addEventListener("click", () => go("/index.html"));

const estado = document.getElementById("estado");

const modBtn = document.getElementById("modBtn");
if (modBtn && estado) {
  modBtn.addEventListener("click", () => {
    const cmp = document.getElementById("cmpBtn");
    const changed = cmp.dataset.changed === "1";
    if (!changed) {
      cmp.setAttribute("title", "modificado");
      cmp.textContent = "BOTON MODIFICADO";
      cmp.classList.add("ghost");
      estado.textContent = "title: accion -> modificado";
      estado.className = "small status-ok";
      cmp.dataset.changed = "1";
    } else {
      cmp.setAttribute("title", "accion");
      cmp.textContent = "Boton dinamico";
      cmp.classList.remove("ghost");
      estado.textContent = "title: modificado -> accion";
      estado.className = "small status-reset";
      cmp.dataset.changed = "0";
    }
  });
}

const modInput = document.getElementById("modInput");
if (modInput && estado) {
  modInput.addEventListener("click", () => {
    const cmp = document.getElementById("cmpInput");
    const changed = cmp.dataset.changed === "1";
    if (!changed) {
      cmp.setAttribute("placeholder", "PLACEHOLDER MODIFICADO");
      cmp.style.borderColor = "#16a34a";
      cmp.style.background = "#f0fdf4";
      estado.textContent = "placeholder: Texto inicial -> PLACEHOLDER MODIFICADO";
      estado.className = "small status-ok";
      cmp.dataset.changed = "1";
    } else {
      cmp.setAttribute("placeholder", "Texto inicial");
      cmp.style.borderColor = "#becde1";
      cmp.style.background = "#ffffff";
      estado.textContent = "placeholder: PLACEHOLDER MODIFICADO -> Texto inicial";
      estado.className = "small status-reset";
      cmp.dataset.changed = "0";
    }
  });
}

const modImg = document.getElementById("modImg");
if (modImg && estado) {
  modImg.addEventListener("click", () => {
    const cmp = document.getElementById("cmpImg");
    const changed = cmp.dataset.changed === "1";
    if (!changed) {
      cmp.setAttribute("src", "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=700&q=80");
      cmp.setAttribute("alt", "Imagen 2");
      cmp.style.filter = "contrast(1.2) saturate(1.2)";
      estado.textContent = "alt: Imagen 1 -> Imagen 2";
      estado.className = "small status-ok";
      cmp.dataset.changed = "1";
    } else {
      cmp.setAttribute("src", "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=700&q=80");
      cmp.setAttribute("alt", "Imagen 1");
      cmp.style.filter = "none";
      estado.textContent = "alt: Imagen 2 -> Imagen 1";
      estado.className = "small status-reset";
      cmp.dataset.changed = "0";
    }
  });
}

const modDiv = document.getElementById("modDiv");
if (modDiv && estado) {
  modDiv.addEventListener("click", () => {
    const cmp = document.getElementById("cmpDiv");
    const changed = cmp.dataset.changed === "1";
    if (!changed) {
      cmp.setAttribute("class", "badge-mod");
      cmp.textContent = "ESTADO MODIFICADO";
      estado.textContent = "class: badge-default -> badge-mod";
      estado.className = "small status-ok";
      cmp.dataset.changed = "1";
    } else {
      cmp.setAttribute("class", "badge-default");
      cmp.textContent = "Estado inicial";
      estado.textContent = "class: badge-mod -> badge-default";
      estado.className = "small status-reset";
      cmp.dataset.changed = "0";
    }
  });
}

const modText = document.getElementById("modText");
if (modText && estado) {
  modText.addEventListener("click", () => {
    const cmp = document.getElementById("cmpText");
    const changed = cmp.dataset.changed === "1";
    if (!changed) {
      cmp.setAttribute("data-estado", "modificado");
      cmp.textContent = "TEXTO DINAMICO MODIFICADO";
      cmp.style.color = "#1d4ed8";
      cmp.style.fontWeight = "700";
      cmp.style.fontSize = "1.12rem";
      estado.textContent = "data-estado: (sin valor) -> modificado";
      estado.className = "small status-ok";
      cmp.dataset.changed = "1";
    } else {
      cmp.removeAttribute("data-estado");
      cmp.textContent = "Texto dinamico inicial";
      cmp.style.color = "";
      cmp.style.fontWeight = "";
      cmp.style.fontSize = "";
      estado.textContent = "data-estado: modificado -> (sin valor)";
      estado.className = "small status-reset";
      cmp.dataset.changed = "0";
    }
  });
}
