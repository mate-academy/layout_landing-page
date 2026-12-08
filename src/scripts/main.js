'use strict';

const menu = document.querySelector('#menu');
const menuToggle = document.querySelector('.icon--menu');
const menuClose = menu.querySelector('.icon--close');
const contactForm = document.querySelector('.contacts__form');
const pageContent = document.querySelectorAll(
  '.page__body > :not(.page__menu)',
);

function syncMenu() {
  const isOpen = menu.matches(':target');
  const wasOpen = menuToggle.getAttribute('aria-expanded') === 'true';

  menuToggle.setAttribute('aria-expanded', String(isOpen));

  pageContent.forEach((element) => {
    element.inert = isOpen;
  });

  if (isOpen) {
    menu.scrollTop = 0;
    menuClose.focus({ preventScroll: true });
  } else if (wasOpen) {
    const target = document.querySelector('.main :target');

    (target || menuToggle).focus({ preventScroll: true });
  }
}

window.addEventListener('hashchange', syncMenu);
window.addEventListener('load', syncMenu, { once: true });

menu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    menuClose.click();
  }
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  contactForm.reset();
});
