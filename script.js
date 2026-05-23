/* ==========================================================================
   DEVELOPER PORTFOLIO - CORE LOGIC (script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. INIALIZE LUCIDE ICONS
  // ==========================================
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // 2. PAGE PRELOADER LOGIC
  // ==========================================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
      setTimeout(() => {
        preloader.remove();
      }, 600);
    });

    // Fallback if load event takes too long
    setTimeout(() => {
      if (preloader.parentNode) {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        setTimeout(() => preloader.remove(), 600);
      }
    }, 3000);
  }

  // ==========================================
  // 3. DARK / LIGHT MODE THEME TOGGLER
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeToggleMobile = document.getElementById('theme-toggle-mobile');
  
  // Determine initial theme
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  let isLightTheme = savedTheme === 'light' || (!savedTheme && systemPrefersLight);
  
  // Apply initial theme
  applyTheme(isLightTheme);

  function applyTheme(light) {
    if (light) {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    }
    isLightTheme = light;
  }

  // Hook event listeners
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(!isLightTheme);
    });
  }
  if (themeToggleMobile) {
    themeToggleMobile.addEventListener('click', () => {
      applyTheme(!isLightTheme);
    });
  }

  // ==========================================
  // 4. TYPING TEXT EFFECT (HERO)
  // ==========================================
  const typingTextEl = document.getElementById('typing-text');
  if (typingTextEl) {
    const roles = [
      'Front-End Developer',
      'UI/UX Developer',
      'JavaScript Engineer',
      'Responsive Web Architect'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        // Deleting characters
        typingTextEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // faster deletion
      } else {
        // Typing characters
        typingTextEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 120; // standard typing speed
      }

      // Check boundaries
      if (!isDeleting && charIndex === currentRole.length) {
        // Pause at full word
        isDeleting = true;
        typingSpeed = 2000; // wait 2 seconds before delete
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        // Move to next word
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // pause before typing next word
      }

      setTimeout(type, typingSpeed);
    }

    // Start typing effect after preloader finishes
    setTimeout(type, 800);
  }

  // ==========================================
  // 5. MOBILE MENU DRAWER LOGIC
  // ==========================================
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isVisible = !mobileMenu.classList.contains('invisible');
      toggleMobileMenu(!isVisible);
    });

    // Close mobile menu clicking outside
    document.addEventListener('click', (e) => {
      if (mobileMenu && !mobileMenu.classList.contains('invisible') && !mobileMenu.contains(e.target) && e.target !== menuBtn) {
        toggleMobileMenu(false);
      }
    });

    // Close mobile menu on clicking links
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggleMobileMenu(false);
      });
    });

    // Close mobile menu on resize to desktop sizes
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        toggleMobileMenu(false);
      }
    });

    function toggleMobileMenu(show) {
      if (show) {
        mobileMenu.classList.remove('invisible', 'opacity-0', 'translate-y-4');
        mobileMenu.classList.add('visible', 'opacity-100', 'translate-y-0');
        if (menuIcon && typeof lucide !== 'undefined') {
          menuIcon.setAttribute('data-lucide', 'x');
          lucide.createIcons();
        }
      } else {
        mobileMenu.classList.add('invisible', 'opacity-0', 'translate-y-4');
        mobileMenu.classList.remove('visible', 'opacity-100', 'translate-y-0');
        if (menuIcon && typeof lucide !== 'undefined') {
          menuIcon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      }
    }
  }

  // ==========================================
  // 6. STICKY NAVBAR & ACTIVE NAVIGATION LINK HIGHLIGHT
  // ==========================================
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header sticky styling shrink
    if (header) {
      if (scrollY > 50) {
        header.classList.add('glass-nav', 'shadow-md');
        header.classList.remove('py-6');
        header.classList.add('py-4');
      } else {
        header.classList.remove('glass-nav', 'shadow-md');
        header.classList.add('py-6');
        header.classList.remove('py-4');
      }
    }

    // Active link highlighting on scroll
    let currentActiveId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentActiveId = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentActiveId}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 7. SCROLL REVEAL & SKILLS PROGRESS ANIMATIONS
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.skill-progress-bar');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If the section containing progress bars reveals, animate bars
        if (entry.target.id === 'skills' || entry.target.contains(document.querySelector('.skill-progress-bar'))) {
          animateProgressBars();
        }
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Separate observer directly for progress bars in case they reveal independently
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.getAttribute('data-target-width');
        progressObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(bar => progressObserver.observe(bar));

  function animateProgressBars() {
    progressBars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-target-width');
    });
  }

  // ==========================================
  // 8. PROJECTS FILTER LOGIC
  // ==========================================
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card-wrapper');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active classes
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.classList.add('inactive');
      });
      btn.classList.add('active');
      btn.classList.remove('inactive');

      const filterVal = btn.getAttribute('data-filter');

      // Filter projects
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Apply smooth transition properties dynamically to project cards
  projectCards.forEach(card => {
    card.style.transition = 'opacity 0.3s ease, transform 0.3s ease, border-color 0.4s ease, box-shadow 0.4s ease';
  });

  // ==========================================
  // 9. TESTIMONIALS SLIDER (CAROUSEL)
  // ==========================================
  const sliderTrack = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('slider-prev-btn');
  const nextBtn = document.getElementById('slider-next-btn');
  const dotsContainer = document.getElementById('slider-dots');
  
  if (sliderTrack) {
    const slides = sliderTrack.children;
    const slideCount = slides.length;
    let currentIndex = 0;
    let autoPlayInterval;

    function updateSlider() {
      // Move track
      sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
      
      // Update dots
      const dots = dotsContainer.querySelectorAll('button');
      dots.forEach((dot, index) => {
        if (index === currentIndex) {
          dot.classList.remove('bg-slate-300', 'dark:bg-slate-700');
          dot.classList.add('bg-cyan-500');
        } else {
          dot.classList.remove('bg-cyan-500');
          dot.classList.add('bg-slate-300', 'dark:bg-slate-700');
        }
      });
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slideCount;
      updateSlider();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + slideCount) % slideCount;
      updateSlider();
    }

    // Set active dots handlers
    const dots = dotsContainer.querySelectorAll('button');
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentIndex = index;
        updateSlider();
        resetAutoPlay();
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
      });
    }

    // Auto Play
    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
      clearInterval(autoPlayInterval);
    }

    function resetAutoPlay() {
      stopAutoPlay();
      startAutoPlay();
    }

    // Pause on Hover
    sliderTrack.addEventListener('mouseenter', stopAutoPlay);
    sliderTrack.addEventListener('mouseleave', startAutoPlay);

    // Initialize dots & positioning
    updateSlider();
    startAutoPlay();
  }

  // ==========================================
  // 10. CONTACT FORM SUBMISSION SIMULATION
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && submitBtn && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Disable button, show loading feedback
      submitBtn.disabled = true;
      const origBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span class="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin mr-2 inline-block"></span> Sending...`;

      // Form values
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;

      // Simulate API post request delay (1.5 seconds)
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnText;

        // Reset Form Fields
        contactForm.reset();

        // Reveal Success Feedback
        formFeedback.classList.remove('hidden', 'bg-red-500/10', 'text-red-600', 'dark:text-red-400', 'border-red-500/20');
        formFeedback.classList.add('bg-green-500/10', 'text-green-600', 'dark:text-green-400', 'border-green-500/20');
        formFeedback.textContent = `Thank you, ${name}! Your message has been sent successfully. I will review it shortly.`;
        
        // Hide feedback after 5 seconds
        setTimeout(() => {
          formFeedback.classList.add('hidden');
        }, 5000);

      }, 1500);
    });
  }

  // ==========================================
  // 11. BACK TO TOP BUTTON WITH PROGRESS RING
  // ==========================================
  const backToTopBtn = document.getElementById('back-to-top');
  const progressRing = document.querySelector('.progress-ring__circle');
  
  if (backToTopBtn && progressRing) {
    const radius = progressRing.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    
    // Set dasharray initially
    progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
    progressRing.style.strokeDashoffset = circumference;

    function setProgress(percent) {
      const offset = circumference - (percent * circumference);
      progressRing.style.strokeDashoffset = offset;
    }

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const scrollPercent = scrollY / (docHeight - winHeight);

      // Show/Hide back-to-top button
      if (scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }

      // Update circular SVG progress
      setProgress(scrollPercent);
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 12. DYNAMIC FOOTER COPYRIGHT YEAR
  // ==========================================
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
