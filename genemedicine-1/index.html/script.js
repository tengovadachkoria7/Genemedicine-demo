// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Slider
document.querySelectorAll('.slider').forEach(slider => {
  const slides = slider.querySelectorAll('.slide');
  const next = slider.querySelector('.next');
  const prev = slider.querySelector('.prev');
  let index = 0;

  function showSlide(i){
    slides.forEach(s => s.classList.remove('active'));
    slides[i].classList.add('active');
  }

  next.addEventListener('click', ()=>{
    index = (index + 1) % slides.length;
    showSlide(index);
  });

  prev.addEventListener('click', ()=>{
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });

  showSlide(index);
});

// Scroll Reveal
const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add('active');
    }
  });
});
