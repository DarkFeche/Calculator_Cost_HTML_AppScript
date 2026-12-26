function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Calculadora de Combustible')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Conector futuro para API oficial de E95 simple en Portugal.
// Devuelve null mientras la carga sea manual.
function obtenerPrecioE95() {
  return null;
}