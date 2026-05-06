const form = document.getElementById("registroForm");
const output = document.getElementById("output");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const intereses = Array.from(
    document.querySelectorAll("input[name='intereses']:checked")
  ).map((i) => i.value);

  output.innerHTML = `
    <p><strong>Nombre:</strong> ${data.get("nombre")}</p>
    <p><strong>Edad:</strong> ${data.get("edad")}</p>
    <p><strong>Email:</strong> ${data.get("email")}</p>
    <p><strong>Pais:</strong> ${data.get("pais")}</p>
    <p><strong>Genero:</strong> ${data.get("genero")}</p>
    <p><strong>Intereses:</strong> ${intereses.length ? intereses.join(", ") : "Ninguno"}</p>
  `;
});
