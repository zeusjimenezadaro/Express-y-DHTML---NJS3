const output = document.getElementById("output");

const templates = {
  card: `
    <div class="panel">
      <h2>Tarjeta dinamica</h2>
      <p class="small">Creada con innerHTML por evento click.</p>
    </div>
  `,
  list: `
    <div class="panel">
      <h2>Lista de elementos</h2>
      <ul>
        <li>Elemento A</li>
        <li>Elemento B</li>
        <li>Elemento C</li>
      </ul>
    </div>
  `,
  aviso: `
    <div class="panel" style="border-color:#f59e0b;background:#fffbeb;">
      <h2>Aviso</h2>
      <p class="small">Objeto agregado con innerHTML.</p>
    </div>
  `,
};

document.querySelectorAll("button[data-kind]").forEach((btn) => {
  btn.addEventListener("click", () => {
    output.innerHTML += templates[btn.dataset.kind];
  });
});
