const solicitud = document.getElementById("sol-form");

// El navegador valida los campos; aquí solo se muestra la confirmación
solicitud.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("sol-mensaje").textContent =
    "Solicitud simulada correctamente. No se envió ningún dato.";
  solicitud.reset();
});
