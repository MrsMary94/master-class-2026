(function () {
  'use strict';

  // ===== Burger Menu =====
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      burger.classList.toggle('active', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== Generic Slider =====
  function createSlider(config) {
    const { trackSelector, itemSelector, prevBtnSelector, nextBtnSelector, activeClass = 'active' } = config;
    const track = document.querySelector(trackSelector);
    if (!track) return;

    const container = track.firstElementChild;
    const items = container.querySelectorAll(itemSelector);
    if (items.length === 0) return;

    let currentIndex = 0;

    function isDesktop() {
      return window.innerWidth >= 1024;
    }

    function updateSlider() {
      if (isDesktop()) {
        container.style.transform = 'none';
        items.forEach((item, i) => {
          item.classList.toggle(activeClass, i === currentIndex);
        });
        return;
      }

      const offset = -currentIndex * 100;
      container.style.transform = `translateX(${offset}%)`;

      items.forEach((item, i) => {
        item.classList.toggle(activeClass, i === currentIndex);
      });
    }

    function goTo(index) {
      currentIndex = (index + items.length) % items.length;
      updateSlider();
    }

    function goNext() {
      goTo(currentIndex + 1);
    }

    function goPrev() {
      goTo(currentIndex - 1);
    }

    if (prevBtnSelector) {
      document.querySelectorAll(prevBtnSelector).forEach((btn) => {
        btn.addEventListener('click', goPrev);
      });
    }

    if (nextBtnSelector) {
      document.querySelectorAll(nextBtnSelector).forEach((btn) => {
        btn.addEventListener('click', goNext);
      });
    }

    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      if (isDesktop()) return;
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? goNext() : goPrev();
      }
    }, { passive: true });

    window.addEventListener('resize', updateSlider);
    updateSlider();

    return { goTo, goNext, goPrev };
  }

  // Info bar slider
  createSlider({
    trackSelector: '#infoSlider .info-bar__track',
    itemSelector: '.info-bar__item',
    prevBtnSelector: '#infoSlider .slider-btn--prev',
    nextBtnSelector: '#infoSlider .slider-btn--next',
  });

  // Services slider
  createSlider({
    trackSelector: '#servicesSlider',
    itemSelector: '.service-card',
    prevBtnSelector: '.services__nav.slider-btn--prev',
    nextBtnSelector: '.services__nav.slider-btn--next',
  });

  // Logos slider
  createSlider({
    trackSelector: '#logosSlider',
    itemSelector: '.tech-logos__item',
    prevBtnSelector: '.tech-logos__nav.slider-btn--prev',
    nextBtnSelector: '.tech-logos__nav.slider-btn--next',
  });

  // Process slider
  createSlider({
    trackSelector: '#processSlider',
    itemSelector: '.process-step',
    prevBtnSelector: '.process__nav.slider-btn--prev',
    nextBtnSelector: '.process__nav.slider-btn--next',
  });

  // ===== Tech banner scroll button =====
  const scrollBtn = document.querySelector('.tech-banner__scroll');
  const logosSection = document.querySelector('.tech-logos');

  if (scrollBtn && logosSection) {
    scrollBtn.addEventListener('click', () => {
      logosSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // ===== Contact Form =====
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());

      console.log('Form submitted:', data);

      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'SENT!';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        contactForm.reset();
      }, 2500);
    });
  }

  // ===== Header scroll effect =====
  const header = document.getElementById('header');

  if (header) {
    window.addEventListener('scroll', () => {
      header.style.background = window.scrollY > 50
        ? 'rgba(33, 30, 46, 0.95)'
        : 'rgba(33, 30, 46, 0.85)';
    });
  }

  // ===== Smooth anchor offset for fixed header =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 120;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
