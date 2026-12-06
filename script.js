// CleverBright StoryWorks: shared navigation, footer year and enquiry form.
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (toggle && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = String(new Date().getFullYear());
  });

  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector('[data-form-status]');
  const submitButton = form.querySelector('button[type="submit"]');
  if (!status || !submitButton) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const accessKey = form.querySelector('[name="access_key"]')?.value.trim();

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      status.textContent = 'The enquiry form is not connected yet. Please use the studio contact route while setup is completed.';
      status.className = 'form-status error';
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
    status.textContent = 'Sending your enquiry…';
    status.className = 'form-status';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        status.textContent = 'Thank you. Your enquiry has been received.';
        status.className = 'form-status success';
      } else {
        status.textContent = result.message || 'Your enquiry could not be sent. Please try again.';
        status.className = 'form-status error';
      }
    } catch (error) {
      status.textContent = 'We could not connect to the form service. Please check your connection and try again.';
      status.className = 'form-status error';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Send enquiry';
    }
  });
})();
