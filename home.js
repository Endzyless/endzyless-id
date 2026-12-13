/* =================================
   ENDZYLESS HOMEPAGE 2.0
   INTERACTION & ANIMATION
================================= */

document.addEventListener('DOMContentLoaded', function () {

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );


  /* =================================
     LUCIDE ICONS
  ================================= */

  function refreshIcons() {

    if (window.lucide) {
      window.lucide.createIcons();
    }

  }

  refreshIcons();


  /* =================================
     MOBILE NAVIGATION
  ================================= */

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

      if (window.innerWidth > 768 &&
          navbar.classList.contains('active')) {

        updateMenu(false);

      }

    });

    updateMenu(false);

  }


  /* =================================
     SCROLL PROGRESS BAR
  ================================= */

  const progressBar = document.querySelector('.scroll-progress');

  function updateScrollProgress() {

    if (!progressBar) return;

    const scrollTop = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const progress = scrollHeight > 0
      ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100))
      : 0;

    progressBar.style.width = progress + '%';

  }


  /* =================================
     BACK TO TOP
  ================================= */

  const backToTop = document.querySelector('.back-to-top');

  function updateBackToTop() {

    if (!backToTop) return;

    backToTop.classList.toggle(
      'visible',
      window.scrollY > 500
    );

  }

  if (backToTop) {

    backToTop.addEventListener('click', function () {

      window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches
          ? 'instant'
          : 'smooth'
      });

    });

  }


  /* =================================
     ACTIVE NAVIGATION
  ================================= */

  const navigationLinks = Array.from(
    document.querySelectorAll('#navbar a')
  );

  const navigationSections = [
    'produk',
    'layanan',
    'tentang',
    'kontak'
  ].map(function (id) {

    return document.getElementById(id);

  }).filter(Boolean);

  function updateActiveNavigation() {

    let currentSection = '';

    const scrollPosition = window.scrollY + 160;

    navigationSections.forEach(function (section) {

      if (scrollPosition >= section.offsetTop) {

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


  /* =================================
     OPTIMIZED SCROLL EVENT
  ================================= */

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


  /* =================================
     SCROLL REVEAL ANIMATION
  ================================= */

  const revealElements = document.querySelectorAll(
    '.hero-content,' +
    '.hero-visual,' +
    '.home-section-heading,' +
    '.store-banner,' +
    '.store-category-card,' +
    '.service-card,' +
    '.about-layout,' +
    '.philosophy-card,' +
    '.why-endzyless,' +
    '.process-card,' +
    '.faq-list,' +
    '.contact'
  );

  if (
    'IntersectionObserver' in window &&
    !reducedMotion.matches
  ) {

    const revealObserver = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add('is-visible');

            revealObserver.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.08
      }

    );

    revealElements.forEach(function (element) {

      element.classList.add('home-reveal');

      revealObserver.observe(element);

    });


    /* STAGGERED CARD ANIMATION */

    const cardGroups = document.querySelectorAll(
      '.services-grid,' +
      '.philosophy-grid,' +
      '.store-categories,' +
      '.process-grid'
    );

    cardGroups.forEach(function (group) {

      Array.from(group.children).forEach(
        function (card, index) {

          card.style.transitionDelay =
            Math.min(index * 0.12, 0.36) + 's';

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


  /* =================================
     ANIMATED TESTIMONIAL COUNTER
  ================================= */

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

      const currentValue = Math.floor(target * easing);

      element.textContent = currentValue + suffix;

      if (progress < 1) {

        window.requestAnimationFrame(updateCounter);

      } else {

        element.textContent = target + suffix;

      }

    }

    window.requestAnimationFrame(updateCounter);

  }

  if (
    'IntersectionObserver' in window &&
    !reducedMotion.matches
  ) {

    const counterObserver = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            animateCounter(entry.target);

            counterObserver.unobserve(entry.target);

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

  }


  /* =================================
     RUNNING TEXT CONTROL
  ================================= */

  const marquee = document.querySelector('.home-marquee');

  const marqueeToggle = document.querySelector('.marquee-toggle');

  if (marquee && marqueeToggle) {

    function updateMarqueeButton() {

      const isPaused = marquee.classList.contains('is-paused');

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

      marquee.classList.toggle('is-paused');

      updateMarqueeButton();

    });

    function syncMotionPreference() {

      marqueeToggle.hidden = reducedMotion.matches;

      marqueeToggle.style.display =
        reducedMotion.matches ? 'none' : '';

      if (reducedMotion.matches) {

        marquee.classList.add('is-paused');

      }

      updateMarqueeButton();

    }

    syncMotionPreference();

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(
        'change',
        syncMotionPreference
      );

    }

  }


  /* =================================
     FAQ ACCORDION
  ================================= */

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


  /* =================================
     HERO ECOSYSTEM INTERACTION
  ================================= */

  const ecosystemItems = document.querySelectorAll(
    '.ecosystem-item[data-target]'
  );

  ecosystemItems.forEach(function (item) {

    item.addEventListener('click', function () {

      const targetId = item.dataset.target;

      const targetSection = document.getElementById(targetId);

      if (!targetSection) return;

      targetSection.scrollIntoView({

        behavior: reducedMotion.matches
          ? 'instant'
          : 'smooth',

        block: 'start'

      });

    });

  });


  /* =================================
     DYNAMIC FOOTER YEAR
  ================================= */

  const footerYear = document.querySelector('#footer-year');

  if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

  }


  /* =================================
     FINAL INITIALIZATION
  ================================= */

  refreshIcons();

  updateScrollProgress();

  updateBackToTop();

  updateActiveNavigation();

});
