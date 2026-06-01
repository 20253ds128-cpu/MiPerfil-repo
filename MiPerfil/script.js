

const boton = document.getElementById("btn-saludo");

let saludoMostrado = false;

boton.addEventListener("click", function () {
    const seccionContacto = document.getElementById("contacto");

    if (!saludoMostrado) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "Gracias por visiar mi perfil. Espero que nos volvamos a ver!";
        mensaje.style.color = "#27ae60";
        mensaje.style.fontWeight = "bold";
        seccionContacto.appendChild(mensaje);

        boton.textContent = "Saludo enviado";
        boton.disabled = true;
        boton.style.backgroundColor = "#7f8c8d";

        saludoMostrado = true;
    }
});

const botonNombre = document.getElementById("btn-nombre");

let cambioNombre = false;

botonNombre.addEventListener("click", function () {
    const seccionProyectos = document.getElementById("proyectos");

    if (!cambioNombre) {
        const nombreReal = document.querySelector("h1");
        nombreReal.textContent = "Luis Fernando Camacho Dominguez";

        botonNombre.textContent = "Nombre real mostrado";
        botonNombre.disabled = true;
        botonNombre.style.backgroundColor = "#7f8c8d";

        cambioNombre = true;
    }

});



