const containerSlides = document.querySelector('.slides');
const slides = document.querySelectorAll('.slide');
const botaoAnterior = document.querySelector('.botao-anterior');
const botaoProximo = document.querySelector('.botao-proximo');


let slideAtual = 0;


function irParaSlide(indice) {

    if (indice < 0) {
        indice = slides.length - 1;
    } else if (indice >= slides.length) {
        indice = 0;
    }


    const deslocamentoX = -indice * 100;
    containerSlides.style.transform = `translateX(${deslocamentoX}%)`;
    slideAtual = indice;
}

slides.forEach(function(slide) {
    slide.classList.remove('ativo');
});

slides[slideAtual].classList.add('ativo');

botaoAnterior.addEventListener('click', function() {
    irParaSlide(slideAtual - 1);
});


botaoProximo.addEventListener('click', function() {
    irParaSlide(slideAtual + 1);
});

irParaSlide(0);

function avancarAutomaticamente() {
    irParaSlide(slideAtual + 1);
};

let intervaloSlider = setInterval(avancarAutomaticamente, 3000);

containerSlides.addEventListener('mouseover', function() {
    clearInterval(intervaloSlider);
});

containerSlides.addEventListener('mouseout', function() {
    intervaloSlider = setInterval(avancarAutomaticamente, 3000);
});