document.addEventListener('DOMContentLoaded', () => {
  
  // --- CURRENCY TOGGLE LOGIC ---
  const btnClp = document.getElementById('btnClp');
  const btnUsd = document.getElementById('btnUsd');
  
  // Elements with dual currency pricing
  const priceElements = document.querySelectorAll('[data-clp]');
  // Button links in price cards
  const planButtons = document.querySelectorAll('.price-card .btn-card, .price-card .btn-spec-link');

  let currentCurrency = 'CLP';

  function updateCurrency(currency) {
    if (currentCurrency === currency) return;
    currentCurrency = currency;

    // Toggle active button states
    if (currency === 'CLP') {
      btnClp.classList.add('active');
      btnUsd.classList.remove('active');
    } else {
      btnUsd.classList.add('active');
      btnClp.classList.remove('active');
    }

    // Animate and update prices
    priceElements.forEach(el => {
      // Small fade-out/fade-in animation using opacity
      el.style.opacity = '0';
      
      setTimeout(() => {
        if (currency === 'CLP') {
          el.textContent = el.getAttribute('data-clp');
        } else {
          el.textContent = el.getAttribute('data-usd');
        }
        el.style.opacity = '1';
      }, 200);
    });

    // Update WhatsApp links to include the selected currency
    planButtons.forEach(btn => {
      const originalHref = btn.getAttribute('href');
      if (!originalHref) return;

      // Extract the plan name or base text
      let url = new URL(originalHref);
      let text = url.searchParams.get('text');
      
      if (text) {
        // Remove previous currency mentions if any
        text = text.replace(/ en CLP$/i, '').replace(/ en USD$/i, '');
        // Append current currency
        text = `${text} en ${currency}`;
        url.searchParams.set('text', text);
        btn.setAttribute('href', url.toString());
      }
    });
  }

  if (btnClp && btnUsd) {
    btnClp.addEventListener('click', () => updateCurrency('CLP'));
    btnUsd.addEventListener('click', () => updateCurrency('USD'));
  }


  // --- INTERSECTION OBSERVER FOR SCROLL REVEALS ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  // --- FLOATING WHATSAPP BUTTON SCROLL REVEAL ---
  const whatsappFloating = document.getElementById('whatsappFloating');

  if (whatsappFloating) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        whatsappFloating.classList.add('visible');
      } else {
        whatsappFloating.classList.remove('visible');
      }
    });
  }


  // --- CONTACT FORM WHATSAPP SUBMISSION ---
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const project = document.getElementById('formProject').value.trim();

      // Premium WhatsApp message formatting with clear layout and emojis
      const message = `🔥 *NUEVA SOLICITUD DE ESTRATEGIA DIGITAL* 🔥\n` +
                      `-----------------------------------------------\n\n` +
                      `👤 *Nombre:* ${name}\n` +
                      `📧 *Email:* ${email}\n` +
                      `🚀 *Proyecto:* ${project}\n\n` +
                      `-----------------------------------------------\n` +
                      `¡Hola! Me gustaría coordinar una cotización y conocer la estrategia ideal de crecimiento en redes sociales para mi marca.`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/56948991909?text=${encodedMessage}`;

      // Open in new tab/window
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // --- BACKGROUND 3D CONCENTRIC PARTICLE ORBITS (Antigravity Rings Effect) ---
  const initHeroParticles = () => {
    const canvas = document.getElementById('heroCanvas');
    const heroSection = document.getElementById('heroSection');
    if (!canvas || !heroSection) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;
    let time = 0;

    const mouse = {
      x: null,
      y: null,
      active: false,
      radius: 220 // Gravity well warp radius
    };

    // Resize canvas and update centers
    let centerX = canvas.width / 2;
    let centerY = canvas.height / 2;

    const resizeCanvas = () => {
      canvas.width = heroSection.offsetWidth;
      canvas.height = heroSection.offsetHeight;
      centerX = canvas.width / 2;
      centerY = canvas.height / 2;
      initParticles();
    };

    // Particle class for 3D concentric orbits
    class Particle {
      constructor(angle, ringIndex, totalRings) {
        this.angle = angle;
        this.ringIndex = ringIndex;
        
        // Concentric base radii: inner (120px), middle (210px), outer (310px)
        const baseRadii = [120, 210, 310];
        this.baseRadius = baseRadii[ringIndex] || (100 + ringIndex * 90);
        
        // Angular velocity (Kepler's Law simulation: inner rings rotate faster!)
        this.speed = (0.003 + (totalRings - ringIndex) * 0.002) * (Math.random() * 0.3 + 0.85);
        
        // Base properties
        this.radius = Math.random() * 1.2 + 0.8; // 0.8px to 2px particles
        this.baseAlpha = Math.random() * 0.4 + 0.35; // 0.35 to 0.75 base opacity
        
        // Define colors based on the ring index matching antigravity.google theme
        const colors = [
          'rgba(255, 255, 255, alpha)',      // Inner Ring: Glowing white/silver
          'rgba(113, 137, 255, alpha)',      // Middle Ring: Soft electric blue
          'rgba(48, 116, 249, alpha)'        // Outer Ring: Deep cobalt blue
        ];
        this.color = colors[ringIndex % colors.length];
        
        // Random offset for organic 3D wave morphing
        this.wavePhase = Math.random() * Math.PI * 2;
      }

      draw() {
        // 1. Organic ripple morphing: Sine wave distortion of base radius over time
        const wave = Math.sin(this.angle * 3 + time * 1.2 + this.wavePhase) * (this.baseRadius * 0.06);
        const r = this.baseRadius + wave;

        // 2. Base 3D coordinates in orbital plane (X, Y in orbit, Z as slight waving)
        const x = r * Math.cos(this.angle);
        const y = r * Math.sin(this.angle);
        const z = Math.sin(this.angle * 2.5 + time * 0.8) * (this.baseRadius * 0.08);

        // 3. 3D Rotations (Tilt the orbits in space for 3D depth)
        // Tilt around X-axis (Pitch = 60 degrees) and Y-axis (Yaw = 18 degrees)
        const cosPitch = Math.cos(1.05); // 60 degrees
        const sinPitch = Math.sin(1.05);
        const cosYaw = Math.cos(0.31);   // 18 degrees
        const sinYaw = Math.sin(0.31);

        // Apply pitch (rotation around X)
        let x1 = x;
        let y1 = y * cosPitch - z * sinPitch;
        let z1 = y * sinPitch + z * cosPitch;

        // Apply yaw (rotation around Y)
        let x2 = x1 * cosYaw - z1 * sinYaw;
        let y2 = y1;
        let z2 = x1 * sinYaw + z1 * cosYaw;

        // 4. Perspective Projection
        const focalLength = 550;
        const scale = focalLength / (focalLength + z2);
        
        let screenX = centerX + x2 * scale;
        let screenY = centerY + y2 * scale;

        // 5. Gravitational Warp Interaction (Lens distortion around cursor)
        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const dx = screenX - mouse.x;
          const dy = screenY - mouse.y;
          const distance = Math.hypot(dx, dy);

          if (distance < mouse.radius) {
            // Gravitational distortion force: stronger when closer
            const force = (mouse.radius - distance) / mouse.radius;
            const pushAngle = Math.atan2(dy, dx);
            
            // Push particles outward slightly to warp the rings around the cursor,
            // simulating a gravitational lens distortion
            const warpDist = force * 40 * scale;
            screenX += Math.cos(pushAngle) * warpDist;
            screenY += Math.sin(pushAngle) * warpDist;
          }
        }

        // 6. Draw projected particle with depth shading
        // Deeper particles (positive z2) are fainter, closer particles (negative z2) are brighter
        const depthAlpha = (1.1 - (z2 / this.baseRadius)) * 0.5 * this.baseAlpha;
        const alpha = Math.max(0.1, Math.min(0.9, depthAlpha));

        ctx.beginPath();
        // Particle size scales with perspective depth
        ctx.arc(screenX, screenY, this.radius * scale, 0, Math.PI * 2);
        ctx.fillStyle = this.color.replace('alpha', alpha.toFixed(2));
        ctx.fill();
      }

      update() {
        // Rotate along the orbit
        this.angle += this.speed;
        if (this.angle > Math.PI * 2) this.angle -= Math.PI * 2;
      }
    }

    // Initialize concentric orbits
    const initParticles = () => {
      particles = [];
      const totalRings = 3;
      
      // Particle densities per ring
      const ringDensities = [150, 250, 350];

      for (let ringIndex = 0; ringIndex < totalRings; ringIndex++) {
        const count = ringDensities[ringIndex];
        for (let i = 0; i < count; i++) {
          // Distribute angles evenly with a small random jitter for natural organic dispersion
          const baseAngle = (i / count) * Math.PI * 2;
          const jitter = (Math.random() - 0.5) * (Math.PI * 2 / count) * 0.4;
          particles.push(new Particle(baseAngle + jitter, ringIndex, totalRings));
        }
      }
    };

    // Main animation loop
    const animate = () => {
      // Clean clear for crisp particles
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      time += 0.015; // Increment time for orbit animations

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Track mouse coordinates on hero section
    heroSection.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });

    heroSection.addEventListener('mouseenter', () => {
      mouse.active = true;
    });

    heroSection.addEventListener('mouseleave', () => {
      mouse.active = false;
      mouse.x = null;
      mouse.y = null;
    });

    // Handle window resizing
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        resizeCanvas();
      }, 150);
    });

    // Start
    resizeCanvas();
    animate();
  };

  initHeroParticles();

});
