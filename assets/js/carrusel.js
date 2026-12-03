// BODEGA IMPERIAL | Carrusel del banner principal
document.addEventListener('DOMContentLoaded', () => {
    const carrusel = document.querySelector('#carrusel');
    if (!carrusel) return;

    const diapositivas = carrusel.querySelectorAll('.hero-diapositiva');
    const puntos = document.querySelectorAll('.carrusel-punto');
    const anterior = document.querySelector('.carrusel-anterior');
    const siguiente = document.querySelector('.carrusel-siguiente');

    if (!diapositivas.length || puntos.length !== diapositivas.length) return;

    let indiceActual = 0;
    let temporizador;
    const intervalo = 5000;

    function mostrarDiapositiva(indiceNuevo) {
        if (indiceNuevo < 0) indiceNuevo = diapositivas.length - 1;
        if (indiceNuevo >= diapositivas.length) indiceNuevo = 0;

        diapositivas[indiceActual].classList.remove('activa');
        diapositivas[indiceActual].setAttribute('aria-hidden', 'true');
        puntos[indiceActual].classList.remove('activo');
        puntos[indiceActual].setAttribute('aria-current', 'false');

        indiceActual = indiceNuevo;
        diapositivas[indiceActual].classList.add('activa');
        diapositivas[indiceActual].setAttribute('aria-hidden', 'false');
        puntos[indiceActual].classList.add('activo');
        puntos[indiceActual].setAttribute('aria-current', 'true');
    }

    function iniciarAutomatico() {
        detenerAutomatico();
        temporizador = window.setInterval(() => {
            mostrarDiapositiva(indiceActual + 1);
        }, intervalo);
    }

    function detenerAutomatico() {
        if (temporizador) window.clearInterval(temporizador);
    }

    anterior.addEventListener('click', () => {
        mostrarDiapositiva(indiceActual - 1);
        iniciarAutomatico();
    });

    siguiente.addEventListener('click', () => {
        mostrarDiapositiva(indiceActual + 1);
        iniciarAutomatico();
    });

    puntos.forEach((punto, indice) => {
        punto.addEventListener('click', () => {
            mostrarDiapositiva(indice);
            iniciarAutomatico();
        });
    });

    carrusel.addEventListener('mouseenter', detenerAutomatico);
    carrusel.addEventListener('mouseleave', iniciarAutomatico);
    carrusel.addEventListener('focusin', detenerAutomatico);
    carrusel.addEventListener('focusout', iniciarAutomatico);

    iniciarAutomatico();
});
