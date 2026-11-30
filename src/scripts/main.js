'use strict';

(function () {
  const menu = document.getElementById('menu');

  if (menu) {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && window.location.hash === '#menu') {
        window.location.hash = '';
      }
    });
  }

  const form = document.getElementById('contact-form');

  if (form) {
    const fields = [
      { input: form.elements['name'], errorId: 'contact-name-error' },
      { input: form.elements['email'], errorId: 'contact-email-error' },
      { input: form.elements['message'], errorId: 'contact-message-error' },
    ].filter(({ input }) => input);

    const isFieldValid = (input) =>
      input.value.trim() !== '' && input.checkValidity();

    const showError = (input, errorId, show) => {
      input.setAttribute('aria-invalid', String(show));

      const error = document.getElementById(errorId);

      if (error) {
        error.hidden = !show;
      }
    };

    fields.forEach(({ input, errorId }) => {
      input.addEventListener('blur', () => {
        showError(input, errorId, !isFieldValid(input));
      });

      input.addEventListener('input', () => {
        if (
          input.getAttribute('aria-invalid') === 'true' &&
          isFieldValid(input)
        ) {
          showError(input, errorId, false);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;

      fields.forEach(({ input, errorId }) => {
        const valid = isFieldValid(input);

        showError(input, errorId, !valid);

        if (!valid && !firstInvalid) {
          firstInvalid = input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      form.reset();
      fields.forEach(({ input }) => {
        input.removeAttribute('aria-invalid');

        const error = document.getElementById(
          input.getAttribute('aria-describedby'),
        );

        if (error) {
          error.hidden = true;
        }
      });

      form.querySelector('.contact-us__form--success')?.remove();

      const success = document.createElement('p');
      success.className = 'contact-us__form--success';
      success.textContent = 'Thank you! Your message has been sent.';
      form.appendChild(success);

      setTimeout(() => {
        if (success.parentNode) {
          success.remove();
        }
      }, 4000);
    });
  }
})();
