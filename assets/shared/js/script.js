// CleverBright StoryWorks: shared navigation, footer year and enquiry form.
(() => {
  // Site-wide light/dark theme with robust delegated toggle handling.
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const readSavedTheme = () => {
    try { return localStorage.getItem('cleverbright-theme'); } catch (_) { return null; }
  };
  const savedTheme = readSavedTheme();
  const initialTheme = savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const applyTheme = theme => {
    root.setAttribute('data-theme', theme);
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#242321' : '#F5F0E8');
    document.querySelectorAll('.theme-toggle').forEach(button => {
      button.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  };
  applyTheme(initialTheme);
  document.addEventListener('click', event => {
    const button = event.target.closest('.theme-toggle');
    if (!button) return;
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    try { localStorage.setItem('cleverbright-theme', nextTheme); } catch (_) {}
  });

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (toggle && nav) {
    const navId = nav.id || 'primary-navigation';
    nav.id = navId;
    toggle.setAttribute('aria-controls', navId);
    toggle.setAttribute('aria-label', 'Open navigation menu');
    toggle.setAttribute('type', 'button');

    const closeMenu = (restoreFocus = false) => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      toggle.textContent = 'Menu';
      if (restoreFocus) toggle.focus();
    };
    const openMenu = () => {
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      toggle.textContent = 'Close';
    };

    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      if (toggle.getAttribute('aria-expanded') === 'true') closeMenu();
      else openMenu();
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
    document.addEventListener('click', event => {
      if (toggle.getAttribute('aria-expanded') === 'true' &&
          !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu(true);
        const expandedMore = nav.querySelector('.nav-more[open]');
        if (expandedMore) expandedMore.open = false;
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100) closeMenu();
    });
  }

  document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = String(new Date().getFullYear());
  });

  // Level 3 motion is a site-wide experience across every content page.
  const motionPage = true;
  if (motionPage) {
    const motionTargets = document.querySelectorAll(
      '.hero-copy > *, .hero-visual, .section-heading, .feature-card, ' +
      '.split-section > *, .image-pair img, .page-hero .narrow > *, ' +
      '.service-grid > *, .three-cards > *, .portfolio-project, ' +
      '.portfolio-project-heading > *, .portfolio-figure, .portfolio-context > *, ' +
      '.portfolio-item > *, .project-journey [data-motion-reveal], ' +
      '.prose > *, .policy-draft > *, .faq-list > *, .team-grid > *, ' +
      '.pricing-cards > *, .maintenance-cards > *, .resource-guides > *, ' +
      '.contact-layout > *, .resource-guide, .price-row, .team-card, ' +
      '.home-service-card, .live-demo-home-grid article, ' +
      '.illustration-series-card, .illustration-portfolio-card, .illustration-showcase-heading > *, ' +
      '.illustration-book-layout, .illustration-artwork-frame, .illustration-series-section .series-heading > *, ' +
      '.illustration-brief > *, .illustration-process-grid > *, .illustration-about-grid > *'
    );
    const parallaxTargets = document.querySelectorAll(
      '.hero-visual img, .portfolio-figure img, .image-pair img, .illustration-hero-art img, ' +
      '.home-service-art img, .live-demo-home-image img'
    );
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (motionTargets.length) {
      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        motionTargets.forEach(el => el.classList.add('is-visible'));
      } else {
        const motionDirections = ['up', 'right', 'down', 'left'];
        motionTargets.forEach((el, index) => {
          const siblingIndex = Array.from(el.parentElement.children).indexOf(el);
          el.setAttribute('data-motion-reveal', '');
          el.setAttribute('data-motion-direction', motionDirections[index % motionDirections.length]);
          el.style.setProperty('--motion-delay', `${Math.min(siblingIndex * 90, 360)}ms`);
        });
        // Reversible scroll motion: elements settle into place while visible,
        // then return to their starting direction when they leave the viewport.
        const revealObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            entry.target.classList.toggle('is-visible', entry.isIntersecting);
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        motionTargets.forEach(el => revealObserver.observe(el));
      }
    }

    // Shallow parallax on selected images, driven by scroll and animation frames.
    if (!prefersReducedMotion && parallaxTargets.length) {
      let parallaxFrame = 0;
      const updateParallax = () => {
        parallaxFrame = 0;
        parallaxTargets.forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > window.innerHeight) return;
          const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
          const offset = Math.max(-18, Math.min(18, progress * -24));
          el.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
        });
      };
      const requestParallaxUpdate = () => {
        if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
      };
      window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
      window.addEventListener('resize', requestParallaxUpdate, { passive: true });
      updateParallax();
    }
  }

  // Portfolio discipline filters: hide non-matching projects and announce the result.
  const portfolioFilters = document.querySelectorAll('[data-portfolio-filter]');
  const portfolioProjects = document.querySelectorAll('[data-portfolio-project]');
  const portfolioStatus = document.querySelector('[data-portfolio-status]');
  const portfolioEmpty = document.querySelector('[data-portfolio-empty]');
  if (portfolioFilters.length && portfolioProjects.length) {
    portfolioFilters.forEach(button => {
      button.addEventListener('click', () => {
        const selected = button.dataset.portfolioFilter;
        let visibleCount = 0;
        portfolioProjects.forEach(project => {
          const categories = (project.dataset.category || '').split(/\s+/);
          const visible = selected === 'all' || categories.includes(selected);
          project.hidden = !visible;
          if (visible) visibleCount += 1;
        });
        portfolioFilters.forEach(filter => {
          const active = filter === button;
          filter.classList.toggle('is-active', active);
          filter.setAttribute('aria-pressed', String(active));
        });
        if (portfolioStatus) {
          const label = button.textContent.trim();
          portfolioStatus.textContent = selected === 'all' ? 'Showing all available work.' : (visibleCount ? 'Showing ' + visibleCount + ' ' + (visibleCount === 1 ? 'project' : 'projects') + ' in ' + label + '.' : 'No published samples in ' + label + ' yet.');
        }
        if (portfolioEmpty) portfolioEmpty.hidden = visibleCount > 0;
      });
    });
  }
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector('[data-form-status]');
  const submitButton = form.querySelector('button[type="submit"]');
  // Surface native browser validation failures on desktop as well as mobile.
  form.addEventListener('invalid', event => {
    const field = event.target;
    if (status) {
      const label = field.labels?.[0]?.textContent?.trim() || field.name || 'A required field';
      status.textContent = label + ' needs attention before your enquiry can be sent.';
      status.className = 'form-status error';
    }
  }, true);
  const channelSelect = form.querySelector('[name="preferred_contact"]');
  const channelFields = {
    WhatsApp: form.querySelector('[name="whatsapp_number"]'),
    X: form.querySelector('[name="x_handle"]')
  };
  const phoneInput = channelFields.WhatsApp;
  const phoneError = form.querySelector('#phone-error');
  let phoneIti = null;
  if (phoneInput && window.intlTelInput) {
    phoneIti = window.intlTelInput(phoneInput, {
      initialCountry: 'ng',
      preferredCountries: ['ng', 'gb', 'us'],
      separateDialCode: true,
      nationalMode: true,
      strictMode: true,
      loadUtils: () => import('https://cdn.jsdelivr.net/npm/intl-tel-input@29.5.13/dist/js/utils.js')
    });
  }
  if (phoneInput) {
    // The dialling code is displayed separately. Remove a domestic trunk
    // prefix (leading zero) so users enter only the national significant number.
    phoneInput.addEventListener('input', () => {
      if (phoneInput.value.startsWith('0')) {
        phoneInput.value = phoneInput.value.replace(/^0+/, '');
      }
      if (phoneError) {
        phoneError.hidden = true;
        phoneError.textContent = '';
      }
    });
    phoneIti?.promise?.then(() => {
      phoneInput.addEventListener('countrychange', () => {
        if (phoneInput.value.startsWith('0')) {
          phoneInput.value = phoneInput.value.replace(/^0+/, '');
        }
      });
    }).catch(() => {});
  }
  const destinations = {
    WhatsApp: 'https://wa.me/2348143862263',
    Instagram: 'https://www.instagram.com/cleverokpo?fqnt=bjU4eXR4dGdyaGhi',
    Facebook: 'https://www.facebook.com/share/14ysw6FaHSc/',
    X: 'https://x.com/cleverokpo',
    TikTok: 'https://www.tiktok.com/@cleverokpo'
  };

  const updateChannelFields = () => {
    const selected = channelSelect?.value || '';
    form.querySelectorAll('[data-channel-detail]').forEach(section => {
      const visible = section.dataset.channelDetail === selected;
      section.hidden = !visible;
      const input = section.querySelector('input');
      if (input) {
        // The intl-tel-input widget can make Chrome's native focus validation
        // target the wrong element. Validate WhatsApp numbers in the submit
        // handler below instead of using the browser's required constraint.
        input.required = visible && input.name !== 'whatsapp_number';
        if (!visible) {
          input.value = '';
          if (phoneError) {
            phoneError.hidden = true;
            phoneError.textContent = '';
          }
        }
      }
    });
  };
  channelSelect?.addEventListener('change', updateChannelFields);
  updateChannelFields();

  if (!status || !submitButton) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const accessKey = form.querySelector('[name="access_key"]')?.value.trim();

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      status.textContent = 'The enquiry form is not connected yet. Please use the studio contact route while setup is completed.';
      status.className = 'form-status error';
      return;
    }

    const preferredChannel = channelSelect?.value;

    // Validate the WhatsApp number against the selected country's numbering plan.
    if (preferredChannel === 'WhatsApp') {
      if (!phoneIti) {
        if (phoneError) {
          phoneError.hidden = false;
          phoneError.textContent = 'The international phone checker is unavailable. Please refresh and try again.';
        }
        phoneInput?.focus();
        return;
      }
      try {
        await phoneIti.promise;
      } catch (_) {
        if (phoneError) {
          phoneError.hidden = false;
          phoneError.textContent = 'Country phone rules could not load. Check your connection and try again.';
        }
        phoneInput.focus();
        return;
      }
      if (!phoneIti.isValidNumber()) {
        const errorCode = phoneIti.getValidationError();
        const errorText = errorCode === 'TOO_SHORT'
          ? 'This number is too short for the selected country.'
          : errorCode === 'TOO_LONG'
            ? 'This number is too long for the selected country.'
            : 'Enter a valid phone number for the selected country.';
        if (phoneError) {
          phoneError.hidden = false;
          phoneError.textContent = errorText;
        }
        phoneInput.focus();
        return;
      }
      if (phoneError) {
        phoneError.hidden = true;
        phoneError.textContent = '';
      }
      phoneInput.value = phoneIti.getNumber();
    }

    // Open a blank tab during the user gesture so mobile/desktop popup blockers
    // do not prevent the WhatsApp hand-off after the email service responds.
    const whatsappWindow = preferredChannel === 'WhatsApp' ? window.open('about:blank', '_blank') : null;
    const formValues = new FormData(form);
    const fieldValue = name => String(formValues.get(name) || '').trim();
    const enquiryLines = [
      'CLIENT ENQUIRY',
      '• Name: ' + fieldValue('name'),
      '• Email: ' + fieldValue('email'),
      '• WhatsApp: ' + fieldValue('whatsapp_number'),
      '• Country: ' + fieldValue('country'),
      '• Enquiring as: ' + fieldValue('client_type'),
      '• Service: ' + fieldValue('service'),
      '• Approximate budget: ' + fieldValue('budget'),
      '',
      'PROJECT DETAILS',
      fieldValue('message')
    ].filter(line => !line.endsWith(': '));
    const whatsappMessage = [
      'Hello CleverBright StoryWorks, a new enquiry has been submitted through the website.',
      '',
      ...enquiryLines
    ].join('\n');
    const whatsappUrl = destinations.WhatsApp + '?text=' + encodeURIComponent(whatsappMessage);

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
        // Record a lead only after Web3Forms confirms successful receipt.
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', {
            method: 'website_contact_form'
          });
        }
        const destination = destinations[preferredChannel];
        if (preferredChannel === 'WhatsApp') {
          if (whatsappWindow) {
            whatsappWindow.location.href = whatsappUrl;
          } else {
            window.location.href = whatsappUrl;
          }
        }
        form.reset();
        updateChannelFields();
        status.textContent = 'Thank you. Your enquiry has been received at our studio email. ';
        status.className = 'form-status success';
        if (preferredChannel === 'Email') {
          status.append('We will reply using the email address you provided.');
        } else if (preferredChannel === 'WhatsApp') {
          status.append('Your WhatsApp chat is opening with the enquiry details prepared. Please review the message and press Send in WhatsApp.');
        } else if (destination) {
          status.append('Continue the conversation with us on ');
          const followUp = document.createElement('a');
          followUp.href = destination;
          followUp.target = '_blank';
          followUp.rel = 'noopener noreferrer';
          followUp.textContent = preferredChannel;
          followUp.className = 'form-followup-link';
          status.appendChild(followUp);
          status.append('.');
        }
      } else {
        if (whatsappWindow) whatsappWindow.close();
        status.textContent = result.message || 'Your enquiry could not be sent. Please try again.';
        status.className = 'form-status error';
      }
    } catch (error) {
      if (whatsappWindow) whatsappWindow.close();
      status.textContent = 'We could not connect to the form service. Please check your connection and try again.';
      status.className = 'form-status error';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Send enquiry';
    }
  });
})();
