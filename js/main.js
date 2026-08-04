/* ==========================================================================
   TeleCura - Premium JS Logic
   Custom Cursors, Magnetic Elements, Parallax, 3D Hover, Observer
   ========================================================================== */

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMagneticElements();
  initParallax();
  init3DTilt();
  initScrollReveal();
  initCounters();
  initSliders();
  initMobileMenu();
  
  // Remove page-enter class after animation finishes (1s) to restore fixed positioning context
  setTimeout(() => {
    document.body.classList.remove('page-enter');
  }, 1000);
});

/* --------------------------------------------------------------------------
   Theme Toggle
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  
  let currentTheme = localStorage.getItem('theme') || (prefersDark.matches ? 'dark' : 'light');
  
  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.body.setAttribute('data-theme', 'dark');
      if(themeToggleBtn) themeToggleBtn.innerHTML = '<i class="ph ph-sun"></i>';
    } else {
      document.body.removeAttribute('data-theme');
      if(themeToggleBtn) themeToggleBtn.innerHTML = '<i class="ph ph-moon"></i>';
    }
  };

  applyTheme(currentTheme);
  
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', currentTheme);
      applyTheme(currentTheme);
    });
  }
}

/* --------------------------------------------------------------------------
   Custom Cursor
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  // Only init on non-touch devices
  if (window.matchMedia("(hover: none)").matches) return;

  const dot = document.createElement('div');
  dot.classList.add('cursor-dot');
  
  const outline = document.createElement('div');
  outline.classList.add('cursor-outline');
  
  document.body.appendChild(dot);
  document.body.appendChild(outline);

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot follows exactly
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  // Smooth follow for outline
  const animateOutline = () => {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;
    
    outline.style.left = `${outlineX}px`;
    outline.style.top = `${outlineY}px`;
    
    requestAnimationFrame(animateOutline);
  };
  animateOutline();

  // Hover states
  const interactives = document.querySelectorAll('a, button, input, textarea, select, .magnetic');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* --------------------------------------------------------------------------
   Magnetic Elements
   -------------------------------------------------------------------------- */
function initMagneticElements() {
  if (window.matchMedia("(hover: none)").matches) return;

  const magnets = document.querySelectorAll('.magnetic');
  
  magnets.forEach(magnet => {
    magnet.addEventListener('mousemove', (e) => {
      const rect = magnet.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Move the element slightly
      magnet.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    magnet.addEventListener('mouseleave', () => {
      magnet.style.transform = `translate(0px, 0px)`;
    });
  });
}

/* --------------------------------------------------------------------------
   Scroll Parallax
   -------------------------------------------------------------------------- */
function initParallax() {
  const parallaxEls = document.querySelectorAll('.parallax');
  
  if (parallaxEls.length === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    parallaxEls.forEach(el => {
      const speed = el.getAttribute('data-speed') || 0.1;
      const yPos = -(scrollY * speed);
      el.style.transform = `translateY(${yPos}px)`;
    });
  });
}

/* --------------------------------------------------------------------------
   3D Tilt Hover Cards
   -------------------------------------------------------------------------- */
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const tiltX = ((y - centerY) / centerY) * -10; // Max 10 deg
      const tiltY = ((x - centerX) / centerX) * 10;
      
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    });
  });
}

/* --------------------------------------------------------------------------
   Scroll Reveal (Intersection Observer)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .svg-draw');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  reveals.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Number Counters
   -------------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter-value');
  if(counters.length === 0) return;
  
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.getAttribute('data-target');
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        
        let startTimestamp = null;
        const step = (timestamp) => {
          if (!startTimestamp) startTimestamp = timestamp;
          const progress = Math.min((timestamp - startTimestamp) / duration, 1);
          
          // Easing logic (easeOutExpo)
          const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          const current = Math.floor(easeProgress * target);
          
          el.innerText = current + suffix;
          
          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            el.innerText = target + suffix;
          }
        };
        
        window.requestAnimationFrame(step);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
}

/* --------------------------------------------------------------------------
   Vanilla Auto-Playing Slider
   -------------------------------------------------------------------------- */
function initSliders() {
  const sliderTracks = document.querySelectorAll('.auto-slider-track');
  
  sliderTracks.forEach(track => {
    const slides = Array.from(track.children);
    if(slides.length <= 1) return;
    
    let currentIndex = 0;
    
    setInterval(() => {
      // Fade out current
      slides[currentIndex].style.opacity = '0';
      slides[currentIndex].style.zIndex = '0';
      
      currentIndex = (currentIndex + 1) % slides.length;
      
      // Fade in next
      slides[currentIndex].style.opacity = '1';
      slides[currentIndex].style.zIndex = '1';
    }, 4000);
    
    // Init styles
    slides.forEach((slide, i) => {
      slide.style.position = 'absolute';
      slide.style.top = '0';
      slide.style.left = '0';
      slide.style.width = '100%';
      slide.style.height = '100%';
      slide.style.transition = 'opacity 0.8s ease';
      slide.style.opacity = i === 0 ? '1' : '0';
      slide.style.zIndex = i === 0 ? '1' : '0';
    });
  });
}

/* --------------------------------------------------------------------------
   Mobile Menu Toggle
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const mobileToggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileToggleBtn && navLinks) {
    mobileToggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.contains('nav-open');
      
      if (isOpen) {
        // Close menu
        navLinks.classList.remove('nav-open');
        mobileToggleBtn.innerHTML = '<i class="ph-bold ph-list"></i>';
        document.body.classList.remove('menu-open');
      } else {
        // Open menu
        navLinks.classList.add('nav-open');
        mobileToggleBtn.innerHTML = '<i class="ph-bold ph-x"></i>';
        document.body.classList.add('menu-open');
      }
    });

    // Close menu when a link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
          navLinks.classList.remove('nav-open');
          mobileToggleBtn.innerHTML = '<i class="ph-bold ph-list"></i>';
          document.body.classList.remove('menu-open');
        }
      });
    });
  }
}
