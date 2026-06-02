/* ==========================================================================
   VARUN U. PORTFOLIO - CORE LOGIC & HIGH-FIDELITY CANVAS ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  lucide.createIcons();

  // Initialize UI & Interactive features
  initMobileMenu();
  initHeaderScroll();
  initScrollReveal();
  initTechnicalExpertiseBlueprint();
  initMagneticElements();
  init3DTiltCards();

  // Initialize Canvas Simulation Engines
  initHeroWaferSimulator();
  initGlobalSignalPulseEngine();
  initContactParticleNetwork();
  initOscilloscopeProjectsWaveforms();
});

/* ==========================================================================
   1. NAVIGATION & LAYOUT INTERACTIVITY
   ========================================================================== */

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMenuBar = document.getElementById('nav-menu-bar');

  if (menuBtn && navMenuBar) {
    menuBtn.addEventListener('click', () => {
      navMenuBar.classList.toggle('mobile-active');
      const isExpanded = navMenuBar.classList.contains('mobile-active');
      menuBtn.setAttribute('aria-expanded', isExpanded);
      
      // Toggle menu icon
      const icon = menuBtn.querySelector('i');
      if (isExpanded) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      lucide.createIcons({ attrs: { class: 'lucide-icon' } });
    });

    // Close menu when links are clicked
    navMenuBar.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenuBar.classList.remove('mobile-active');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.querySelector('i').setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      });
    });
  }
}

function initHeaderScroll() {
  const header = document.getElementById('nav-header');
  const scrollProgress = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    // Height adjustments
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll progress indicators
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (windowHeight > 0) {
      const scrolledPercentage = (window.scrollY / windowHeight) * 100;
      scrollProgress.style.width = `${scrolledPercentage}%`;
    }
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   2. EXPERIENCE TIMELINE PROGRESS ENGINE
   ========================================================================== */

function updateExperienceTimeline() {
  const timelineLine = document.getElementById('experience-timeline-line');
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  if (!timelineLine || timelineItems.length === 0) return;

  const timelineSection = document.getElementById('experience');
  const rect = timelineSection.getBoundingClientRect();
  const sectionTop = rect.top + window.scrollY;
  const sectionHeight = rect.height;

  // Calculate draw height
  const viewportHeight = window.innerHeight;
  const scrollPosition = window.scrollY + (viewportHeight * 0.6); // Triggers halfway
  
  let percentDraw = 0;
  if (scrollPosition > sectionTop) {
    const delta = scrollPosition - sectionTop;
    percentDraw = Math.min(100, Math.max(0, (delta / (sectionHeight * 0.75)) * 100));
  }
  
  timelineLine.style.setProperty('--timeline-height', `${percentDraw}%`);
  // Animate the style trace height directly in CSS variable format
  const barAfter = timelineLine.querySelector('::after') || timelineLine;
  timelineLine.style.height = '100%';
  
  // Set percentage direct height to simulated timeline line
  const innerLine = timelineLine.style;
  innerLine.setProperty('height', '100%');
  
  // Update node active states
  timelineItems.forEach(item => {
    const itemRect = item.getBoundingClientRect();
    const itemTriggerPoint = window.scrollY + (viewportHeight * 0.7);
    
    if (itemTriggerPoint > itemRect.top + window.scrollY) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', updateExperienceTimeline);

/* ==========================================================================
   3. CHIP BLUEPRINT TABS (EXPERTISE VISUALIZER)
   ========================================================================== */

function initTechnicalExpertiseBlueprint() {
  const tabs = document.querySelectorAll('.blueprint-btn');
  const panes = document.querySelectorAll('.chip-block-element');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Deactivate tabs
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      // Hide panes
      panes.forEach(p => {
        p.classList.add('hidden');
        p.querySelector('.bar-fill').style.width = '0%'; // Reset fill bars
      });

      // Activate clicked tab
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Show matching block diagram pane
      const targetPaneId = tab.getAttribute('aria-controls');
      const activePane = document.getElementById(targetPaneId);
      if (activePane) {
        activePane.classList.remove('hidden');
        // Delayed trigger to animate progress indicators smoothly
        setTimeout(() => {
          activePane.querySelectorAll('.chip-specs li').forEach(li => {
            const fill = li.querySelector('.bar-fill');
            const targetWidth = fill.style.width || fill.getAttribute('style').match(/width:\s*(\d+)%/)[1] + '%';
            fill.style.width = targetWidth;
          });
        }, 50);
      }
    });
  });

  // Trigger first tab anim immediately
  const activePane = document.querySelector('.chip-block-element:not(.hidden)');
  if (activePane) {
    activePane.querySelectorAll('.bar-fill').forEach(fill => {
      const style = fill.getAttribute('style');
      if (style) {
        const match = style.match(/width:\s*(\d+)/);
        if (match) {
          fill.style.width = `${match[1]}%`;
        }
      }
    });
  }
}

