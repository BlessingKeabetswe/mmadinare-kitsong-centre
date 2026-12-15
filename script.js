(() => {
  'use strict';
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motionToggle = document.querySelector('#motion-toggle');
  const heroScene = document.querySelector('#hero-scene');
  const sceneTilt = document.querySelector('.scene-tilt');
  const serviceCards = [...document.querySelectorAll('[data-category]')];
  const photoFrames = [...document.querySelectorAll('[data-photo-tilt]')];
  const motionScenes = [...document.querySelectorAll('#hero-scene, [data-motion-scene]')];
  const reveals = [...document.querySelectorAll('.reveal')];
  let motionEnabled = !reducedMotion.matches;
  let userPaused = false;

  function resetTilts() {
    sceneTilt?.style.removeProperty('--scene-rx');
    sceneTilt?.style.removeProperty('--scene-ry');
    photoFrames.forEach(photo => {
      photo.style.removeProperty('--photo-rx');
      photo.style.removeProperty('--photo-ry');
    });
    serviceCards.forEach(card => {
      card.style.removeProperty('--card-rx');
      card.style.removeProperty('--card-ry');
    });
  }
  function updateMotion() {
    motionEnabled = !reducedMotion.matches && !userPaused;
    root.classList.toggle('motion-enabled', motionEnabled);
    root.classList.toggle('motion-paused', !motionEnabled || document.hidden);
    motionToggle.setAttribute('aria-pressed', String(motionEnabled));
    motionToggle.setAttribute('aria-label', reducedMotion.matches
      ? 'Animations off to respect your reduced motion preference'
      : (motionEnabled ? 'Pause animations' : 'Turn animations on'));
    document.querySelector('#motion-label').textContent = motionEnabled ? 'Motion on' : 'Motion off';
    motionToggle.disabled = reducedMotion.matches;
    if (!motionEnabled) resetTilts();
  }
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    reveals.forEach(element => revealObserver.observe(element));
    const sceneObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-in-view', entry.isIntersecting));
    }, { threshold: 0.05 });
    motionScenes.forEach(scene => sceneObserver.observe(scene));
  } else {
    reveals.forEach(element => element.classList.add('is-visible'));
    motionScenes.forEach(scene => scene.classList.add('is-in-view'));
  }
  updateMotion();
  motionToggle.addEventListener('click', () => { userPaused = !userPaused; updateMotion(); });
  reducedMotion.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', updateMotion);

  // Bounded desktop tilt. No sensors, WebGL, libraries or device orientation.
  function addTilt(target, styleTarget, prefix, strength) {
    let frame = 0;
    let x = 0;
    let y = 0;
    target.addEventListener('pointermove', event => {
      if (!motionEnabled || !finePointer.matches || event.pointerType === 'touch') return;
      const bounds = target.getBoundingClientRect();
      x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!motionEnabled) return;
        styleTarget.style.setProperty(`--${prefix}-rx`, `${(-y * strength).toFixed(2)}deg`);
        styleTarget.style.setProperty(`--${prefix}-ry`, `${(x * strength).toFixed(2)}deg`);
      });
    }, { passive: true });
    target.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      frame = 0;
      styleTarget.style.removeProperty(`--${prefix}-rx`);
      styleTarget.style.removeProperty(`--${prefix}-ry`);
    });
  }
  if (heroScene && sceneTilt) addTilt(heroScene, sceneTilt, 'scene', 5);
  photoFrames.forEach(photo => addTilt(photo, photo, 'photo', 2.5));
  serviceCards.forEach(card => addTilt(card, card, 'card', 1.6));
  const scenes = {
    print: 'From a first idea to a finished print.',
    business: 'A helping hand for your first business steps.',
    digital: 'Everyday digital support, closer to home.'
  };
  document.querySelectorAll('[data-scene]').forEach(button => {
    button.addEventListener('click', () => {
      heroScene.dataset.focus = button.dataset.scene;
      document.querySelectorAll('[data-scene]').forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.querySelector('#scene-description').textContent = scenes[button.dataset.scene];
    });
  });

  const menu = document.querySelector('#menu-toggle');
  const navigation = document.querySelector('#mobile-navigation');
  const header = document.querySelector('#site-header');
  function closeMenu(returnFocus = false) {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
    navigation.hidden = true;
    if (returnFocus) menu.focus();
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navigation.hidden = !open;
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !navigation.hidden) closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!navigation.hidden && !header.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
  window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 20), { passive: true });

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(item => {
        item.classList.toggle('is-active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      let count = 0;
      serviceCards.forEach(card => {
        card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
        if (!card.hidden) { count++; card.classList.add('is-visible'); }
      });
      document.querySelector('#filter-status').textContent = `${count} services to explore`;
    });
  });
  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  const categoryButton = [...document.querySelectorAll('[data-filter]')]
    .find(button => button.dataset.filter === requestedCategory);
  categoryButton?.click();

  // The Home and Contact pages share a local-only enquiry builder.
  const enquiryForm = document.querySelector('#enquiry-form');
  if (enquiryForm) {
    const service = document.querySelector('#service');
    const message = document.querySelector('#message');
    const result = document.querySelector('#enquiry-result');
    const output = document.querySelector('#enquiry-text');
    const status = document.querySelector('#form-status');
    const emailDraft = document.querySelector('#email-enquiry');
    const whatsappDraft = document.querySelector('#whatsapp-enquiry');
    // Accept only known service options from links on the Services page.
    const requestedService = new URLSearchParams(window.location.search).get('service');
    if (requestedService && [...service.options].some(option => option.value === requestedService)) {
      service.value = requestedService;
    }
    function invalidateEnquiry() {
      result.hidden = true;
      output.value = '';
      status.textContent = '';
      emailDraft?.removeAttribute('href');
      whatsappDraft?.removeAttribute('href');
    }
    document.querySelectorAll('[data-service]').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        service.value = link.dataset.service;
        if (link.dataset.prompt && !message.value.trim()) message.value = link.dataset.prompt;
        message.setCustomValidity('');
        invalidateEnquiry();
        document.querySelector('#enquiry').scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'instant', block: 'start' });
        message.focus({ preventScroll: true });
      });
    });
    service.addEventListener('change', invalidateEnquiry);
    message.addEventListener('input', () => { message.setCustomValidity(''); invalidateEnquiry(); });
    enquiryForm.addEventListener('submit', event => {
      event.preventDefault();
      const detail = message.value.trim();
      if (detail.length < 10) {
        message.setCustomValidity('Please add at least 10 characters describing what you need.');
        message.reportValidity();
        return;
      }
      output.value = `Hello Mmadinare Kitsong Centre,\n\nI would like help with ${service.value.toLowerCase()}.\n\n${detail}\n\nPlease confirm availability, pricing, requirements and turnaround time. Thank you.`;
      if (emailDraft && enquiryForm.dataset.enquiryEmail) {
        emailDraft.href = `mailto:${enquiryForm.dataset.enquiryEmail}?subject=${encodeURIComponent('Mmadinare Kitsong Centre enquiry: ' + service.value)}&body=${encodeURIComponent(output.value)}`;
      }
      if (whatsappDraft && enquiryForm.dataset.enquiryWhatsapp) {
        whatsappDraft.href = `https://wa.me/${enquiryForm.dataset.enquiryWhatsapp}?text=${encodeURIComponent(output.value)}`;
      }
      result.hidden = false;
      status.textContent = 'Your enquiry is ready to copy or save. Nothing has been sent.';
      result.scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'instant', block: 'start' });
      output.focus({ preventScroll: true });
    });
    document.querySelector('#copy-enquiry').addEventListener('click', async () => {
      if (!output.value) return;
      try {
        await navigator.clipboard.writeText(output.value);
        status.textContent = 'Copied. Share it through a confirmed contact channel.';
      } catch {
        output.focus();
        output.select();
        status.textContent = 'Your enquiry is selected. Use your device\'s copy command.';
      }
    });
    document.querySelector('#download-enquiry').addEventListener('click', () => {
      if (!output.value) return;
      const url = URL.createObjectURL(new Blob([output.value], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Mmadinare_Kitsong_Enquiry.txt';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Your enquiry text file is ready to save. Nothing has been sent.';
    });
    // Keep submission inert without JavaScript: this preview must not send form data.
    enquiryForm.querySelector('[data-enquiry-submit]')?.setAttribute('type', 'submit');
  }
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
