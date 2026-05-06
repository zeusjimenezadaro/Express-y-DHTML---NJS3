function goTo(page) {
  window.location.href = page;
}

document.getElementById("btn1").addEventListener("click", () => {
  goTo("/pagina-1.html");
});

document.getElementById("btn2").addEventListener("dblclick", () => {
  goTo("/pagina-2.html");
});

document.getElementById("btn3").addEventListener("mouseover", () => {
  goTo("/pagina-3.html");
});

document.getElementById("btn4").addEventListener("mousedown", () => {
  goTo("/pagina-4.html");
});

document.getElementById("btn5").addEventListener("contextmenu", (event) => {
  event.preventDefault();
  goTo("/pagina-5.html");
});
