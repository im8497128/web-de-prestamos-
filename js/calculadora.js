const form = document.getElementById("calc-form");
const resultado = document.getElementById("calc-resultado");
const pesos = new Intl.NumberFormat("es-DO", { style: "currency", currency: "DOP" });

// Cuota fija: interés sobre saldo, tasa mensual = anual / 12
function calcularCuota(monto, tasaAnual, meses) {
  const i = tasaAnual / 100 / 12;
  return (monto * i) / (1 - Math.pow(1 + i, -meses));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const tasa = Number(document.getElementById("calc-tipo").value);
  const monto = Number(document.getElementById("calc-monto").value);
  const meses = Number(document.getElementById("calc-plazo").value);

  if (monto < 5000 || monto > 500000) {
    resultado.innerHTML = '<p class="calc-error">Escribe un monto entre RD$5,000 y RD$500,000.</p>';
    return;
  }
  if (!Number.isInteger(meses) || meses < 6 || meses > 36) {
    resultado.innerHTML = '<p class="calc-error">Escribe un plazo entre 6 y 36 meses, sin decimales.</p>';
    return;
  }

  const cuota = calcularCuota(monto, tasa, meses);
  const total = cuota * meses;
  resultado.innerHTML = `
    <div class="calc-caja">
      Cuota mensual
      <strong class="calc-cuota">${pesos.format(cuota)}</strong>
      Total a pagar: ${pesos.format(total)}<br>
      Intereses: ${pesos.format(total - monto)}
    </div>`;
});
