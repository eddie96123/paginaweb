let indice = 0;

function mostrarImagen(indice) {
    const imagenes = document.querySelectorAll('.carrusel-imagenes img');
    if (indice >= imagenes.length) {
        indice = 0;
    } else if (indice < 0) {
        indice = imagenes.length - 1;
    }
    imagenes.forEach((img, i) => {
        img.classList.remove('activo');
        if (i === indice) {
            img.classList.add('activo');
        }
    });
}

$(document).ready(function() {
    $('#caruselExample').carousel({
        interval: 3000
    });
});

function cambiarImagen(n) {
    indice += n;
    mostrarImagen(indice);
}

// Mostrar la primera imagen al cargar
mostrarImagen(indice);