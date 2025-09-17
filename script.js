// Данные слайдов — картинка + текстовые поля
const slidesData = [
  {
    nav: 'ROSTOV-ON-DON, ADMIRAL',
    img: 'images/project1.jpg',
    description: 'Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families.',
    city: 'Rostov-on-Don\nLCD Admiral',
    area: '81 m2',
    time: '3.5 months',
    cost: 'Upon request'
  },
  {
    nav: 'SOCHI THIEVES',
    img: 'images/project2.jpg',
    description: 'Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families.',
    city: 'Sochi\nThieves\nside',
    area: '105 m2',
    time: '4 months',
    cost: 'Upon request'
  },
  {
    nav: 'ROSTOV-ON-DON PATRIOTIC',
    img: 'images/project3.jpg',
    description: 'Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families.',
    city: 'Rostov-on-Don\nPatriotic',
    area: '93 m2',
    time: '3 months',
    cost: 'Upon request'
  }
];

/* DOM элементы */
const slideEls = Array.from(document.querySelectorAll('.slide'));
const dotEls = Array.from(document.querySelectorAll('.dot'));
const topLinkEls = Array.from(document.querySelectorAll('.top-link'));
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

const descEl = document.querySelector('.slide-description');
const cityEl = document.querySelector('.value-city');
const areaEl = document.querySelector('.value-area');
const timeEl = document.querySelector('.value-time');
const costEl = document.querySelector('.value-cost');

let current = 0; // индекс текущего слайда

// Инициализация — заполняем src картинок (на случай, если нужно динамически)
slideEls.forEach((el, i) => {
  const img = el.querySelector('img');
  if (slidesData[i] && img) {
    img.src = slidesData[i].img;
    img.alt = slidesData[i].nav || `slide ${i+1}`;
  }
});

// Показать конкретный слайд по индексу
function showSlide(index){
  current = (index + slidesData.length) % slidesData.length;

  // переключаем класс active у картинок
  slideEls.forEach((el, i) => el.classList.toggle('active', i === current));

  // обновляем текстовую информацию
  const data = slidesData[current];
  descEl.textContent = data.description;
  cityEl.textContent = data.city;
  areaEl.textContent = data.area;
  timeEl.textContent = data.time;
  costEl.textContent = data.cost;

  // точки
  dotEls.forEach((d, i) => {
    d.classList.toggle('active', i === current);
    d.setAttribute('aria-current', i === current ? 'true' : 'false');
  });

  // верхние ссылки
  topLinkEls.forEach((link, i) => {
    link.classList.toggle('active', i === current);
  });
}

// события: стрелки
prevBtn.addEventListener('click', () => showSlide(current - 1));
nextBtn.addEventListener('click', () => showSlide(current + 1));

// события: точки
dotEls.forEach((dot, i) => {
  dot.addEventListener('click', () => showSlide(i));
});

// события: верхние ссылки (переключение)
topLinkEls.forEach((link, i) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    showSlide(i);
  });
});

// Дополнительно: поддержка стрелок клавиатуры
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showSlide(current - 1);
  if (e.key === 'ArrowRight') showSlide(current + 1);
});

// старт
showSlide(0);
