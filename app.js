document.addEventListener('DOMContentLoaded', () => {

  // --- 1. TOPBAR SCROLL FROST ---
  const topbar = document.getElementById('topbar');
  if (topbar) {
    const onScroll = () => {
      topbar.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- 2. SCROLL-TRIGGERED EDITORIAL REVEALS ---
  const revealEls = Array.from(document.querySelectorAll('.anim-reveal'));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  revealEls.forEach((el) => revealObserver.observe(el));

  // --- 3. LIVE ANIMATED "REDES SIEMPRE ACTIVAS" TICKER ---
  const tickerEl = document.getElementById('liveActivityTicker');
  if (tickerEl) {
    const activities = [
      'Publicando en Instagram y Facebook...',
      'Historia programada para hoy ✓',
      'Botón directo a WhatsApp activo',
      '30 posts, 10 historias y 1 reel al mes'
    ];
    let idx = 0;
    setInterval(() => {
      tickerEl.classList.add('is-swapping');
      setTimeout(() => {
        idx = (idx + 1) % activities.length;
        tickerEl.textContent = activities[idx];
        tickerEl.classList.remove('is-swapping');
      }, 320);
    }, 2800);
  }

  // --- 4. LIVE PHOTO SPOTLIGHT INSIDE TILTED IPHONE ---
  const photoTiles = Array.from(document.querySelectorAll('#igPhotoGrid .ig-photo-tile'));
  if (photoTiles.length) {
    let tileIdx = 0;
    setInterval(() => {
      photoTiles.forEach((t) => t.classList.remove('is-active'));
      tileIdx = (tileIdx + 1) % photoTiles.length;
      photoTiles[tileIdx].classList.add('is-active');
    }, 2400);
  }

  // --- 5. LIVE WHATSAPP INCOMING MESSAGE TOAST ---
  const waMsgEl = document.getElementById('liveWaMessage');
  const waToast = document.getElementById('liveToastCard');
  if (waMsgEl && waToast) {
    const messages = [
      '"Hola! Vi su publicación en Instagram, ¿tienen disponible hoy?"',
      '"Hola, ¿a qué hora abren mañana? Los vi en Facebook."',
      '"Me interesa cotizar, toqué el link de WhatsApp en su perfil."'
    ];
    let msgIdx = 0;
    setInterval(() => {
      waToast.classList.add('is-swapping');
      setTimeout(() => {
        msgIdx = (msgIdx + 1) % messages.length;
        waMsgEl.textContent = messages[msgIdx];
        waToast.classList.remove('is-swapping');
      }, 340);
    }, 4200);
  }

  // --- 6. INTERACTIVE VERTICAL LILAC TIMELINE ---
  const timelineSteps = Array.from(document.querySelectorAll('#lilacTimeline .timeline-step'));
  if (timelineSteps.length) {
    let activeStep = 0;
    let userPaused = false;

    const setStep = (idx) => {
      timelineSteps.forEach((step, i) => {
        step.classList.toggle('is-active', i === idx);
      });
      activeStep = idx;
    };

    timelineSteps.forEach((step, i) => {
      step.addEventListener('mouseenter', () => {
        userPaused = true;
        setStep(i);
      });
      step.addEventListener('click', () => {
        userPaused = true;
        setStep(i);
      });
    });

    const timelineEl = document.getElementById('lilacTimeline');
    if (timelineEl) {
      timelineEl.addEventListener('mouseleave', () => {
        userPaused = false;
      });
    }

    setInterval(() => {
      if (!userPaused) {
        setStep((activeStep + 1) % timelineSteps.length);
      }
    }, 2600);
  }

  // --- 7. FAQ ACCORDION ---
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // --- 8. QUICK 2-FIELD WHATSAPP FORM ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (document.getElementById('formName')?.value || '').trim();
      const project = (document.getElementById('formProject')?.value || '').trim();

      const message = `Hola equipo VEXO! Quiero activar el Plan de Manejo de Redes de $45.000 + IVA/mes.\n\n` +
                      `Nombre / Negocio: ${name}\n` +
                      `Rubro: ${project}`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/56948991909?text=${encodedMessage}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

});