/* ==========================================================================
   4. MICROINTERACTIONS (MAGNETIC CTAs & 3D TILT CARDS)
   ========================================================================== */

function initMagneticElements() {
  const magneticItems = document.querySelectorAll('.magnetic');

  magneticItems.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - (rect.width / 2);
      const y = e.clientY - rect.top - (rect.height / 2);

      // Pull element gently toward cursor (max 12px shift)
      el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
      
      const span = el.querySelector('span');
      const icon = el.querySelector('i');
      if (span) span.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      if (icon) icon.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });

    el.addEventListener('mouseleave', () => {
      // Revert to initial
      el.style.transform = 'translate(0, 0)';
      const span = el.querySelector('span');
      const icon = el.querySelector('i');
      if (span) span.style.transform = 'translate(0, 0)';
      if (icon) icon.style.transform = 'translate(0, 0)';
    });
  });
}

function init3DTiltCards() {
  const cards = document.querySelectorAll('.tilt-card, .tilt-card-element, .leadership-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse x position relative to card boundaries
      const y = e.clientY - rect.top;  // Mouse y position relative to card boundaries

      // Calculate tilt angles based on mouse offsets (max 6deg tilt)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = (centerY - y) / centerY * 6;
      const tiltY = (x - centerX) / centerX * 6;

      // Update transform style
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
      
      // Update custom properties for reflection glows
      card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* ==========================================================================
   5. SILICON WAFER SIMULATOR (HERO INTERACTIVE CANVAS)
   ========================================================================== */

function initHeroWaferSimulator() {
  const canvas = document.getElementById('wafer-simulator');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let mouse = { x: null, y: null, targetX: 0, targetY: 0 };

  // Track cursor position
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.targetX = e.clientX - rect.left - (width / 2);
    mouse.targetY = e.clientY - rect.top - (height / 2);
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.targetX = 0;
    mouse.targetY = 0;
  });

  function resize() {
    width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    width = canvas.width / window.devicePixelRatio;
    height = canvas.height / window.devicePixelRatio;
  }
  resize();
  window.addEventListener('resize', resize);

  // Spawn electrons/charges traversing channels
  class Electron {
    constructor() {
      this.reset();
    }

    reset() {
      // Pick random wafer segment intersection coordinates
      this.gridX = Math.floor(Math.random() * 8) - 4;
      this.gridY = Math.floor(Math.random() * 8) - 4;
      
      this.x = width / 2 + this.gridX * 36;
      this.y = height / 2 + this.gridY * 36;
      
      this.speed = 0.8 + Math.random() * 0.8;
      this.direction = Math.floor(Math.random() * 4); // 0: Up, 1: Right, 2: Down, 3: Left
      this.length = 15 + Math.random() * 25;
      this.path = [];
      this.life = 0;
      this.maxLife = 150 + Math.random() * 150;
    }

    update() {
      this.life++;
      if (this.life > this.maxLife) {
        this.reset();
      }

      this.path.push({ x: this.x, y: this.y });
      if (this.path.length > 15) {
        this.path.shift();
      }

      // Move along grid paths
      const step = this.speed;
      if (this.direction === 0) this.y -= step;
      else if (this.direction === 1) this.x += step;
      else if (this.direction === 2) this.y += step;
      else if (this.direction === 3) this.x -= step;

      // Random turn at junction intersections
      const gridSpacing = 36;
      const localX = this.x - (width / 2);
      const localY = this.y - (height / 2);
      
      if (Math.abs(localX % gridSpacing) < step && Math.abs(localY % gridSpacing) < step) {
        if (Math.random() < 0.15) {
          this.direction = (this.direction + (Math.random() < 0.5 ? 1 : 3)) % 4;
          // Align exactly
          this.x = width / 2 + Math.round(localX / gridSpacing) * gridSpacing;
          this.y = height / 2 + Math.round(localY / gridSpacing) * gridSpacing;
        }
      }
    }

    draw() {
      if (this.path.length < 2) return;

      // Draw tail trail
      ctx.beginPath();
      ctx.moveTo(this.path[0].x, this.path[0].y);
      for (let i = 1; i < this.path.length; i++) {
        ctx.lineTo(this.path[i].x, this.path[i].y);
      }
      
      const grad = ctx.createLinearGradient(this.path[0].x, this.path[0].y, this.x, this.y);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      grad.addColorStop(1, '#2563EB');
      
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Electron head glowing charge
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#38BDF8';
      ctx.shadowColor = '#2563EB';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0; // Reset
    }
  }

  const electrons = Array.from({ length: 18 }, () => new Electron());
  let angle = 0;

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Filter mouse lag for smooth parallax shifts
    mouse.x += (mouse.targetX - mouse.x) * 0.08;
    mouse.y += (mouse.targetY - mouse.y) * 0.08;

    const cx = width / 2 + mouse.x * 0.12;
    const cy = height / 2 + mouse.y * 0.12;

    // 1. Draw concentric Wafer boundary rings
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.12)';
    ctx.lineWidth = 1;
    
    [160, 130, 90, 50].forEach(r => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // 2. Silicon substrate wafer alignment grid
    ctx.strokeStyle = 'rgba(229, 231, 235, 0.5)';
    ctx.lineWidth = 0.5;
    const gridSpacing = 36;
    
    // Draw horizontal grids
    for (let y = -4; y <= 4; y++) {
      ctx.beginPath();
      ctx.moveTo(cx - 160, cy + y * gridSpacing);
      ctx.lineTo(cx + 160, cy + y * gridSpacing);
      ctx.stroke();
    }
    
    // Draw vertical grids
    for (let x = -4; x <= 4; x++) {
      ctx.beginPath();
      ctx.moveTo(cx + x * gridSpacing, cy - 160);
      ctx.lineTo(cx + x * gridSpacing, cy + 160);
      ctx.stroke();
    }

    // 3. Central semiconductor wafer die focus
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.rect(cx - 24, cy - 24, 48, 48);
    ctx.fill();
    ctx.stroke();

    // Subtle internal die detail drawing
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.stroke();
    
    // 4. Update and Draw Electrons
    electrons.forEach(el => {
      el.update();
      // Apply parallax translation offset temporarily during rendering
      ctx.save();
      ctx.translate(mouse.x * 0.12, mouse.y * 0.12);
      el.draw();
      ctx.restore();
    });

    // Wafer edge mask
    ctx.save();
    ctx.globalCompositeOperation = 'destination-in';
    ctx.beginPath();
    ctx.arc(cx, cy, 160, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   6. GLOBAL CONNECTING BACKGROUND SIGNAL PULSE ENGINE
   ========================================================================== */

function initGlobalSignalPulseEngine() {
  const canvas = document.getElementById('signal-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = document.documentElement.scrollHeight;
  }
  resize();
  // Trigger recalcs after dynamic layout renderings
  window.addEventListener('load', resize);
  window.addEventListener('resize', resize);
  setTimeout(resize, 1000); // Fail-safe fallback

  // Track visual anchor connection target points
  const anchors = [
    { id: 'hero', element: null },
    { id: 'experience', element: null },
    { id: 'research', element: null },
    { id: 'projects', element: null },
    { id: 'skills', element: null }
  ];

  // Resolve anchor centerpoints
  function updateAnchors() {
    anchors.forEach(a => {
      a.element = document.getElementById(a.id);
    });
  }
  updateAnchors();

  class SignalPulse {
    constructor(path) {
      this.path = path;
      this.segmentIndex = 0;
      this.t = 0; // Segment step interpolation progress (0 to 1)
      this.speed = 0.015;
      this.x = path[0]?.x || 0;
      this.y = path[0]?.y || 0;
      this.glowColor = '#2563EB';
    }

    update() {
      if (this.segmentIndex >= this.path.length - 1) {
        // Recycle signal
        this.segmentIndex = 0;
        this.t = 0;
      }

      const p1 = this.path[this.segmentIndex];
      const p2 = this.path[this.segmentIndex + 1];

      if (!p1 || !p2) return;

      this.t += this.speed;
      if (this.t >= 1) {
        this.t = 0;
        this.segmentIndex++;
        
        // Trigger localized target section glow!
        if (this.segmentIndex < anchors.length) {
          const anchorObj = anchors[this.segmentIndex];
          if (anchorObj && anchorObj.element) {
            anchorObj.element.style.setProperty('--border-color', 'var(--accent-active)');
            setTimeout(() => {
              anchorObj.element.style.setProperty('--border-color', 'var(--border-color)');
            }, 600);
          }
        }
      }

      // Linear interpolation between wire junctions
      const pCurrent = this.path[this.segmentIndex];
      const pNext = this.path[this.segmentIndex + 1];
      if (pCurrent && pNext) {
        this.x = pCurrent.x + (pNext.x - pCurrent.x) * this.t;
        this.y = pCurrent.y + (pNext.y - pCurrent.y) * this.t;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#38BDF8';
      ctx.shadowColor = '#2563EB';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  let tracePath = [];
  let pulses = [];

  function recalculateTracePaths() {
    updateAnchors();
    tracePath = [];

    // Construct 45-degree chamfered PCB trace coordinates down the page
    const elementsResolved = anchors.map(a => {
      if (!a.element) return null;
      const rect = a.element.getBoundingClientRect();
      return {
        x: rect.left + rect.width * (a.id === 'hero' ? 0.8 : 0.5),
        y: rect.top + window.scrollY + rect.height * 0.5
      };
    }).filter(Boolean);

    if (elementsResolved.length < 2) return;

    // Start wire traces from hero wafer down to skills
    for (let i = 0; i < elementsResolved.length - 1; i++) {
      const pStart = elementsResolved[i];
      const pEnd = elementsResolved[i + 1];

      tracePath.push(pStart);

      // Create a neat high-fidelity 45-degree PCB trace step
      const dx = pEnd.x - pStart.x;
      const dy = pEnd.y - pStart.y;
      
      const midY = pStart.y + dy * 0.5;
      const midX = pStart.x + Math.sign(dx) * Math.min(Math.abs(dx), Math.abs(dy * 0.5));

      tracePath.push({ x: midX, y: midY });
      tracePath.push({ x: pEnd.x, y: midY });
    }
    
    // Add final element coordinates
    tracePath.push(elementsResolved[elementsResolved.length - 1]);

    // Initialize or adapt pulses
    if (pulses.length === 0) {
      pulses.push(new SignalPulse(tracePath));
      // Delayed offset duplicate pulse
      setTimeout(() => {
        if (tracePath.length > 0) pulses.push(new SignalPulse(tracePath));
      }, 4000);
    } else {
      pulses.forEach(p => { p.path = tracePath; });
    }
  }

  recalculateTracePaths();
  window.addEventListener('resize', recalculateTracePaths);
  window.addEventListener('scroll', () => {
    // Canvas dimensions are stable, only redraw viewport sections
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    if (tracePath.length < 2) {
      requestAnimationFrame(animate);
      return;
    }

    // 1. Draw static background PCB traces
    ctx.beginPath();
    ctx.moveTo(tracePath[0].x, tracePath[0].y);
    for (let i = 1; i < tracePath.length; i++) {
      ctx.lineTo(tracePath[i].x, tracePath[i].y);
    }
    ctx.strokeStyle = 'rgba(229, 231, 235, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 2. Draw junction pads at anchors
    anchors.forEach(a => {
      if (!a.element) return;
      const rect = a.element.getBoundingClientRect();
      const ax = rect.left + rect.width * (a.id === 'hero' ? 0.8 : 0.5);
      const ay = rect.top + window.scrollY + rect.height * 0.5;

      ctx.beginPath();
      ctx.arc(ax, ay, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      
      // Node center target
      ctx.beginPath();
      ctx.arc(ax, ay, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#2563EB';
      ctx.fill();
    });

    // 3. Update & render running glowing signal pulses
    pulses.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   7. CONTACT NETWORK (Generative Particle Mesh)
   ========================================================================== */

function initContactParticleNetwork() {
  const canvas = document.getElementById('contact-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let mouse = { x: null, y: null, radius: 100 };

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.radius = 2 + Math.random() * 2.5;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Wafer boundaries collision check
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interactive push/pull force
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.hypot(dx, dy);
        
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          // Push particles back slowly
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
      ctx.fill();
    }
  }

  const particles = Array.from({ length: 45 }, () => new Particle());

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update & Render particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw interconnect node link channels
    ctx.lineWidth = 0.5;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);

        if (dist < 80) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(37, 99, 235, ${0.12 * (1 - dist/80)})`;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   8. PROJECT WAVES VISUALIZATIONS (Oscilloscope simulator)
   ========================================================================== */

function initOscilloscopeProjectsWaveforms() {
  const containers = document.querySelectorAll('.wave-lines-anim');
  
  containers.forEach((box, idx) => {
    // Generate inline canvas dynamically to reduce markup bloat
    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    box.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let width, height;

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
    resize();
    
    // Wave modes based on index
    let phase = 0;
    
    function animate() {
      ctx.clearRect(0, 0, width, height);
      
      ctx.beginPath();
      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(37, 99, 235, 0.25)' : 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 1.2;
      
      phase += 0.02;
      
      for (let x = 0; x < width; x++) {
        let y = height / 2;
        
        if (idx === 0) {
          // DOA Estimation Wave: Combined Sinusoids
          y += Math.sin(x * 0.03 + phase) * 15 + Math.sin(x * 0.015 - phase * 0.5) * 8;
        } else if (idx === 1) {
          // Adaptive Energy: High Frequency pulses representing power scaling transitions
          y += Math.sin(x * 0.05 + phase * 1.5) * 8 * Math.cos(x * 0.008);
        } else if (idx === 2) {
          // Voting register: Digital square wave steps
          const raw = Math.sin(x * 0.04 + phase);
          y += (raw > 0 ? 12 : -12);
        } else if (idx === 3) {
          // ECG Biosensor spike simulation
          const cycle = (x + Math.round(phase * 40)) % 120;
          if (cycle > 40 && cycle < 46) {
            y -= (cycle - 40) * 8; // Spike up
          } else if (cycle >= 46 && cycle < 52) {
            y += (cycle - 46) * 6; // Spike down
          } else {
            y += Math.sin(cycle * 0.1) * 2; // Flat ECG noise
          }
        } else {
          // Platform Conflicts: Complex sawtooth waves
          y += ((x + phase * 20) % 50 - 25) * 0.75;
        }
        
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      
      ctx.stroke();
      requestAnimationFrame(animate);
    }
    animate();
  });
}
