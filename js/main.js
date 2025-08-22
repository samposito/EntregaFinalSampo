const historialCotizaciones = [];

// Eventos
document.addEventListener("DOMContentLoaded", () => {
  fetch("data/seguros.json")
    .then(res => res.json())
    .then(data => {
      cargarSelects(data);
    });
});

document.getElementById("formCotizador").addEventListener("submit", function (e) {
  e.preventDefault();

  const marca = document.getElementById("marca").value;
  const anio = parseInt(document.getElementById("anio").value);
  const edad = parseInt(document.getElementById("edad").value);
  const cobertura = document.getElementById("cobertura").value;

  fetch("data/seguros.json")
    .then(res => res.json())
    .then(data => {
      const marcaData = data.find(m => m.marca === marca);
      const modelo = marcaData.modelos.find(m => m.año === anio);
      const precioFinal = calcularPrecio(modelo.precioBase, edad, cobertura);

      const cotizacion = new Cotizacion("Usuario", marca, anio, cobertura, precioFinal);
      historialCotizaciones.push(cotizacion);
      localStorage.setItem("historial", JSON.stringify(historialCotizaciones));

      mostrarResultado(cotizacion);
    });
});

function cargarSelects(data) {
  const marcaSelect = document.getElementById("marca");
  const anioSelect = document.getElementById("anio");

  data.forEach(marca => {
    let opt = document.createElement("option");
    opt.value = marca.marca;
    opt.textContent = marca.marca;
    marcaSelect.appendChild(opt);
  });

  const años = [...new Set(data.flatMap(m => m.modelos.map(mod => mod.año)))];
  años.sort((a, b) => b - a).forEach(anio => {
    let opt = document.createElement("option");
    opt.value = anio;
    opt.textContent = anio;
    anioSelect.appendChild(opt);
  });
}

function mostrarResultado(cotizacion) {
  const resultado = document.getElementById("resultadoCotizacion");
  resultado.innerHTML = `
    <div class="card">
      <h3>Cotización generada</h3>
      <p>Marca: ${cotizacion.marca}</p>
      <p>Año: ${cotizacion.año}</p>
      <p>Cobertura: ${cotizacion.cobertura}</p>
      <p><strong>Precio final: $${cotizacion.precioFinal}</strong></p>
    </div>
  `;
  Toastify({
    text: "Cotización exitosa",
    duration: 3000,
    gravity: "top",
    position: "right",
    style: { background: "#4caf50" }
  }).showToast();
}