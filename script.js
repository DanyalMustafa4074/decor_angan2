/* =========================================
   DECOR AANGAN — Site interactions
========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ----- 1. Sticky nav scroll state ----- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----- 2. Mobile nav toggle ----- */
  const toggle = document.getElementById('navToggle');
  const links  = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
      });
    });
  }

  /* ----- 3. Portfolio filter ----- */
  const filters = document.querySelectorAll('.filter');
  const items   = document.querySelectorAll('.port-item');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      items.forEach(item => {
        if (cat === 'all' || item.dataset.cat === cat) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ----- 4. Reveal-on-scroll ----- */
  const revealTargets = document.querySelectorAll(
    '.section-head, .service-card, .port-item, .process-step, .testi, .about-content, .about-visual, .contact-form, .contact-left, .insta-tile, .parallax-content > *'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.children).filter(c => c.classList.contains('reveal'))
          : [entry.target];
        const i = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${Math.max(0, i * 80)}ms`;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  revealTargets.forEach(el => io.observe(el));

  /* ----- 5. Contact form ----- */
  const form  = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());

      // Pre-build a WhatsApp link with the form details — useful as a quick fallback
      const wa = `https://wa.me/923340668436?text=${encodeURIComponent(
        `Hi Decor Aangan!\n\nName: ${data.name || ''}\nPhone: ${data.phone || ''}\nEmail: ${data.email || ''}\nEvent: ${data.event || ''}\nDate: ${data.date || ''}\n\n${data.message || ''}`
      )}`;

      toast.classList.add('show');
      form.reset();

      // To auto-open WhatsApp after submit, uncomment:
      // setTimeout(() => window.open(wa, '_blank'), 1200);

      setTimeout(() => toast.classList.remove('show'), 5000);

      console.log('Form submitted:', data);
      console.log('Pre-filled WhatsApp link:', wa);
    });
  }

  /* ----- 6. Active link highlight on scroll ----- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const setActive = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        const id = sec.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', setActive, { passive: true });

  /* ----- 7. Parallax effect on banner image ----- */
  const parallaxImgs = document.querySelectorAll('.parallax-img img, .hero-bg-img');
  if (parallaxImgs.length && window.matchMedia('(min-width: 768px)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      parallaxImgs.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const speed = img.classList.contains('hero-bg-img') ? 0.3 : 0.2;
          img.style.transform = `translateY(${y * speed}px) scale(1.1)`;
        }
      });
    }, { passive: true });
  }

});
