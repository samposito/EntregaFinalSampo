function Cotizacion(usuario, marca, año, cobertura, precioFinal) {
  this.usuario = usuario;
  this.marca = marca;
  this.año = año;
  this.cobertura = cobertura;
  this.precioFinal = precioFinal;
}

function calcularPrecio(base, edad, cobertura) {
  let precio = base;
  if (edad < 25) precio *= 1.2;
  if (cobertura === "completa") precio += 3000;
  if (cobertura === "premium") precio += 6000;
  return precio;
}