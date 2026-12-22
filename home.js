/* =========================================
   ENDZYLESS HOMEPAGE 2.0
   INTERACTION & ANIMATION
========================================= */

document.addEventListener('DOMContentLoaded', function () {

  'use strict';

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );


  /* =========================================
     LUCIDE ICONS
  ========================================= */

  function refreshIcons() {

    if (window.lucide) {
      window.lucide.createIcons();
    }

  }

  refreshIcons();


  /* =========================================
     MOBILE NAVIGATION
  ========================================= */

  const menuToggle = document.querySelector('.menu-toggle');
  const navbar = document.querySelector('#navbar');

  function updateMenu(isOpen) {

    if (!menuToggle || !navbar) return;

    navbar.classList.toggle('active', isOpen);

    menuToggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu' : 'Buka menu'
    );

    menuToggle.innerHTML = window.lucide
      ? '<i data-lucide="' + (isOpen ? 'x' : 'menu') + '"></i>'
      : (isOpen ? '✕' : '☰');

    refreshIcons();

  }

  if (menuToggle && navbar) {

    menuToggle.addEventListener('click', function () {

      const isOpen = navbar.classList.contains('active');

      updateMenu(!isOpen);

    });

    navbar.querySelectorAll('a').forEach(function (link) {

      link.addEventListener('click', function () {

        updateMenu(false);

      });

    });

    document.addEventListener('click', function (event) {

      if (
        navbar.classList.contains('active') &&
        !navbar.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {

        updateMenu(false);

      }

    });

    document.addEventListener('keydown', function (event) {

      if (
        event.key === 'Escape' &&
        navbar.classList.contains('active')
      ) {

        updateMenu(false);
        menuToggle.focus();

      }

    });

    window.addEventListener('resize', function () {

      if (
        window.innerWidth > 768 &&
        navbar.classList.contains('active')
      ) {

        updateMenu(false);

      }

    });

    updateMenu(false);

  }


  /* =========================================
     SCROLL PROGRESS
  ========================================= */

  const progressBar = document.querySelector('.scroll-progress');

  function updateScrollProgress() {

    if (!progressBar) return;

    const scrollTop = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const progress = scrollHeight > 0
      ? Math.min(
          100,
          Math.max(0, (scrollTop / scrollHeight) * 100)
        )
      : 0;

    progressBar.style.width = progress + '%';

  }


  /* =========================================
     BACK TO TOP
  ========================================= */

  const backToTop = document.querySelector('.back-to-top');

  function updateBackToTop() {

    if (!backToTop) return;

    backToTop.classList.toggle(
      'visible',
      window.scrollY > 450
    );

  }

  if (backToTop) {

    backToTop.addEventListener('click', function () {

      window.scrollTo({

        top: 0,

        behavior: reducedMotion.matches
          ? 'auto'
          : 'smooth'

      });

    });

  }


  /* =========================================
     DYNAMIC ACTIVE NAVIGATION
  ========================================= */

  const navigationLinks = Array.from(
    document.querySelectorAll('#navbar a')
  );

  const navigationSections = navigationLinks
    .map(function (link) {

      const href = link.getAttribute('href');

      if (!href || !href.startsWith('#')) return null;

      return document.getElementById(href.slice(1));

    })
    .filter(Boolean);

  function updateActiveNavigation() {

    if (!navigationLinks.length) return;

    let currentSection = '';

    const scrollPosition = window.scrollY + 160;

    navigationSections.forEach(function (section) {

      const sectionTop =
        section.getBoundingClientRect().top +
        window.scrollY;

      if (scrollPosition >= sectionTop) {

        currentSection = section.id;

      }

    });

    navigationLinks.forEach(function (link) {

      const href = link.getAttribute('href');

      const isHome =
        href === 'index.html' ||
        href === '#home' ||
        href === '#';

      const isActive = currentSection
        ? href === '#' + currentSection
        : isHome;

      link.classList.toggle('is-active', isActive);

      if (isActive) {

        link.setAttribute(
          'aria-current',
          isHome ? 'page' : 'location'
        );

      } else {

        link.removeAttribute('aria-current');

      }

    });

  }


  /* =========================================
     OPTIMIZED SCROLL EVENT
  ========================================= */

  let scrollTicking = false;

  function handleScroll() {

    if (scrollTicking) return;

    scrollTicking = true;

    window.requestAnimationFrame(function () {

      updateScrollProgress();

      updateBackToTop();

      updateActiveNavigation();

      scrollTicking = false;

    });

  }

  window.addEventListener(
    'scroll',
    handleScroll,
    { passive: true }
  );

  window.addEventListener('resize', handleScroll);

  handleScroll();


  /* =========================================
     SCROLL REVEAL ANIMATION
  ========================================= */

  const revealElements = document.querySelectorAll(

    '.hero-content,' +
    '.hero-visual,' +
    '.section-heading,' +
    '.brand-intro-copy,' +
    '.brand-intro-visual,' +
    '.solution-card,' +
    '.solutions-note,' +
    '.why-copy,' +
    '.why-point,' +
    '.process-card,' +
    '.faq-list,' +
    '.contact-content'

  );

  if (
    'IntersectionObserver' in window &&
    !reducedMotion.matches
  ) {

    const revealObserver = new IntersectionObserver(

      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.remove(
              'reveal-pending'
            );

            entry.target.classList.add(
              'is-visible'
            );

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
      }

    );

    revealElements.forEach(function (element) {

      element.classList.add('reveal-on-scroll');

      element.classList.add('reveal-pending');

      revealObserver.observe(element);

    });


    /* STAGGERED CARD ANIMATION */

    const cardGroups = document.querySelectorAll(

      '.solutions-grid,' +
      '.why-points,' +
      '.process-grid'

    );

    cardGroups.forEach(function (group) {

      Array.from(group.children).forEach(
        function (card, index) {

          card.style.transitionDelay =
            Math.min(index * 0.10, 0.3) + 's';

          card.addEventListener(
            'transitionend',
            function resetDelay(event) {

              if (
                event.target === card &&
                event.propertyName === 'opacity'
              ) {

                card.style.transitionDelay = '0s';

                card.removeEventListener(
                  'transitionend',
                  resetDelay
                );

              }

            }
          );

        }
      );

    });

  }


  /* =========================================
     ANIMATED NUMBER COUNTER
  ========================================= */

  const counters = document.querySelectorAll('[data-count]');

  function animateCounter(element) {

    const target = Number(element.dataset.count);

    if (!Number.isFinite(target) || target < 0) return;

    const suffix = element.dataset.suffix || '';

    const duration = 1800;

    if (reducedMotion.matches) {

      element.textContent = target + suffix;

      return;

    }

    let startTime = null;

    function updateCounter(timestamp) {

      if (startTime === null) {

        startTime = timestamp;

      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easing = 1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(
        target * easing
      );

      element.textContent = currentValue + suffix;

      if (progress < 1) {

        window.requestAnimationFrame(updateCounter);

      } else {

        element.textContent = target + suffix;

      }

    }

    window.requestAnimationFrame(updateCounter);

  }

  if ('IntersectionObserver' in window) {

    const counterObserver = new IntersectionObserver(

      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            animateCounter(entry.target);

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.5
      }

    );

    counters.forEach(function (counter) {

      counterObserver.observe(counter);

    });

  } else {

    counters.forEach(animateCounter);

  }


  /* =========================================
     RUNNING TEXT CONTROL
     FIXED PLAY / PAUSE
  ========================================= */

  const marquee = document.querySelector('.home-marquee');

  const marqueeTrack = marquee
    ? marquee.querySelector('.marquee-track')
    : null;

  const marqueeToggle = document.querySelector('.marquee-toggle');

  if (marquee && marqueeTrack && marqueeToggle) {

    function updateMarqueeButton() {

      const isPaused =
        reducedMotion.matches ||
        marquee.classList.contains('is-paused');

      /*
        INLINE CONTROL PREVENTS HOVER CSS
        FROM BLOCKING THE RESUME BUTTON.
      */

      marqueeTrack.style.animationPlayState =
        isPaused ? 'paused' : 'running';

      marqueeToggle.setAttribute(
        'aria-pressed',
        String(isPaused)
      );

      marqueeToggle.setAttribute(
        'aria-label',
        isPaused
          ? 'Jalankan animasi teks'
          : 'Jeda animasi teks'
      );

      marqueeToggle.innerHTML = window.lucide
        ? '<i data-lucide="' +
          (isPaused ? 'play' : 'pause') +
          '"></i>'
        : (isPaused ? '▶' : 'Ⅱ');

      refreshIcons();

    }


    marqueeToggle.addEventListener('click', function () {

      if (reducedMotion.matches) return;

      marquee.classList.toggle('is-paused');

      updateMarqueeButton();

    });


    function syncMotionPreference() {

      marqueeToggle.hidden = reducedMotion.matches;

      if (reducedMotion.matches) {

        marquee.classList.add('is-paused');

      } else {

        marquee.classList.remove('is-paused');

      }

      updateMarqueeButton();

    }

    syncMotionPreference();

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(
        'change',
        syncMotionPreference
      );

    } else if (reducedMotion.addListener) {

      reducedMotion.addListener(
        syncMotionPreference
      );

    }

  }


  /* =========================================
     FAQ ACCORDION
  ========================================= */

  const faqItems = document.querySelectorAll(
    '.faq-list details'
  );

  faqItems.forEach(function (item) {

    item.addEventListener('toggle', function () {

      if (!item.open) return;

      faqItems.forEach(function (otherItem) {

        if (otherItem !== item) {

          otherItem.open = false;

        }

      });

    });

  });


  /* =========================================
     DYNAMIC FOOTER YEAR
  ========================================= */

  const footerYear = document.querySelector('#footer-year');

  if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

  }


  /* =========================================
     FINAL INITIALIZATION
  ========================================= */

  refreshIcons();

  updateScrollProgress();

  updateBackToTop();

  updateActiveNavigation();

});
