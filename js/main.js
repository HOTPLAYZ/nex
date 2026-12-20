(() => {
  'use strict';

  const config = window.COMPANY_CONFIG || {};
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-navigation');

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      navigation.classList.remove('is-open');
    };
    menuButton.addEventListener('click', () => {
      const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(willOpen));
      menuButton.setAttribute('aria-label', willOpen ? 'Close navigation menu' : 'Open navigation menu');
      navigation.classList.toggle('is-open', willOpen);
      if (willOpen) {
        const firstLink = navigation.querySelector('a');
        if (firstLink) firstLink.focus({ preventScroll: true });
      }
    });
    navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
        closeMenu();
        menuButton.focus();
      }
    });
    document.addEventListener('click', event => {
      if (navigation.classList.contains('is-open') && !navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
  });

  // Use the supplied company logo when the owner adds it; otherwise keep a clean text wordmark.
  document.querySelectorAll('[data-brand-logo]').forEach(image => {
    const revealApprovedLogo = () => {
      if (image.naturalWidth > 10) {
        image.hidden = false;
        const wordmark = image.parentElement.querySelector('.brand-wordmark');
        if (wordmark) wordmark.hidden = true;
      }
    };
    image.addEventListener('load', revealApprovedLogo);
    image.addEventListener('error', () => { image.hidden = true; });
    // The image may finish loading before this deferred script attaches its listener.
    if (image.complete) revealApprovedLogo();
  });

  const validEmail = value => typeof value === 'string' && value.includes('@') && !value.startsWith('ADD_');
  const validWhatsApp = value => typeof value === 'string' && /^\d{8,15}$/.test(value) && !value.startsWith('ADD_');

  document.querySelectorAll('[data-contact-email]').forEach(link => {
    if (validEmail(config.email)) {
      link.href = `mailto:${config.email}`;
      link.textContent = config.email;
      link.hidden = false;
    }
  });
  document.querySelectorAll('[data-contact-whatsapp]').forEach(link => {
    if (validWhatsApp(config.whatsapp)) {
      link.href = `https://wa.me/${config.whatsapp}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.hidden = false;
    }
  });
  if (validEmail(config.email) || validWhatsApp(config.whatsapp)) {
    document.querySelectorAll('[data-contact-placeholder]').forEach(node => node.hidden = true);
  }
  if (validEmail(config.email)) document.querySelectorAll('[data-contact-email-placeholder]').forEach(node => node.hidden = true);
  if (validWhatsApp(config.whatsapp)) document.querySelectorAll('[data-contact-whatsapp-placeholder]').forEach(node => node.hidden = true);

  const socialItems = [
    ['linkedin', 'LinkedIn'], ['instagram', 'Instagram'], ['github', 'GitHub']
  ];
  document.querySelectorAll('[data-social-links]').forEach(container => {
    const links = socialItems.filter(([key]) => /^https:\/\//i.test(config[key] || ''));
    if (links.length) {
      container.replaceChildren(...links.map(([key, label]) => {
        const link = document.createElement('a');
        link.href = config[key];
        link.textContent = label;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        return link;
      }));
    }
  });

  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    const updateBackToTop = () => backToTop.classList.toggle('is-visible', window.scrollY > 520);
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-revealed'));
  }

  // Carry a selected service from a service page into the project inquiry form.
  const serviceParam = new URLSearchParams(window.location.search).get('service');
  const projectType = document.querySelector('#client-type');
  if (serviceParam && projectType) {
    const option = Array.from(projectType.options).find(item => item.value.toLowerCase() === serviceParam.toLowerCase() || item.textContent.toLowerCase() === serviceParam.toLowerCase());
    if (option) projectType.value = option.value;
  }
})();
