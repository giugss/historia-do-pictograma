let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const sliderContainer = document.querySelector('.slider-container');

function updateDots() {
    dots.forEach(dot => dot.classList.remove('active'));
    if(dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function changeSlide(direction) {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    updateDots();
}

function currentSlidePos(n) {
    slides[currentSlide].classList.remove('active');
    currentSlide = n;
    slides[currentSlide].classList.add('active');
    updateDots();
}

// LÓGICA DE PAUSA AO PASSAR O MOUSE
let slideInterval = setInterval(() => changeSlide(1), 10000);

sliderContainer.addEventListener('mouseenter', () => {
    clearInterval(slideInterval); // Para o tempo
});

sliderContainer.addEventListener('mouseleave', () => {
    slideInterval = setInterval(() => changeSlide(1), 10000); // Reinicia o tempo
});