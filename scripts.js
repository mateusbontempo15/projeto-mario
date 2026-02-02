const form = document.querySelector(".Formulario-fale-conosco")
const mascara = document.querySelector(".mascara-formulario")


function mostrarForm () {
    form.style.left = "50%"
    form.style.trasform = "translateX(-50%)"
    form.style.visibilit = "visible"
}

function esconderForm() {
    form.style.left = "-300px%"
    form.style.trasform = "translateX(0)"
    form.style.visibilit = "hidden"
}

