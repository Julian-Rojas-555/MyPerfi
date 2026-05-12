const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach((tarjeta) => {
    tarjeta.addEventListener("mouseenter", () => {
        tarjeta.style.cursor = "pointer";
    });
});

console.log("Página cargada correctamente");