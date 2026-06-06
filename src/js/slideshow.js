const slideshow = document.querySelector('[data-slideshow]');

if (slideshow) {
  const slides = Array.from(slideshow.querySelectorAll('.slide'));
  const dots = Array.from(slideshow.querySelectorAll('[data-slide-dot]'));
  const prevBtn = slideshow.querySelector('[data-slide-prev]');
  const nextBtn = slideshow.querySelector('[data-slide-next]');
  let currentSlide = 0;
  let rotationId;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle('slide--active', slideIndex === currentSlide);
    });

    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === currentSlide;
      dot.classList.toggle('slideshow-dot--active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function restartRotation() {
    clearInterval(rotationId);
    rotationId = setInterval(() => showSlide(currentSlide + 1), 6000);
  }

  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
    restartRotation();
  });

  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
    restartRotation();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slideDot));
      restartRotation();
    });
  });

  restartRotation();
}
