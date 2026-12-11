
'use strict';

import '../styles/main.scss';

// Phone number toggle
const phoneButton = document.querySelector('.header__phone-button');
const headerActions = document.querySelector('.header__actions');

if (phoneButton && headerActions) {
  phoneButton.addEventListener('click', () => {
    const isOpen = headerActions.classList.toggle('is-open');

    phoneButton.setAttribute('aria-expanded', String(isOpen));
  });
}

// Menu elements
const menu = document.querySelector('.menu-overlay');
const menuButton = document.querySelector('.header__menu-button');
const closeButton = document.querySelector('.menu-overlay__close');
const menuLinks = document.querySelectorAll('.menu-overlay__link');
const menuLogo = document.querySelector('.menu-overlay__logo');
const testRideLink = document.querySelector('.menu-overlay__test-ride');

// Open menu
function openMenu() {
  if (!menu || !menuButton) {
    return;
  }

  menu.hidden = false;
  document.body.classList.add('menu-is-open');

  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'Close menu');

  closeButton?.focus();
}

// Close menu
function closeMenu() {
  if (!menu || !menuButton) {
    return;
  }

  menu.hidden = true;
  document.body.classList.remove('menu-is-open');

  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');

  menuButton.focus();
}

// Menu button
if (menuButton) {
  menuButton.addEventListener('click', () => {
    if (menu?.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });
}

// Close button
if (closeButton) {
  closeButton.addEventListener('click', closeMenu);
}

// Close menu after selecting a navigation link
menuLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// Close menu after clicking the logo
if (menuLogo) {
  menuLogo.addEventListener('click', closeMenu);
}

// Close menu after clicking Book a test ride
if (testRideLink) {
  testRideLink.addEventListener('click', closeMenu);
}

// Close menu with Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu && !menu.hidden) {
    closeMenu();
  }
});

// Contact form
const contactForm = document.querySelector('.contacts__form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
  });
}
