const botonNo = document.getElementById("no");
const botonSi = document.getElementById("si");
const respuesta = document.getElementById("respuesta");

botonNo.addEventListener("mouseover", () => {
  const x = Math.random() * 300;
  const y = Math.random() * 60;

  botonNo.style.left = x + "px";
  botonNo.style.top = y + "px";
});

botonSi.addEventListener("click", () => {
  respuesta.classList.remove("oculto");
  botonSi.style.display = "none";
  botonNo.style.display = "none";
});