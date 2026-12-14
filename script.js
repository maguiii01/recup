
// CLASE: Aplicacion
class Aplicacion {

    constructor(nombre, desarrollador, tamano, instalada = false) {
        this.nombre = nombre;
        this.desarrollador = desarrollador;
        this.tamano = tamano;
        this.instalada = instalada;
    }

    // Cambiar el estado de la aplicación
    cambiarEstado() {
        this.instalada = !this.instalada;
    }
}

// Array donde guardamos las aplicaciones
let aplicaciones = [];

// Elementos del HTML
const formulario = document.getElementById("formulario");
const contenedor = document.getElementById("contenedor");
const botonContar = document.getElementById("contar");
const resultado = document.getElementById("resultado");

// AGREGAR APLICACIÓN
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const desarrollador = document.getElementById("desarrollador").value;
    const tamano = parseFloat(document.getElementById("tamano").value);

    if (tamano <= 0 || !Number.isFinite(tamano)) {
        alert("Ingresá un tamaño válido.");
        return;
    }

    // Crear un nuevo objeto usando la clase
    const nuevaAplicacion = new Aplicacion(
        nombre,
        desarrollador,
        tamano
    );

    // Agregar al array
    aplicaciones.push(nuevaAplicacion);

    // Actualizar las tarjetas
    mostrarAplicaciones();

    formulario.reset();
});

// MOSTRAR APLICACIONES
function mostrarAplicaciones() {

    contenedor.innerHTML = "";

    aplicaciones.forEach(function(app, indice) {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <h3>${app.nombre}</h3>

            <p><strong>Desarrollador:</strong>
            ${app.desarrollador}</p>

            <p><strong>Tamaño:</strong>
            ${app.tamano} MB</p>

            <p><strong>Estado:</strong>
            <span class="${app.instalada ? 'instalada' : 'no-instalada'}">
            ${app.instalada ? 'Instalada' : 'No instalada'}
            </span></p>

            <button onclick="cambiarEstado(${indice})">
                Cambiar estado
            </button>

            <button class="eliminar" onclick="eliminarAplicacion(${indice})">
                Eliminar
            </button>
        `;

        contenedor.appendChild(tarjeta);
    });

    contarInstaladas();
}

// CONTAR APLICACIONES INSTALADAS
function contarInstaladas() {

    const cantidad = aplicaciones.filter(function(app) {
        return app.instalada;
    }).length;

    resultado.textContent =
        "Aplicaciones instaladas: " + cantidad;
}

// BOTÓN PARA CONTAR
botonContar.addEventListener("click", contarInstaladas);

// CAMBIAR ESTADO
function cambiarEstado(indice) {

    aplicaciones[indice].cambiarEstado();

    mostrarAplicaciones();
}

// ELIMINAR APLICACIÓN
function eliminarAplicacion(indice) {

    aplicaciones.splice(indice, 1);

    mostrarAplicaciones();
}
